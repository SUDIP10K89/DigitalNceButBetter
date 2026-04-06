'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { BookOpen, Search, Layers, ArrowRight, FileText, GraduationCap } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100 via-slate-50 to-slate-50 dark:from-indigo-900/20 dark:via-slate-950 dark:to-slate-950"></div>
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] opacity-30 dark:opacity-20 blur-[100px] bg-indigo-300 dark:bg-indigo-800 rounded-none mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-6"
            >
              <GraduationCap size={16} />
              <span>For Engineering Students</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 font-display"
            >
              Better <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">digitalnce</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-slate-600 dark:text-slate-300 mb-10 leading-relaxed"
            >
              Engineering Question Papers Platform organized semester-wise for easy access. Find past questions and exam papers all in one place.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/semesters"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-none shadow-lg shadow-indigo-200 dark:shadow-none transition-all hover:-translate-y-0.5 w-full sm:w-auto"
              >
                Get Started
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/search"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-none transition-all w-full sm:w-auto"
              >
                <Search size={18} />
                Search Papers
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-display mb-4">Everything you need to excel</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Designed specifically for engineering students to streamline their exam preparation and access past papers quickly.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Layers className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />,
                title: 'Semester-wise Organization',
                description: 'Navigate easily through structured folders organized by semester and subject.',
              },
              {
                icon: <Search className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
                title: 'Global Search',
                description: 'Instantly find any question paper, subject, or topic across all semesters using powerful search.',
              },
              {
                icon: <FileText className="h-6 w-6 text-purple-600 dark:text-purple-400" />,
                title: 'Built-in Viewer',
                description: 'Read question papers directly in the browser without needing to download them.',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 dark:bg-slate-800/50 rounded-none p-8 border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-none bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-950 py-12 mt-auto border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <span className="font-semibold text-slate-900 dark:text-white">Better digitalnce</span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            © {new Date().getFullYear()} Better digitalnce. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
