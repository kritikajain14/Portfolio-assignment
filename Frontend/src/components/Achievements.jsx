import React from 'react';
import { useInView } from 'react-intersection-observer';

const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const achievements = [
    {
      title: 'AI Integration Excellence',
      description: 'Delivered 2+ full-stack AI integrated projects',
      icon: '🤖',
    },
    {
      title: 'User Engagement',
      description: 'Improved user engagement by 40% through UX optimization',
      icon: '📈',
    },
    {
      title: 'Agile Collaboration',
      description: 'Successful Agile workflow collaboration across teams',
      icon: '🔄',
    },
    {
      title: 'Innovation',
      description: 'Exploring AI + Web intelligent systems',
      icon: '💡',
    },
  ];

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          <span className="bg-linear-to-r from-rose to-orange bg-clip-text text-transparent">
            Achievements
          </span>
        </h2>

        <div
          ref={ref}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:bg-white/10 transition-all duration-500 transform hover:scale-105 text-center ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="text-4xl mb-3">{achievement.icon}</div>
              <h3 className="text-lg font-semibold text-orange mb-2">{achievement.title}</h3>
              <p className="text-white/70 text-sm">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;