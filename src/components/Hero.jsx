import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1470&q=80')" }}
    >
      <div className="bg-black/60 p-10 rounded-xl text-center">
        <h2 className="text-5xl font-bold text-white mb-4">Push Your Limits</h2>
        <p className="text-gray-300 mb-6">
          Achieve your fitness goals with our expert trainers and world-class equipment.
        </p>
        <a href="#programs" className="bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-lg font-semibold">
          Join Now
        </a>
      </div>
    </section>
  );
};

export default Hero;
