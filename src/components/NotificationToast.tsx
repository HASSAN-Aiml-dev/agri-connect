import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, Sprout } from 'lucide-react';

export const NotificationToast: React.FC = () => {
  const { notification } = useApp();

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed top-20 right-6 z-50 max-w-md bg-stone-900 text-stone-50 px-4 py-3 rounded-xl shadow-xl border border-stone-700/50 flex items-center gap-3 backdrop-blur-md"
        >
          <div className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg shrink-0">
            <Sprout className="w-5 h-5" />
          </div>
          <p className="text-sm font-medium text-stone-200 leading-tight">
            {notification}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
