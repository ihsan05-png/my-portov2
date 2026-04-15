import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import EducationDetail from "./pages/EducationDetail";

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      {/* Loading/intro screen — unmounts after user clicks "Enter" */}
      {!entered && <LoadingScreen onEnter={() => setEntered(true)} />}

      {/* Main portfolio — always rendered but hidden under loader until entered */}
      <div
        className={`transition-opacity duration-700 ${
          entered ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/education/:slug" element={<EducationDetail />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </div>
    </>
  );
}
