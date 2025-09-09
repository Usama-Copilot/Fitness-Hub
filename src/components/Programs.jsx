import React from "react";
import { useNavigate } from "react-router-dom";

const Programs = () => {
  const navigate = useNavigate();
  const data = [
    { title: "Strength Training", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1470&q=80" },
    { title: "Cardio Workout", img: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1" },
    { title: "Yoga & Flexibility", img: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=1470&q=80" },
  ];

  const handleCardClick = (title) => {
    if (title === "Strength Training") {
      navigate("/strength-training");
    } else if (title === "Cardio Workout") {
      navigate("/cardio-workout");
    }

    else if (title === "Yoga & Flexibility") {
      navigate("/yoga-workout");
    }
    // You can add more else if blocks for other programs if needed
  };

  return (
    <section id="programs" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Our Programs</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {data.map((p, i) => (
            <div
              key={i}
              className="bg-white shadow-lg rounded-lg overflow-hidden cursor-pointer transition-transform hover:scale-105"
              onClick={() => handleCardClick(p.title)}
            >
              <img src={p.img} alt={p.title} className="h-56 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold">{p.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;