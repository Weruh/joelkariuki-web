import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import MythosCodex from "./pages/MythosCodex/MythosCodex.jsx";
import Shop from "./pages/Shop/Shop.jsx";
import Vault from "./pages/Vault/Vault.jsx";
import MythosReset from "./pages/MythosReset/MythosReset.jsx";

function App() {
  const location = useLocation();

  return (
    <div className="app-layout">
      <a className="skip-link" href="#content">
        
      </a>
      <Navbar />
      <main id="content" role="main">
        <div className="page-fade" key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/mythoscodex" element={<MythosCodex />} />
            <Route path="/mythosreset" element={<MythosReset />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/vault" element={<Vault />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
