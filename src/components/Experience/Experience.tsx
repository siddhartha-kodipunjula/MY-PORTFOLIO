'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiX } from 'react-icons/fi';
import { staggerContainer, staggerItem } from '@/animations/variants';
import { experiences } from '@/data/content';

export default function Experience() {
  const [selectedCert, setSelectedCert] = useState<number | null>(null);

  return (
    <section id="experience" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent transform -translate-x-1/2" />

          {/* Experience Items */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="space-y-12"
          >
            {experiences.map((exp, index) => (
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
                    whileHover={{ y: -5 }}
                    className="p-6 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all"
                  >
                    <h3 
                      className="text-2xl font-bold text-slate-900 dark:text-white mb-2 cursor-pointer hover:text-primary dark:hover:text-accent transition-colors"
                      onClick={() => exp.image && setSelectedCert(index)}
                    >
                      {exp.title}
                      {exp.image && (
                        <span className="block text-xs text-primary dark:text-accent mt-1">
                          Click to view certificate
                        </span>
                      )}
                    </h3>
                    <p className="text-primary dark:text-accent font-semibold mb-2">
                      {exp.company}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                      {exp.duration.start} - {exp.duration.end}
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      {exp.description}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400"
                        >
                          <FiCheckCircle className="text-primary dark:text-accent flex-shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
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

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCert !== null && experiences[selectedCert].image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl bg-white dark:bg-slate-800 shadow-2xl overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                title="Close certificate view"
                className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              >
                <FiX size={24} className="text-slate-900 dark:text-white" />
              </button>

              {/* Certificate Content */}
              <div className="h-full overflow-y-auto flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-primary/10 to-accent/10">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    {experiences[selectedCert].title}
                  </h2>
                  <div className="flex flex-col gap-2 text-slate-700 dark:text-slate-300">
                    <p className="font-semibold text-lg text-primary dark:text-accent">
                      {experiences[selectedCert].company}
                    </p>
                    <p className="flex items-center gap-2 text-sm">
                      {experiences[selectedCert].duration.start} - {experiences[selectedCert].duration.end}
                    </p>
                  </div>
                </div>

                {/* Certificate Image */}
                <div className="flex-1 p-6 flex items-center justify-center min-h-[500px]">
                  <div className="relative w-full h-full">
                    {experiences[selectedCert].image.toLowerCase().endsWith('.pdf') ? (
                      <iframe
                        src={experiences[selectedCert].image}
                        className="w-full h-full border-0"
                        title={experiences[selectedCert].title}
                      />
                    ) : (
                      <Image
                        src={experiences[selectedCert].image}
                        alt={experiences[selectedCert].title}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 90vw"
                      />
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}