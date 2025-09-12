
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const stripePromise = loadStripe("pk_test_51S6O9RRzSMZMWbK63vGpd6dli8DAo3IDK1apteGujtH7bZvUp07dihoXxJdghLANXxH03LMduFIs0KweP1xpXrEv00RPFjHlFH"); // Replace with your Stripe public key

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const plan = location.state?.plan;

  const handleCheckout = async () => {
    const stripe = await stripePromise;
    // Use environment variable for backend URL, fallback to localhost for dev
    const backendUrl = process.env.REACT_APP_BACKEND_URL || "https://fitness-hub-u6in.vercel.app/";
  const apiUrl = `${backendUrl.replace(/\/$/, '')}/api/create-checkout-session`;
  const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan }),
    });
    const session = await response.json();
    // Redirect to Stripe Checkout (no await for mobile compatibility)
    stripe.redirectToCheckout({ sessionId: session.id });
  };


  if (!plan) {
    return (
      <div className="min-h-screen flex flex-col bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558611848-73f7eb4001a1')" }}>
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="bg-white bg-opacity-90 p-10 rounded-lg shadow-xl text-center max-w-md mx-auto mt-24">
            <h2 className="text-2xl font-bold mb-4 text-red-600">No plan selected</h2>
            <button className="text-red-500 underline" onClick={() => navigate(-1)}>
              Go Back
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558611848-73f7eb4001a1')" }}>
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="bg-white bg-opacity-90 p-10 rounded-2xl shadow-2xl text-center max-w-md mx-auto mt-24 border-2 border-red-500">
          <h2 className="text-3xl font-extrabold mb-4 text-red-600 drop-shadow">Checkout: {plan.name} Plan</h2>
          <p className="text-2xl mb-6 font-semibold text-gray-800">{plan.price}</p>
          <button
            onClick={handleCheckout}
            className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white py-3 px-8 rounded-lg text-lg font-bold shadow-lg transition duration-200"
          >
            Pay with Stripe
          </button>
        </div>
      </div>
  <Footer compact />
    </div>
  );
};

export default Checkout;
