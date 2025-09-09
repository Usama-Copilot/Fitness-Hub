import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const stories = [
  {
    img: "https://media.istockphoto.com/id/1132086660/photo/side-view-of-beautiful-muscular-woman-running-on-treadmill.jpg?s=1024x1024&w=is&k=20&c=zImvI_gCGTY6LwqgbTz0NmbokVtNWuARNKgHuTXDZuE=",
    text: "Michael's expertise brought peace and flexibility to my life! - Sarah"
  },
  {
    img: "https://media.gettyimages.com/id/1265194043/photo/young-handsome-man-doing-cardio-exercises-with-treadmill-in-gym-with-dumbbell-fitness-health.jpg?s=1024x1024&w=gi&k=20&c=SqHlob4xurCMHMuD9ALgej-riars_EYai7VBIlrOg30=",
    text: "Her Cardio training techniques are life-changing. - Watson"
  }
];

const profileImg = "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";

const EmilySmith = () => {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const nextSlide = () => setSlide((slide + 1) % stories.length);
  const prevSlide = () => setSlide((slide - 1 + stories.length) % stories.length);

  return (
    <>
      <Navbar />
      <section
        className="min-h-screen pt-24 pb-12 flex flex-col items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(30,30,30,0.7), rgba(30,30,30,0.7)), url('${profileImg}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="bg-white bg-opacity-60 rounded-lg shadow-lg p-8 max-w-2xl w-full text-center">
          <img src={profileImg} alt="Emily Smith" className="w-48 h-48 mx-auto rounded-full mb-6 object-cover border-4 border-white shadow-lg" />
          <h1 className="text-3xl font-bold mb-2 text-red-600">Michael Lee</h1>
          <p className="text-lg text-gray-700 mb-4 font-semibold">Cardio Trainer</p>
          <h2 className="text-xl font-semibold mb-2">Achievements</h2>
          <ul className="mb-6 text-gray-700 list-disc list-inside font-semibold">
            <li>RYT 500 Certified Cardio Trainer</li>
            <li>8+ Years of Experience</li>
            <li>Helped more than 500 clients loose belly fat</li>
          </ul>
          <h2 className="text-xl font-semibold mb-2">Client Success Stories</h2>
          <div className="relative mb-4">
            <div className="w-full h-56 flex items-center justify-center overflow-hidden rounded-lg bg-gray-200">
              <img
                src={stories[slide].img}
                alt="Client Success"
                className="w-full h-full object-cover"
                style={{ maxHeight: "100%", maxWidth: "100%" }}
              />
            </div>
            <p className="mt-4 text-gray-800 italic">"{stories[slide].text}"</p>
            <div className="flex justify-center gap-4 mt-4">
              <button
                className="px-4 py-2 bg-slate-300 rounded hover:bg-slate-400"
                onClick={prevSlide}
                aria-label="Previous"
              >
                &#8592;
              </button>
              <button
                className="px-4 py-2 bg-slate-300 rounded hover:bg-slate-400"
                onClick={nextSlide}
                aria-label="Next"
              >
                &#8594;
              </button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default EmilySmith;