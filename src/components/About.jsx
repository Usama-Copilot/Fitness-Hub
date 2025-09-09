import React from "react";

const About = () => {
  return (
    <section id="about" className="py-20 container mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <img
          src="https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1470&q=80"
          alt="gym"
          className="rounded-lg shadow-lg"
        />
        <div>
          <h2 className="text-3xl font-bold mb-4">About Us</h2>
          <p className="text-gray-600 mb-4 font-semibold">
            Fitness Hub is more than just a gym. It’s a place where discipline
            meets passion. We believe fitness is not a destination. It’s a
            lifestyle that transforms you daily. Our mission is to empower every
            member. To help you reach your personal best. With certified
            trainers, you get expert guidance. With modern equipment, you train
            at the highest standard. Strength, cardio, flexibility — we cover it
            all. From beginners to pros, everyone is welcome here. We provide a
            motivating and positive environment. Because success grows best in
            the right space. Every workout is a step towards your goals. Every
            drop of sweat is progress earned. Here, limits are meant to be
            pushed. Challenges are meant to be conquered. You don’t just build a
            body at Fitness Hub. You build resilience, confidence, and a
            stronger you. This is more than training. This is transformation.
            With certified trainers, modern equipment, and a motivating
            environment, we provide the perfect space to push your limits.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
