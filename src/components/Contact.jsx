import React, { useState, useRef } from "react";

const Contact = () => {
  const [plan, setPlan] = useState(""); // Default is empty string for "Select your plan"
  const formRef = useRef(null);

  return (
    <section id="contact" className="py-20 bg-gray-200">
      <div className="container mx-auto px-6 max-w-lg bg-white rounded-lg shadow-lg py-10">
        <h2 className="text-3xl font-bold mb-6 text-center text-red-600">
          Contact Us
        </h2>
        <form
          ref={formRef}
          action="https://formspree.io/f/mwpnayln"
          method="POST"
          autoComplete="off"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full border p-3 rounded mb-4"
            required
            autoComplete="off"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded mb-4"
            required
            autoComplete="off"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Your Phone Number"
            className="w-full border p-3 rounded mb-4"
            required
            autoComplete="off"
          />
          <select
            className="w-full border p-3 rounded mb-4"
            name="plan"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            required
            autoComplete="off"
          >
            <option value="" disabled hidden>
              Select your plan
            </option>
            <option value="Basic">Basic</option>
            <option value="Standard">Standard</option>
            <option value="Premium">Premium</option>
          </select>
          <textarea
            name="message"
            placeholder="Your Message"
            className="w-full border p-3 rounded mb-4 h-32"
            rows={6}
            required
            autoComplete="off"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded font-bold hover:bg-red-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
