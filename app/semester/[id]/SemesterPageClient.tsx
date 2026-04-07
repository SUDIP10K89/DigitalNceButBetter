'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { semestersData } from '@/lib/data';
import { ArrowLeft, BookOpen, ExternalLink, FileText, Search } from 'lucide-react';

export default function SemesterPageClient({ id }: { id: string }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const semesterData = useMemo(() => {
    return semestersData.find(
      (s) => s.semester.toLowerCase().replace(/\s+/g, '-') === id
    );
  }, [id]);

  const filteredSubjects = useMemo(() => {
    if (!semesterData) return [];
    if (!searchQuery.trim()) return semesterData.subjects;

    const query = searchQuery.toLowerCase();
    return semesterData.subjects.filter((subject) =>
      subject.name.toLowerCase().includes(query)
    );
  }, [semesterData, searchQuery]);

  if (!semesterData) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
          Semester not found
        </h1>
        <button
          onClick={() => router.push('/semesters')}
          className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-2"
        >
          <ArrowLeft size={16} /> Back to Semesters
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col w-full">
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 h-12 flex items-center flex-shrink-0 w-full">
        <div className="max-w-7xl mx-auto w-full flex items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/semesters"
            className="inline-flex items-center justify-center h-9 w-9 border border-slate-200 dark:border-slate-700 rounded-none text-slate-500 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex-shrink-0"
            aria-label="Back to Semesters"
            title="Back to Semesters"
          >
            <ArrowLeft size={16} />
          </Link>

          <div className="min-w-0 flex-1 flex items-center gap-2">
            <h1 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
              {semesterData.semester}
            </h1>
            <span className="hidden sm:inline-flex text-xs font-medium px-2 py-1 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 rounded-none">
              {semesterData.subjects.length} subjects
            </span>
          </div>

          <div className="relative w-36 sm:w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Filter..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-9 pr-3 rounded-none bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-900 text-sm outline-none text-slate-900 dark:text-white shadow-sm transition-all"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
        {filteredSubjects.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-none border border-slate-200 dark:border-slate-800">
          <BookOpen className="mx-auto h-12 w-12 text-slate-300 dark:text-slate-600 mb-4" />
          <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">
            No subjects found
          </h3>
          <p className="text-slate-500 dark:text-slate-400">
            Try adjusting your search query.
          </p>
        </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubjects.map((subject, index) => {
            const subjectSlug = encodeURIComponent(
              subject.name.toLowerCase().replace(/\s+/g, '-')
            );

            return (
              <Link href={`/semester/${id}/subject/${subjectSlug}`} key={subject.name}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group bg-white dark:bg-slate-900 rounded-none p-6 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md transition-all h-full flex flex-col"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-none group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <BookOpen size={20} />
                    </div>
                    {subject.link_type === 'google_drive' ? (
                      <span className="text-xs font-medium px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-none flex items-center gap-1">
                        Drive
                      </span>
                    ) : (
                      <span className="text-xs font-medium px-2 py-1 bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 rounded-none flex items-center gap-1">
                        SharePoint
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {subject.name}
                  </h3>

                  <div className="mt-auto pt-4 flex items-center text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                    <FileText size={16} className="mr-1.5" />
                    View Papers
                    <ExternalLink
                      size={14}
                      className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                    />
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
        )}
      </div>
    </div>
  );
}
