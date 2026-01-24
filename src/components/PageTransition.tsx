import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
}

export const PageTransition = ({ children }: PageTransitionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        transition: {
          duration: 0.6,
          ease: [0.23, 1, 0.32, 1] as const,
        }
      }}
      exit={{ 
        opacity: 0, 
        y: -20,
        transition: {
          duration: 0.4,
          ease: [0.23, 1, 0.32, 1] as const,
        }
      }}
    >
      {children}
    </motion.div>
  );
};

// Loading overlay for route transitions
export const PageLoader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="fixed inset-0 z-[100] bg-background flex items-center justify-center pointer-events-none"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-8 h-8 border border-accent border-t-transparent rounded-full mx-auto mb-4"
        />
        <span className="text-xs uppercase tracking-[0.3em] text-accent">Éclat Noir</span>
      </motion.div>
    </motion.div>
  );
};

