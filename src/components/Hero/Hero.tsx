'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { staggerContainer, staggerItem } from '@/animations/variants';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create floating particles
    if (!particlesRef.current) return;

    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle absolute w-1 h-1 rounded-full bg-primary opacity-30';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particlesRef.current.appendChild(particle);

      // Animate particles
      gsap.to(particle, {
        y: Math.random() * 200 - 100,
        x: Math.random() * 200 - 100,
        opacity: 0,
        duration: 15 + Math.random() * 10,
        repeat: -1,
        ease: 'none',
      });
    }
  }, []);

  useEffect(() => {
    // Mouse follow glow effect
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const { clientX, clientY } = e;
      containerRef.current.style.setProperty('--mouse-x', `${clientX}px`);
      containerRef.current.style.setProperty('--mouse-y', `${clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const socialLinks = [
    { icon: FiGithub, url: 'https://github.com' },
    { icon: FiLinkedin, url: 'https://linkedin.com' },
    { icon: FiMail, url: 'mailto:your.email@gmail.com' },
    { icon: SiLeetcode, url: 'https://leetcode.com' },
  ];

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 dark:from-primary/5 dark:via-transparent dark:to-accent/5" />

      {/* Animated Background */}
      <div
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Floating Orbs */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full filter blur-3xl opacity-20"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-20 left-10 w-72 h-72 bg-accent/20 rounded-full filter blur-3xl opacity-20"
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div variants={staggerItem} className="space-y-6">
            <motion.div variants={staggerItem} className="space-y-2">
              <motion.p
                className="text-lg font-medium text-primary dark:text-accent"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                Hi, I&apos;m
              </motion.p>
              <h1 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Kodipunjula Siddhartha
              </h1>
            </motion.div>

            <motion.div variants={staggerItem} className="space-y-2">
              <p className="text-xl text-slate-700 dark:text-slate-300 font-medium">
                4th year-B.Tech | Computer Science & Data Science Student
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                &quot;Building intelligent software, AI solutions, and impactful digital experiences.&quot;
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={staggerItem}
              className="flex flex-wrap gap-4 pt-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-primary to-primary-dark text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                View Projects
              </motion.a>
              <motion.a
                href="/resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-primary text-primary dark:text-accent dark:border-accent rounded-lg font-semibold hover:bg-primary/10 dark:hover:bg-accent/10 transition-all"
              >
                Download Resume
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={staggerItem}
              className="flex gap-4 pt-4"
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 rounded-lg bg-primary/10 dark:bg-accent/10 flex items-center justify-center text-primary dark:text-accent hover:bg-primary dark:hover:bg-accent hover:text-white transition-all"
                >
                  <link.icon size={24} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Profile Photo */}
          <motion.div
            variants={staggerItem}
            className="hidden lg:flex justify-center items-center"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative w-80 h-96"
            >
              {/* Glow Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl blur-2xl opacity-40 animate-pulse" />
              
              {/* Image Container */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-primary/30 shadow-2xl h-full">
                <Image
                  src="/images/avatars/profile.jpeg"
                  alt="Kodipunjula Siddhartha"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -right-4 bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-full font-semibold shadow-lg"
              >
                Available for Work
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <FiArrowDown className="text-primary dark:text-accent text-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
