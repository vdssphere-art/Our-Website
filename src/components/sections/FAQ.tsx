"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqQuestions: FAQItem[] = [
  {
    question: "What services does VDS_SPHERE offer?",
    answer:
      "VDS_SPHERE provides end-to-end digital solutions, including custom web application development, mobile app development, responsive corporate websites, UI/UX design systems, and cloud infrastructure architecture."
  },
  {
    question: "How do I get started with VDS_SPHERE?",
    answer:
      "Getting started is simple. Reach out through our contact form with details about your project goals and requirements. We'll schedule a discovery session to evaluate your needs, define the project scope, and provide a clear timeline and estimate."
  },
  {
    question: "Do I need to know how to code to build a website with VDS_SPHERE?",
    answer:
      "No technical or coding knowledge is required. Our team manages the entire development lifecycle from design and technical architecture to deployment. We also provide intuitive content management solutions and thorough handover documentation so you can effortlessly manage your site."
  },
  {
    question: "How much does it cost to create a website with VDS_SPHERE?",
    answer:
      "Pricing depends on the scope, feature complexity, integrations, and design requirements. We offer transparent pricing structures with both milestone-based project scopes and flexible dedicated retainer options tailored to your budget."
  },
  {
    question: "Can I get a custom domain name for my website?",
    answer:
      "Yes. We can configure and connect your existing custom domain name, or assist you in securing and setting up a new domain with full SSL encryption and DNS management."
  },
  {
    question: "How long does it take to complete a website or project?",
    answer:
      "Timelines depend on project complexity. Standard custom websites and MVP applications are typically delivered within 2 to 6 weeks, while larger enterprise software or multi-platform applications may take 8 to 12 weeks."
  },
  {
    question: "Does VDS_SPHERE provide ongoing support and maintenance?",
    answer:
      "Yes, we offer ongoing post-launch maintenance, speed optimization, security updates, and dedicated technical support packages to keep your website and applications running smoothly and securely."
  }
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
                  {faqQuestions.map((item, idx) => (
                    <SubFAQItem key={idx} item={item} />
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
function SubFAQItem({ item }: { item: FAQItem }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-[#333] w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-6 text-left hover:text-gray-300 transition-colors"
      >
        <span className="text-lg md:text-xl font-medium pr-8">
          {item.question}
        </span>
        <div className="flex-shrink-0">
          {isOpen ? (
            <Minus className="w-6 h-6" strokeWidth={1.5} />
          ) : (
            <Plus className="w-6 h-6" strokeWidth={1.5} />
          )}
        </div>
      </button>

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
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}