'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/animations/variants';

export default function About() {
  const stats = [
    { label: 'Projects Completed', value: '6' },
    { label: 'Certifications', value: '12' },
    { label: 'Technologies', value: '25+' },
    { label: 'Experience(Internship)', value: '2+' },
  ];

  return (
    <section
      id="about"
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
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
        </motion.div>

        {/* Content Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div variants={staggerItem} className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                4th Year B.Tech Student
              </h3>
              <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                Computer Science & Data Science Student
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                I&apos;m a passionate Data Science Student with a strong focus on Computer Science and Data Science.
                Currently pursuing my B.Tech degree in Vardhaman College of Engineering, I have hands-on experience in full-stack development and
                machine learning. I love building intelligent solutions that make a real impact.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xl font-semibold text-slate-900 dark:text-white">
                Strong Interest In:
              </h4>
              <ul className="grid grid-cols-2 gap-3">
                {[
                  'Artificial Intelligence',
                  'Machine Learning',
                  'Full Stack Development',
                  'Data Science',
                  'Software Engineering',
                  'Cloud Computing',
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 text-slate-700 dark:text-slate-300"
                  >
                    <span className="w-2 h-2 bg-primary dark:bg-accent rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  className="p-6 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Profile Image */}
          <motion.div
            variants={staggerItem}
            className="flex justify-center items-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative w-full max-w-md"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-3xl blur-2xl opacity-30 animate-pulse" />
              
              {/* Image Container */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-primary/20 dark:border-accent/20 shadow-2xl">
                <Image
                  src="/images/avatars/profile.jpeg"
                  alt="Kodipunjula Siddhartha"
                  width={400}
                  height={500}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
