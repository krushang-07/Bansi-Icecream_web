import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Journey from "./pages/Journey";
import Business from "./pages/Business";
import Contact from "./pages/Contact";
import SmoothScroll from "./components/SmoothScroll";
import WhatsAppButton from "./components/WhatsAppButton";
import CandyCursor from "./components/Cursor";

function App() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Loader onDone={() => setReady(true)} />

      {ready && (
        <>
          <CandyCursor />
          <SmoothScroll />
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/business" element={<Business />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>

          <Footer />
          <WhatsAppButton />
        </>
      )}
    </>
  );
}

export default App;
