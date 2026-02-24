import React from 'react';
import { useInView } from 'react-intersection-observer';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillsData = {
    frontend: [
      { name: 'React.js', level: 90 },
      { name: 'JavaScript (ES6+)', level: 85 },
      { name: 'HTML5/CSS3', level: 90 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'Responsive Design', level: 88 },
    ],
    backend: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 82 },
      { name: 'RESTful APIs', level: 88 },
      { name: 'MongoDB', level: 80 },
    ],
    languages: [
      { name: 'JavaScript', level: 85 },
      { name: 'C++', level: 75 },
    ],
    tools: [
      { name: 'Git/GitHub', level: 85 },
      { name: 'JWT', level: 80 },
      { name: 'OAuth', level: 78 },
      { name: 'Agile Methodology', level: 82 },
    ],
  };

  const SkillBar = ({ name, level, delay }) => (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-white/90">{name}</span>
        <span className="text-orange">{level}%</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full bg-linear-to-r from-rose to-orange rounded-full transition-all duration-1000 delay-${delay}`}
          style={{ width: inView ? `${level}%` : '0%' }}
        ></div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          <span className="bg-linear-to-r from-rose to-orange bg-clip-text text-transparent">
            Technical Skills
          </span>
        </h2>

        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-8 transition-all duration-1000 transform ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          {/* Frontend */}
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10">
            <h3 className="text-xl font-semibold mb-6 text-orange">Frontend Development</h3>
            {skillsData.frontend.map((skill, index) => (
              <SkillBar key={skill.name} {...skill} delay={index * 100} />
            ))}
          </div>

          {/* Backend */}
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10">
            <h3 className="text-xl font-semibold mb-6 text-orange">Backend Development</h3>
            {skillsData.backend.map((skill, index) => (
              <SkillBar key={skill.name} {...skill} delay={index * 100} />
            ))}
          </div>

          {/* Languages */}
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10">
            <h3 className="text-xl font-semibold mb-6 text-orange">Programming Languages</h3>
            {skillsData.languages.map((skill, index) => (
              <SkillBar key={skill.name} {...skill} delay={index * 100} />
            ))}
          </div>

          {/* Tools */}
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10">
            <h3 className="text-xl font-semibold mb-6 text-orange">Tools & Methodologies</h3>
            {skillsData.tools.map((skill, index) => (
              <SkillBar key={skill.name} {...skill} delay={index * 100} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;