'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com',
      icon: FiGithub,
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com',
      icon: FiLinkedin,
    },
    {
      name: 'Email',
      url: 'mailto:your.email@gmail.com',
      icon: FiMail,
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Top Section */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-8">
            {/* Logo & Description */}
            <div className="text-center sm:text-left">
              <Link
                href="#home"
                className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent block mb-2"
              >
                SK
              </Link>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Designed & Developed by Kodipunjula Siddhartha
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary dark:hover:bg-accent hover:text-white transition-all"
                    aria-label={social.name}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>

            {/* Scroll to Top Button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center hover:bg-primary-dark transition-colors"
              aria-label="Scroll to top"
            >
              <FiArrowUp size={20} />
            </motion.button>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-600 to-transparent" />

          {/* Bottom Section */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              © {currentYear} Kodipunjula Siddhartha. All Rights Reserved.
            </p>

            {/* Quick Links */}
            <div className="flex gap-6 text-sm">
              <Link
                href="#home"
                className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-accent transition-colors"
              >
                Home
              </Link>
              <Link
                href="#projects"
                className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-accent transition-colors"
              >
                Projects
              </Link>
              <Link
                href="#contact"
                className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-accent transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Design Credit */}
          <p className="text-xs text-center text-slate-500 dark:text-slate-500">
            Built with Next.js, TypeScript, Tailwind CSS, Framer Motion & GSAP
          </p>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-10 right-10 w-20 h-20 bg-primary/5 rounded-full blur-2xl pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-10 left-10 w-20 h-20 bg-accent/5 rounded-full blur-2xl pointer-events-none"
      />
    </footer>
  );
}
