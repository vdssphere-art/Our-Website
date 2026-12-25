"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "What kind of projects does VDS_SPHERE take on?",
    answer:
      "We design and build web applications, mobile apps, e-commerce storefronts, UI/UX design systems, and custom software. From a focused landing page to a full product build, we scope each engagement around your goals.",
  },
  {
    question: "How do we get started and what is the process?",
    answer:
      "Share your idea through the contact form and we'll schedule a free discovery call. From there we define scope, milestones, and timeline, then move into design, development, testing, and launch with direct communication throughout.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A marketing site or landing page usually takes 1–3 weeks, a custom web application 6–12 weeks, and a mobile product 10–16 weeks. We confirm a realistic delivery schedule before any work begins.",
  },
  {
    question: "What technologies do you work with?",
    answer:
      "Our core stack includes Next.js, React, TypeScript, Tailwind CSS, Node.js, and React Native. We choose tools based on what is best for scalability, performance, and long-term maintainability rather than trends.",
  },
  {
    question: "How much does it cost to work with VDS_SPHERE?",
    answer:
      "Pricing depends on scope, complexity, and timelines. We offer fixed-price project quotes as well as flexible monthly retainers for ongoing design and engineering support, with transparent milestones and no hidden fees.",
  },
  {
    question: "Do I own the code and design files when the project ends?",
    answer:
      "Yes. Upon final payment, you receive full ownership of the source code, design assets, and documentation, along with a clean handoff so your team can maintain or extend the product independently.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Every build includes a post-launch warranty period for bug fixes. We also offer optional maintenance and growth retainers covering updates, performance tuning, SEO, and new feature development.",
  },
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
          aria-expanded={isMainExpanded}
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
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="flex flex-col md:flex-row w-full pb-16">
                {/* Left empty column to push questions to the right on desktop */}
                <div className="hidden md:block md:w-1/2"></div>

                {/* Right column with the list of questions */}
                <div className="w-full md:w-1/2 flex flex-col">
                  {faqs.map(({ question, answer }) => (
                    <SubFAQItem key={question} question={question} answer={answer} />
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
function SubFAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-[#333] w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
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
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
