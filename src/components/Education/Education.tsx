'use client';

import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, cardHover } from '@/animations/variants';
import { education } from '@/data/content';

export default function Education() {
  return (
    <section id="education" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
        </motion.div>

        {/* Education Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent transform -translate-x-1/2" />

          {/* Education Items */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="space-y-12"
          >
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'md:grid-flow-dense' : ''
                }`}
              >
                {/* Content */}
                <div
                  className={`${
                    index % 2 === 1
                      ? 'md:col-start-1 md:col-end-2'
                      : 'md:col-start-2 md:col-end-3'
                  }`}
                >
                  <motion.div
                    {...cardHover}
                    className="p-6 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all"
                  >
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-primary dark:text-accent font-semibold mb-2">
                      {edu.school}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                      {edu.duration.start} - {edu.duration.end}
                    </p>

                    {/* CGPA or Percentage */}
                    <div className="mb-3 p-3 bg-primary/10 dark:bg-accent/10 rounded-lg">
                      {edu.cgpa ? (
                        <p className="text-sm text-slate-900 dark:text-white">
                          <span className="font-semibold text-primary dark:text-accent">
                            CGPA:
                          </span>{' '}
                          {edu.cgpa}
                        </p>
                      ) : (
                        <p className="text-sm text-slate-900 dark:text-white">
                          <span className="font-semibold text-primary dark:text-accent">
                            Percentage:
                          </span>{' '}
                          {edu.percentage}
                        </p>
                      )}
                    </div>

                    <p className="text-slate-600 dark:text-slate-400">
                      {edu.description}
                    </p>
                  </motion.div>
                </div>

                {/* Timeline Dot */}
                <div className="hidden md:flex justify-center items-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-accent shadow-lg"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
