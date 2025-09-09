import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const CardioWorkout = () => {
  const navigate = useNavigate();

  // Scroll to top when this page loads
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
            "linear-gradient(rgba(30,30,30,0.6), rgba(30,30,30,0.6)), url('https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1470&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container mx-auto px-6 max-w-3xl bg-white bg-opacity-90 rounded-lg shadow-lg py-10">
          <h1 className="text-4xl font-bold mb-6 text-center text-red-600">Cardio Workout</h1>
          <p className="mb-8 text-lg text-gray-700 text-center">
            Ignite your energy and boost your endurance with our Cardio Workout program! From treadmills to HIIT, our sessions are designed to get your heart pumping and calories burning. Join us for a fun, motivating, and results-driven cardio experience.
          </p>
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Cardio Workout" className="w-full h-64 object-cover" />
              <div className="p-6">
                <p className="text-gray-800 text-lg">Experience the thrill of group cardio classes and solo sessions.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80" alt="Cardio Workout" className="w-full h-64 object-cover" />
              <div className="p-6">
                <p className="text-gray-800 text-lg">Full Diet Plan given by the Expert Trainers.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=1470&q=80" alt="Cardio Workout" className="w-full h-64 object-cover" />
              <div className="p-6">
                <p className="text-gray-800 text-lg">Expert trainers to guide and motivate you every step of the way.</p>
              </div>
            </div>
          </div>
          <div className="mt-10 text-center">
            <a
              href="#contact"
              onClick={handleContactClick}
              className="inline-block bg-red-600 text-white px-8 py-3 rounded-full font-bold text-lg shadow hover:bg-red-700 transition"
            >
              Start Your Cardio Journey
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default CardioWorkout;