import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export default function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-lg' }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div id="modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Blur Backdrop overlay */}
          <motion.div
            id="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#141414]/60 backdrop-blur-md"
            transition={{ duration: 0.2 }}
          />

          {/* Modal Card */}
          <motion.div
            id="modal-card"
            initial={{ opacity: 0, scale: 0.98, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 15 }}
            transition={{ type: 'spring', damping: 30, stiffness: 400 }}
            className={`relative w-full ${maxWidth} z-10 p-6 sm:p-8 rounded-none bg-[#f8f7f2] border-2 border-[#141414] shadow-[8px_8px_0px_#141414] overflow-hidden`}
          >
            {/* Header solid accent line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#d34a2e]" />

            {/* Title / Close button bar */}
            <div className="flex justify-between items-center mb-6 relative z-10">
              <h3 className="text-xl sm:text-2xl font-serif italic font-bold tracking-tight text-[#141414] flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#d34a2e] inline-block" />
                {title}
              </h3>
              <button
                id="modal-close"
                onClick={onClose}
                className="p-1.5 border border-[#141414] bg-[#f8f7f2] text-[#141414] hover:bg-[#141414] hover:text-[#f8f7f2] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Core Modal Body */}
            <div className="relative z-10 max-h-[70vh] overflow-y-auto pr-1">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
