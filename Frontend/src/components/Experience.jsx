import React from 'react';
import { useInView } from 'react-intersection-observer';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      role: 'Web Development Intern',
      company: 'Dynamix Networks',
      duration: 'Sep 2025 – Dec 2025',
      details: 'Delivered technical assignments, strengthened modular coding, debugging, and remote collaboration skills.',
    },
    {
      role: 'Software Engineering Job Simulation',
      company: 'Quantium (Forage)',
      duration: 'Feb 2026',
      details: 'Built interactive Dash application, automated testing suite using Bash, improved UI experience.',
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          <span className="bg-linear-to-r from-rose to-orange bg-clip-text text-transparent">
            Internship Experience
          </span>
        </h2>

        <div
          ref={ref}
          className="space-y-6"
        >
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 transition-all duration-500 transform hover:scale-102 ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-linear-to-b from-rose to-orange rounded-l-2xl"></div>
              
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 className="text-xl font-semibold text-orange">{exp.role}</h3>
                <span className="text-sm text-white/60">{exp.duration}</span>
              </div>
              
              <p className="text-white/80 font-medium mb-2">{exp.company}</p>
              <p className="text-white/70">{exp.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;