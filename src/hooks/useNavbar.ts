'use client';

/**
 * Custom hook for handling scroll progress
 * Updates a progress bar based on scroll position
 */
export const useScrollProgress = () => {
  if (typeof window === 'undefined') return;

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
    }
  };

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
};

/**
 * Hook to hide/show navbar on scroll
 */
export const useNavbarScroll = () => {
  let lastScrollY = 0;

  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (scrollY > lastScrollY) {
      // Scrolling down
      document.querySelector('nav')?.classList.add('hidden');
    } else {
      // Scrolling up
      document.querySelector('nav')?.classList.remove('hidden');
    }

    lastScrollY = scrollY <= 0 ? 0 : scrollY;
  };

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
};
