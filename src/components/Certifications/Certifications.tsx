'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiAward, FiCalendar } from 'react-icons/fi';
import { staggerContainer, staggerItem } from '@/animations/variants';
import { certifications } from '@/data/content';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<number | null>(null);

  return (
    <section
      id="certifications"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50"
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
            Certifications
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
        </motion.div>

        {/* Certifications List */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {certifications.map((cert, index) => (
            <motion.button
              key={index}
              variants={staggerItem}
              onClick={() => setSelectedCert(index)}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="group relative p-6 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all text-left overflow-hidden cursor-pointer"
            >
              {/* Background Gradient on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Content */}
              <div className="relative z-10 space-y-3">
                {/* Icon & Organization */}
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 dark:bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <FiAward className="text-primary dark:text-accent text-lg" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10 dark:bg-accent/10 text-xs font-semibold text-primary dark:text-accent">
                    Verified
                  </span>
                </div>

                {/* Subject/Title */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-primary dark:group-hover:text-accent transition-colors">
                    {cert.title}
                  </h3>
                </div>

                {/* Organization & Date */}
                <div className="space-y-2 text-sm">
                  <p className="text-slate-700 dark:text-slate-300 font-medium">
                    {cert.organization}
                  </p>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-xs">
                    <FiCalendar size={14} />
                    <span>{cert.date}</span>
                  </div>
                </div>

                {/* View Certificate Link */}
                <motion.div
                  className="flex items-center gap-2 pt-2 text-primary dark:text-accent font-semibold text-xs"
                  whileHover={{ x: 4 }}
                >
                  <span>View Certificate</span>
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </motion.div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCert !== null && (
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
                    {certifications[selectedCert].title}
                  </h2>
                  <div className="flex flex-col gap-2 text-slate-700 dark:text-slate-300">
                    <p className="font-semibold text-lg text-primary dark:text-accent">
                      {certifications[selectedCert].organization}
                    </p>
                    <p className="flex items-center gap-2 text-sm">
                      <FiCalendar size={16} />
                      {certifications[selectedCert].date}
                    </p>
                  </div>
                </div>

                {/* Certificate Image */}
                <div className="flex-1 p-6 flex items-center justify-center min-h-[500px]">
                  <div className="relative w-full h-full">
                    {certifications[selectedCert].image.toLowerCase().endsWith('.pdf') ? (
                      <iframe
                        src={certifications[selectedCert].image}
                        className="w-full h-full border-0"
                        title={certifications[selectedCert].title}
                      />
                    ) : (
                      <Image
                        src={certifications[selectedCert].image}
                        alt={certifications[selectedCert].title}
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
