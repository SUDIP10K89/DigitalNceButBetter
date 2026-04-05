'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { semestersData } from '@/lib/data';
import { Book, ChevronRight, Folder } from 'lucide-react';

export default function SemestersPage() {
  return (
    <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white font-display mb-4">
          Select Semester
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
          Browse through engineering question papers organized by semester. Select your current semester to view available subjects.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {semestersData.map((semester, index) => {
          // Extract the number from the semester string for the URL, or use a slug
          const slug = semester.semester.toLowerCase().replace(/\s+/g, '-');
          
          return (
            <Link href={`/semester/${slug}`} key={semester.semester}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-100 dark:hover:shadow-none transition-all overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 dark:bg-indigo-900/20 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Folder size={24} />
                  </div>
                  
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {semester.semester}
                  </h2>
                  
                  <div className="mt-auto pt-4 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Book size={16} />
                      {semester.subjects.length} Subjects
                    </span>
                    <ChevronRight size={18} className="text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
