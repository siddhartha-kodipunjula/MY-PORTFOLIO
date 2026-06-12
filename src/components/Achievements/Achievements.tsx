'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiAward,
  FiCode,
  FiGithub,
} from 'react-icons/fi';
import { staggerContainer, staggerItem } from '@/animations/variants';

export default function Achievements() {
  const [counts, setCounts] = useState({
    certifications: 0,
    projects: 0,
    internships: 0,
    hackathons: 0,
  });

  const achievements = [
    { label: 'Certifications Completed', value: 12, icon: FiAward },
    { label: 'Projects Built', value: 6, icon: FiCode },
    { label: 'Internships', value: 2, icon: FiGithub },
    { label: 'Hackathons Participated', value: 3, icon: FiAward },
  ];

  useEffect(() => {
    const targets = {
      certifications: 12,
      projects: 6,
      internships: 2,
      hackathons: 3,
    };

    const increment = () => {
      setCounts((prev) => ({
        certifications: Math.min(
          prev.certifications + 1,
          targets.certifications
        ),
        projects: Math.min(prev.projects + 1, targets.projects),
        internships: Math.min(
          prev.internships + 1,
          targets.internships
        ),
        hackathons: Math.min(prev.hackathons + 1, targets.hackathons),
      }));
    };

    const timer = setInterval(increment, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="achievements"
      className="relative py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            My Achievements
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
        </motion.div>

        {/* Achievements Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {achievements.map((achievement, index) => {
            const countKey = Object.keys(counts)[index] as keyof typeof counts;
            const Icon = achievement.icon;

            return (
              <motion.div
                key={index}
                variants={staggerItem}
                whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(37, 99, 235, 0.2)' }}
                className="p-8 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all text-center"
              >
                {/* Icon */}
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4"
                >
                  <Icon className="text-primary dark:text-accent text-3xl" />
                </motion.div>

                {/* Count */}
                <motion.div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  {counts[countKey]}+
                </motion.div>

                {/* Label */}
                <p className="text-slate-600 dark:text-slate-400 font-medium">
                  {achievement.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        
        
      </div>
    </section>
  );
}
