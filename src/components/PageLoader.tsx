"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111111] text-white"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-3"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF4D1C] font-display text-lg font-extrabold text-white">
              SK
            </span>
            <span className="font-display text-3xl font-bold tracking-tight">
              Suraj Kumar<span className="text-[#FF4D1C]">.</span>
            </span>
          </motion.div>
          <div className="mt-5 h-1 w-44 overflow-hidden rounded-full bg-white/15">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
              className="h-full w-full bg-gradient-to-r from-[#FF4D1C] to-[#FF7A00]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
