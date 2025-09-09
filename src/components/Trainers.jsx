import React from "react";
import { useNavigate } from "react-router-dom";

const trainers = [
  { name: "John Doe", role: "Strength Coach", img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", page: "/trainer/john-doe" },
  { name: "Emily Smith", role: "Yoga Instructor", img: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=1470&q=80", page: "/trainer/emily-smith" },
  { name: "Michael Lee", role: "Cardio Trainer", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", page: "/trainer/michael-lee" },
];

const Trainers = () => {
  const navigate = useNavigate();

  return (
    <section id="trainers" className="py-20 container mx-auto px-6 text-center">
      <h2 className="text-3xl font-bold mb-10">Meet Our Trainers</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {trainers.map((t, i) => (
          <div
            key={i}
            className="bg-slate-200 shadow-lg rounded-lg p-6 cursor-pointer hover:scale-105 transition"
            onClick={() => navigate(t.page)}
          >
            <img src={t.img} alt={t.name} className="w-32 h-32 mx-auto rounded-full mb-4" />
            <h3 className="text-xl font-semibold">{t.name}</h3>
            <p className="text-gray-600">{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Trainers;