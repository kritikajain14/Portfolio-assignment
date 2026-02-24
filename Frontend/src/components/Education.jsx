import React from 'react';
import { useInView } from 'react-intersection-observer';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          <span className="bg-linear-to-r from-rose to-orange bg-clip-text text-transparent">
            Education
          </span>
        </h2>

        <div
          ref={ref}
          className={`max-w-3xl mx-auto transition-all duration-1000 transform ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white/10 transition-all duration-500">
            <div className="absolute top-0 left-0 w-1 h-full bg-linear-to-b from-rose to-orange rounded-l-2xl"></div>
            
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <h3 className="text-xl font-semibold text-orange">B.Tech – Electronics and Communication Engineering</h3>
              <span className="text-sm text-white/60">2022 – 2026</span>
            </div>
            
            <p className="text-white/80 text-lg mb-2">Guru Gobind Singh Indraprastha University</p>
            <p className="text-white/70">CGPA: 8.5/10</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;