import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import Trainers from "./components/Trainers";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import StrengthTraining from "./pages/StrengthTraining";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CardioWorkout from "./pages/CardioWorkout";
import YogaWorkout from "./pages/YogaWorkout"; 
import JohnDoe from "./pages/JohnDoe"; 
import EmilySmith from "./pages/EmilySmith";
import MichaelLee from "./pages/MichaelLee";
import Checkout from "./pages/Checkout";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      setTimeout(() => {
        const el = document.getElementById(location.state.scrollTo);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  return (
    <div className="bg-gray-50 text-gray-900">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Trainers />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/strength-training" element={<StrengthTraining />} />
        <Route path="/cardio-workout" element={<CardioWorkout />} />
        <Route path="/yoga-workout" element={<YogaWorkout />} />
        <Route path="/trainer/john-doe" element={<JohnDoe />} />
        <Route path="/trainer/emily-smith" element={<EmilySmith />} />
        <Route path="/trainer/michael-lee" element={<MichaelLee />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;