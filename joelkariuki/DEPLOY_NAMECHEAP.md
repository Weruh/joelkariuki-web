# Deploying the Vite Frontend to Namecheap cPanel

This project builds a static bundle that can be dropped straight into a Namecheap shared-hosting account.

## 1. Build the site (first run only)

```bash
cd clerk-react
npm install
```

## 2. Configure the deploy script

1. Copy `.env.deploy.example` to `.env.deploy`.
2. Fill in your Namecheap host, SFTP/FTP credentials, and target directory (usually `public_html`).
3. Keep `.env.deploy` out of source control so credentials remain on your machine.

### Required keys

- `DEPLOY_PROTOCOL`: `sftp` (recommended) or `ftp`.
- `DEPLOY_HOST`: domain or server hostname provided by Namecheap.
- `DEPLOY_PORT`: `21098` for SFTP on shared hosting, `21` for FTP unless customised.
- `DEPLOY_USERNAME`: your cPanel/FTP username.
- `DEPLOY_PASSWORD` **or** `DEPLOY_PRIVATE_KEY`: pick one authentication method.
- `DEPLOY_REMOTE_DIR`: document root (`public_html`, or a subfolder for add-on domains).

Optional flags such as `DEPLOY_CLEAN_REMOTE`, `DEPLOY_SECURE`, and `DEPLOY_PASSIVE` fine-tune the transfer.

## 3. Deploy with one command

```bash
npm run deploy
```

What happens:

1. `npm run build` runs under the hood to create the latest production bundle in `dist/`.
2. The script uploads `dist/` to the destination over SFTP (or FTP).
3. When `DEPLOY_CLEAN_REMOTE=true`, the remote folder is cleared before uploading — use with caution.

If any required variables are missing, the script aborts with a helpful message before attempting to build or upload.

## 4. Manual upload alternative

Prefer to drag-and-drop? Repeat `npm run build`, then either:

- **File Manager** – Zip the contents of `dist/`, upload the archive to `public_html/`, and click **Extract**.
- **FTP/SFTP client** – Connect with the same credentials and copy the files from `dist/` directly into the document root.

The `.htaccess` file in `public/` is bundled automatically so React Router routes resolve correctly on Namecheap.

## 5. Enable HTTPS

In cPanel open **SSL/TLS Status** (or AutoSSL) and run it for your domain. Once the certificate is issued, force-refresh `https://yourdomain` to verify the lock icon appears.

## 6. Verify and clear caches

- Visit the site and click through all routes to confirm they load correctly.
- If you see stale assets, clear the browser cache or any CDN cache you may have enabled.
- For CI/CD, point your pipeline at `npm run deploy` with environment variables supplied securely.

With these files in place, the frontend is ready to host as a static site on Namecheap.
