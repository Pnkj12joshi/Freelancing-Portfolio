import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import profilepic from "../assets/WhatsApp Image 2026-01-17 at 1.05.37 PM.jpeg";

export default function Hero() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section className="relative pt-36 pb-36 bg-gradient-to-b from-gray-900 to-gray-950 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 flex justify-center items-center">
        <div className="w-[520px] h-[520px] bg-indigo-600/20 blur-3xl rounded-full"></div>
      </div>

      {/* Main Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT – Content */}
        <div className="text-center lg:text-left space-y-12">

          <h2
            data-aos="fade-right"
            className="text-4xl md:text-6xl font-extrabold text-white leading-tight"
          >
            <span className="block">VINAYAK AGRAWAL</span>
            <span className="block text-indigo-500 text-2xl md:text-4xl mt-2">
              Developer & Digital Marketer
            </span>
          </h2>

          <p
            data-aos="fade-right"
            data-aos-delay="150"
            className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed"
          >
           I am a Developer and Digital Marketer focused on building high-quality websites and applications
  that deliver real results. I combine modern web development technologies with data-driven
  digital marketing strategies to create fast, responsive, and conversion-focused digital
  experiences. From clean front-end interfaces and scalable back-end systems to SEO, performance
  optimization, and online growth strategies, I help brands establish a strong and effective
  digital presence.
          </p>

          {/* Highlights */}
          <div
            data-aos="fade-right"
            data-aos-delay="250"
            className="flex flex-wrap gap-x-8 gap-y-4 justify-center lg:justify-start"
          >
            {[
              "Web & Application Development",
              "SEO & Digital Marketing Strategy",
              "High-Converting UI/UX Design",
              "Freelance & Remote Projects",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-gray-300 text-sm md:text-base"
              >
                <FaCheckCircle className="text-indigo-500" />
                {item}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div
            data-aos="fade-right"
            data-aos-delay="350"
            className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start"
          >
            <a
              href="#contact"
              className="
                group
                inline-flex 
                items-center 
                gap-3
                bg-indigo-600 
                hover:bg-indigo-700
                text-white 
                px-12 
                py-4 
                rounded-xl 
                font-semibold
                transition-all
                duration-300
                hover:scale-105
                hover:shadow-2xl
              "
            >
              Hire Me
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#projects"
              className="
                inline-flex 
                items-center 
                px-12 
                py-4 
                rounded-xl 
                font-semibold
                border 
                border-gray-700
                text-gray-300
                hover:text-white
                hover:border-indigo-500
                hover:bg-gray-900
                transition-all
                duration-300
              "
            >
              View Projects
            </a>
          </div>
        </div>

        {/* RIGHT – Profile Image */}
        <div data-aos="fade-left" className="flex justify-center">
          <div className="relative group">
            <div className="absolute inset-0 rounded-full bg-indigo-600/30 blur-2xl opacity-70 group-hover:opacity-100 transition"></div>

            <img
              src={profilepic}
              alt="Vinayak Agrawal - Developer & Digital Marketer"
              className="
                relative
                w-72
                h-72
                md:w-96
                md:h-96
                rounded-full
                object-contain
                object-top
                bg-gray-900
                border-4
                border-indigo-500/40
                shadow-2xl
                transition-all
                duration-500
                group-hover:scale-105
                p-4
              "
            />
          </div>
        </div>

      </div>
    </section>
  );
}
