import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingAppointmentButton from "./components/FloatingAppointmentButton";
import { Toaster } from "./components/ui/toaster";
import Home from "./pages/Home";
import About from "./pages/About";
import Creators from "./pages/Creators";
import Prediction from "./pages/Prediction";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-200">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/creators" element={<Creators />} />
                <Route path="/prediction" element={<Prediction />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<FAQ />} />
              </Routes>
            </main>
            <Footer />
            <FloatingAppointmentButton />
            <Toaster />
          </div>
        </BrowserRouter>
      </div>
    </ThemeProvider>
  );
}

export default App;