"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqQuestions = [
  "How do I create a website with Squarespace?",
  "Do I need to know how to code to build a website?",
  "What is a website builder and which one is best for me?",
  "How much does it cost to create a website?",
  "Can I get a custom domain name for my website?",
  "How can I offer services with my Squarespace website?",
  "Can I sell products online with a Squarespace website?"
];

export default function FAQSection() {
  const [isMainExpanded, setIsMainExpanded] = useState(false);

  return (
    <div className="w-full bg-black text-white flex justify-center py-12 px-6 md:px-12 font-sans">
      <div className="w-full max-w-7xl">
        {/* Top Border line */}
        <div className="border-t border-[#333] w-full" />

        {/* Main Header Accordion */}
        <button
          onClick={() => setIsMainExpanded(!isMainExpanded)}
          className="w-full flex justify-between items-start md:items-center py-8 group"
        >
          <h2 className="text-4xl md:text-5xl font-normal tracking-tight">
            Frequently asked questions
          </h2>
          <div className="mt-2 md:mt-0 ml-4 flex-shrink-0">
            {isMainExpanded ? (
              <Minus className="w-8 h-8 font-light" strokeWidth={1} />
            ) : (
              <Plus className="w-8 h-8 font-light" strokeWidth={1} />
            )}
          </div>
        </button>

        {/* Animated Sub-Questions Content */}
        <AnimatePresence>
          {isMainExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} // Smooth ease-out
              className="overflow-hidden"
            >
              <div className="flex flex-col md:flex-row w-full pb-16">
                {/* Left empty column to push questions to the right on desktop */}
                <div className="hidden md:block md:w-1/2"></div>
                
                {/* Right column with the list of questions */}
                <div className="w-full md:w-1/2 flex flex-col">
                  {faqQuestions.map((question, idx) => (
                    <SubFAQItem key={idx} question={question} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Separate component for the nested individual questions
function SubFAQItem({ question }: { question: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-[#333] w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-6 text-left hover:text-gray-300 transition-colors"
      >
        <span className="text-lg md:text-xl font-medium pr-8">
          {question}
        </span>
        <div className="flex-shrink-0">
          {isOpen ? (
            <Minus className="w-6 h-6" strokeWidth={1.5} />
          ) : (
            <Plus className="w-6 h-6" strokeWidth={1.5} />
          )}
        </div>
      </button>

      {/* Optional: Add content expansion for the sub-questions here */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-400 text-base leading-relaxed">
              This is the placeholder answer for &quot;{question}&quot;. You can populate this with the actual content later.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}