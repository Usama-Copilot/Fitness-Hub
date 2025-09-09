import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const YogaWorkout = () => {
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
            "linear-gradient(rgba(30,30,30,0.5), rgba(30,30,30,0.5)), url('https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1470&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container mx-auto px-6 max-w-3xl bg-white bg-opacity-90 rounded-lg shadow-lg py-10">
          <h1 className="text-4xl font-bold mb-6 text-center text-red-600">Yoga & Flexibility</h1>
          <p className="mb-8 text-lg text-gray-700 text-center">
            Embrace tranquility and enhance your flexibility with our Yoga & Flexibility program. Our serene environment and expert instructors will guide you through poses and stretches that rejuvenate your mind and body. Perfect for all levels!
          </p>
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=1470&q=80" alt="Yoga Group Class" className="w-full h-64 object-cover" />
              <div className="p-6">
                <p className="text-gray-800 text-lg">Join group yoga sessions for a peaceful and energizing experience.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1" alt="Yoga Pose" className="w-full h-64 object-cover" />
              <div className="p-6">
                <p className="text-gray-800 text-lg">Practice classic yoga poses to improve strength and flexibility.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1470&q=80" alt="Yoga Meditation" className="w-full h-64 object-cover" />
              <div className="p-6">
                <p className="text-gray-800 text-lg">Relax your mind and body with meditation and breathing exercises.</p>
              </div>
            </div>
          </div>
          <div className="mt-10 text-center">
            <a
              href="#contact"
              onClick={handleContactClick}
              className="inline-block bg-red-600 text-white px-8 py-3 rounded-full font-bold text-lg shadow hover:bg-red-700 transition"
            >
              Start Your Yoga Journey
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default YogaWorkout;