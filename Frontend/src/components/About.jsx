import React from 'react';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          <span className="bg-linear-to-r from-rose to-orange bg-clip-text text-transparent">
            About Me
          </span>
        </h2>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-8 items-center transition-all duration-1000 transform ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          {/* Left Column - Image/Icon */}
          <div className="relative">
            <div className="relative z-10 p-8">
              <div className="w-64 h-64 mx-auto rounded-full bg-linear-to-r from-rose to-orange p-1">
                <div className="w-full h-full rounded-full bg-deep-navy/50 backdrop-blur-xl flex items-center justify-center">
                  <span className="text-8xl">👩‍💻</span>
                </div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-linear-to-r from-rose to-orange rounded-full blur-3xl opacity-20"></div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <p className="text-lg text-white/80 leading-relaxed">
              Passionate Full Stack Developer specializing in the MERN stack (MongoDB, Express.js, React.js, Node.js) with hands-on experience building scalable, high-performance web applications. Skilled in integrating AI-powered features, optimizing user experience, and developing responsive, intuitive UI/UX designs.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 backdrop-blur-lg border border-white/10">
                <h3 className="text-2xl font-bold text-orange">2+</h3>
                <p className="text-white/70">Years of Experience</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 backdrop-blur-lg border border-white/10">
                <h3 className="text-2xl font-bold text-orange">10+</h3>
                <p className="text-white/70">Projects Completed</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-sm">
                React.js
              </span>
              <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-sm">
                Node.js
              </span>
              <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-sm">
                MongoDB
              </span>
              <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-sm">
                Express.js
              </span>
              <span className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-sm">
                AI Integration
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;