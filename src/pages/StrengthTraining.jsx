import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const StrengthTraining = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleContactClick = (e) => {
    e.preventDefault();
    navigate("/", { state: { scrollTo: "contact" } }); 
  };

  return (
    <>
      <Navbar />
      <section
        className="min-h-screen pt-24 pb-12 flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1470&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container mx-auto px-6 max-w-3xl bg-white bg-opacity-90 rounded-lg shadow-lg py-10">
          <h1 className="text-4xl font-bold mb-6 text-center text-red-600">Strength Training</h1>
          <p className="mb-8 text-lg text-gray-700 text-center">
            Discover the transformative power of strength training! Whether you're a beginner or a seasoned athlete, our program is designed to help you build muscle, increase endurance, and achieve your fitness goals. Experience personalized coaching, state-of-the-art equipment, and a motivating environment.
          </p>
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Strength Training" className="w-full h-64 object-cover" />
              <div className="p-6">
                <p className="text-gray-800 text-lg">Push your limits with free weights and compound lifts.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max" alt="Strength Training" className="w-full h-64 object-cover" />
              <div className="p-6">
                <p className="text-gray-800 text-lg">Strength training builds muscle, burns fat, and boosts confidence.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max" alt="Strength Training" className="w-full h-64 object-cover" />
              <div className="p-6">
                <p className="text-gray-800 text-lg">Our trainers guide you through every rep for maximum results.</p>
              </div>
            </div>
          </div>
          <div className="mt-10 text-center">
            <a
              href="#contact"
              onClick={handleContactClick}
              className="inline-block bg-red-600 text-white px-8 py-3 rounded-full font-bold text-lg shadow hover:bg-red-700 transition"
            >
              Start Your Strength Journey
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default StrengthTraining;