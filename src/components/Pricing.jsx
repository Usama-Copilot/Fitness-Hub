
import React from "react";
import { useNavigate } from "react-router-dom";


const Pricing = () => {
  const navigate = useNavigate();
  const plans = [
    { name: "Basic", price: "$29/mo", features: ["Gym Access", "1 Trainer Session"] },
    { name: "Standard", price: "$49/mo", features: ["Gym Access", "3 Trainer Sessions", "Group Classes"] },
    { name: "Premium", price: "$79/mo", features: ["All Access", "Personal Trainer", "Diet Plan"] },
  ];

  const handleGetStarted = (plan) => {
    navigate("/checkout", { state: { plan } });
  };

  return (
    <section id="pricing" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Pricing Plans</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <div key={i} className="bg-white shadow-lg rounded-lg p-8">
              <h3 className="text-2xl font-semibold mb-4">{p.name}</h3>
              <p className="text-3xl font-bold text-red-500 mb-6">{p.price}</p>
              <ul className="space-y-2 mb-6 text-gray-600">
                {p.features.map((f, j) => <li key={j}>✔ {f}</li>)}
              </ul>
              <button
                onClick={() => handleGetStarted(p)}
                className="bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded-lg"
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
