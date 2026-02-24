import React, { useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import Typed from "typed.js";

const Hero = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const typedRef = useRef(null);
  const typedInstance = useRef(null);

  useEffect(() => {
    if (!typedRef.current) return;

    typedInstance.current = new Typed(typedRef.current, {
      strings: [
        'Full-Stack Developer',
        'MERN Stack Expert',
        'AI-Integrated Solutions',
        'UI/UX Enthusiast'
      ],
      typeSpeed: 40,
      backSpeed: 50,
      loop: true,
    });

    return () => {
      if (typedInstance.current) {
        typedInstance.current.destroy();
      }
    };
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto text-center transition-all duration-1000 transform ${
          inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
      >

        {/* Name */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
          <span className="bg-linear-to-r from-white via-rose to-orange bg-clip-text text-transparent">
            Kritika Jain
          </span>
        </h1>

        {/* Typing Animation FIXED */}
        <div className="text-xl sm:text-2xl md:text-3xl mb-8 h-20">
          <span ref={typedRef} className="text-white/90"></span>
        </div>

      </div>
    </section>
  );
};

export default Hero;