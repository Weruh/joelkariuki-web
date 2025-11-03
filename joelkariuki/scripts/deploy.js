#!/usr/bin/env node

import { existsSync, statSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import process from "node:process";
import dotenv from "dotenv";
import ftp from "basic-ftp";
import SftpClient from "ssh2-sftp-client";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const buildDir = path.join(projectRoot, "dist");
const envFilePath = path.join(projectRoot, ".env.deploy");

if (existsSync(envFilePath)) {
  dotenv.config({ path: envFilePath });
} else {
  dotenv.config();
}

const missing = [];

function readRequiredEnv(name) {
  const value = process.env[name];
  if (!value) {
    missing.push(name);
  }
  return value;
}

const protocol = (process.env.DEPLOY_PROTOCOL || "sftp").toLowerCase();
const host = readRequiredEnv("DEPLOY_HOST");
const username = readRequiredEnv("DEPLOY_USERNAME");
const password = process.env.DEPLOY_PASSWORD;
const privateKeyPath = process.env.DEPLOY_PRIVATE_KEY;
const passphrase = process.env.DEPLOY_PASSPHRASE;
const remoteDir = process.env.DEPLOY_REMOTE_DIR || "public_html";
const shouldCleanRemote = ["1", "true", "yes"].includes(
  (process.env.DEPLOY_CLEAN_REMOTE || "").toLowerCase()
);

const port = process.env.DEPLOY_PORT
  ? Number(process.env.DEPLOY_PORT)
  : protocol === "ftp"
    ? 21
    : 22;

if (!password && protocol === "ftp") {
  missing.push("DEPLOY_PASSWORD (required for FTP)");
}

if (!password && !privateKeyPath && protocol === "sftp") {
  missing.push("DEPLOY_PASSWORD or DEPLOY_PRIVATE_KEY (required for SFTP)");
}

if (missing.length > 0) {
  console.error("Missing deployment configuration:\n  - " + missing.join("\n  - "));
  console.error("Create .env.deploy (ignored by git) with the required variables.");
  process.exit(1);
}

async function runBuild() {
  console.log("Running `npm run build` to generate the deployable bundle.");
  await new Promise((resolve, reject) => {
    const command = process.platform === "win32" ? "npm.cmd" : "npm";
    const child = spawn(command, ["run", "build"], {
      cwd: projectRoot,
      stdio: "inherit",
    });

    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error("`npm run build` failed with exit code " + code));
      }
    });
  });
}

async function ensureLocalBuild() {
  if (!existsSync(buildDir) || !statSync(buildDir).isDirectory()) {
    throw new Error(
      "Build directory `dist` not found. Did Vite complete successfully?"
    );
  }
}

async function loadPrivateKey() {
  if (!privateKeyPath) {
    return undefined;
  }

  const resolved = path.isAbsolute(privateKeyPath)
    ? privateKeyPath
    : path.join(projectRoot, privateKeyPath);

  return readFile(resolved);
}

async function uploadViaFtp() {
  console.log(`Connecting to FTP ${host}:${port}.`);
  const client = new ftp.Client();
  client.ftp.verbose = true;

  try {
    await client.access({
      host,
      port,
      user: username,
      password,
      secure: ["1", "true", "implicit", "explicit"].includes(
        (process.env.DEPLOY_SECURE || "false").toLowerCase()
      ),
      secureOptions: {
        rejectUnauthorized: false,
      },
      passive: !["false", "0", "no"].includes(
        (process.env.DEPLOY_PASSIVE || "true").toLowerCase()
      ),
    });

    await client.ensureDir(remoteDir);
    await client.cd(remoteDir);

    if (shouldCleanRemote) {
      console.log(`Clearing remote directory ${remoteDir} before upload.`);
      await client.clearWorkingDir();
    }

    console.log(`Uploading ${buildDir} -> ${remoteDir} via FTP.`);
    await client.uploadFromDir(buildDir);
    console.log("FTP upload complete.");
  } finally {
    client.close();
  }
}

async function uploadViaSftp() {
  console.log(`Connecting to SFTP ${host}:${port}.`);
  const client = new SftpClient();
  const privateKey = await loadPrivateKey();
  const options = {
    host,
    port,
    username,
    password: privateKey ? undefined : password,
    privateKey,
    passphrase,
    readyTimeout: 30000,
  };

  try {
    await client.connect(options);

    if (shouldCleanRemote) {
      console.log(`Removing remote directory ${remoteDir} before upload.`);
      try {
        await client.rmdir(remoteDir, true);
      } catch (err) {
        const message = String(err?.message || "");
        if (!message.includes("No such file") && err.code !== 2) {
          throw err;
        }
      }
    }

    await client.mkdir(remoteDir, true);
    console.log(`Uploading ${buildDir} -> ${remoteDir} via SFTP.`);
    await client.uploadDir(buildDir, remoteDir);
    console.log("SFTP upload complete.");
  } finally {
    await client.end();
  }
}

async function main() {
  try {
    await runBuild();
    await ensureLocalBuild();

    if (protocol === "ftp") {
      await uploadViaFtp();
    } else if (protocol === "sftp") {
      await uploadViaSftp();
    } else {
      throw new Error(`Unsupported DEPLOY_PROTOCOL: ${protocol}`);
    }

    console.log("Deployment completed successfully.");
  } catch (err) {
    console.error("Deployment failed:", err.message ?? err);
    if (process.env.DEBUG_DEPLOY === "1") {
      console.error(err);
    }
    process.exit(1);
  }
}

main();
