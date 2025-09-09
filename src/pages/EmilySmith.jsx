import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const stories = [
  {
    img: "https://wallpapers.com/images/hd/yoga-pictures-7k9vyzb09pysz12w.jpg",
    text: "Emily's classes brought peace and flexibility to my life! - Anna"
  },
  {
    img: "https://images.unsplash.com/photo-1531715210939-d957bc76aee7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTh8fG1hbiUyMHlvZ2F8ZW58MHx8MHx8&w=1000&q=80",
    text: "Her meditation techniques are life-changing. - David"
  }
];

const profileImg = "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=1470&q=80";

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
          <h1 className="text-3xl font-bold mb-2 text-red-600">Emily Smith</h1>
          <p className="text-lg text-gray-700 mb-4 font-semibold">Yoga Instructor</p>
          <h2 className="text-xl font-semibold mb-2">Achievements</h2>
          <ul className="mb-6 text-gray-700 list-disc list-inside font-semibold">
            <li>RYT 500 Certified Yoga Teacher</li>
            <li>10+ Years of Experience</li>
            <li>Featured in Yoga Journal</li>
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