'use client';

import { use, useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import Fuse from 'fuse.js';
import { semestersData, Subject, Semester } from '@/lib/data';
import { Search as SearchIcon, BookOpen, Folder, FileText, ArrowRight } from 'lucide-react';

// Flatten data for search
interface SearchItem {
  type: 'semester' | 'subject';
  title: string;
  subtitle?: string;
  url: string;
  popularity: number;
  item: any;
}

const flattenData = (): SearchItem[] => {
  const items: SearchItem[] = [];
  
  semestersData.forEach((semester, semIdx) => {
    const semesterSlug = semester.semester.toLowerCase().replace(/\s+/g, '-');
    
    // Base popularity: earlier semesters are more popular (more students)
    const semPopularity = 100 - (semIdx * 5);
    
    items.push({
      type: 'semester',
      title: semester.semester,
      subtitle: `${semester.subjects.length} subjects`,
      url: `/semester/${semesterSlug}`,
      popularity: semPopularity,
      item: semester
    });
    
    semester.subjects.forEach((subject, subIdx) => {
      const subjectSlug = encodeURIComponent(subject.name.toLowerCase().replace(/\s+/g, '-'));
      items.push({
        type: 'subject',
        title: subject.name,
        subtitle: `in ${semester.semester}`,
        url: `/semester/${semesterSlug}/subject/${subjectSlug}`,
        popularity: semPopularity - (subIdx * 0.1),
        item: subject
      });
    });
  });
  
  return items;
};

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(query);
  
  const searchItems = useMemo(() => flattenData(), []);
  
  const fuse = useMemo(() => new Fuse(searchItems, {
    keys: [
      { name: 'title', weight: 2 },
      { name: 'subtitle', weight: 1 }
    ],
    threshold: 0.4,
    ignoreLocation: true,
    minMatchCharLength: 2,
    includeScore: true,
    shouldSort: true,
  }), [searchItems]);

  const results = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const searchResults = fuse.search(searchQuery);
    
    // Custom sorting: combine fuse score with popularity
    return searchResults.sort((a, b) => {
      const scoreA = a.score || 0;
      const scoreB = b.score || 0;
      
      // If scores are very close, use popularity to tie-break
      if (Math.abs(scoreA - scoreB) < 0.1) {
        return (b.item.popularity || 0) - (a.item.popularity || 0);
      }
      
      return scoreA - scoreB;
    }).map(result => result.item);
  }, [searchQuery, fuse]);

  const semesterResults = results.filter(r => r.type === 'semester');
  const subjectResults = results.filter(r => r.type === 'subject');

  return (
    <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-display mb-6">
          Search Papers & Subjects
        </h1>
        
        <div className="relative max-w-2xl mx-auto">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
          <input
            type="text"
            placeholder="What are you looking for?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-none bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-900 text-lg outline-none text-slate-900 dark:text-white shadow-sm transition-all"
            autoFocus
          />
        </div>
      </div>

      {!searchQuery.trim() ? (
        <div className="space-y-10">
          <div className="text-center py-12">
            <SearchIcon className="mx-auto h-16 w-16 text-slate-200 dark:text-slate-800 mb-4" />
            <h3 className="text-xl font-medium text-slate-900 dark:text-white mb-2">Start typing to search</h3>
            <p className="text-slate-500 dark:text-slate-400">Search across all semesters, subjects, and question papers.</p>
          </div>
          
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
              <BookOpen className="text-indigo-500" size={20} />
              Popular Subjects
            </h2>
            <div className="grid gap-4">
              {searchItems
                .filter(item => item.type === 'subject')
                .sort((a, b) => b.popularity - a.popularity)
                .slice(0, 5)
                .map((result, idx) => (
                  <Link href={result.url} key={`pop-${idx}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.05 }}
                      className="bg-white dark:bg-slate-900 p-4 rounded-none border border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:shadow-sm transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-none mt-0.5">
                          <FileText size={18} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {result.title}
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{result.subtitle}</p>
                        </div>
                      </div>
                      <ArrowRight className="text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" size={20} />
                    </motion.div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-none border border-slate-200 dark:border-slate-800">
          <BookOpen className="mx-auto h-12 w-12 text-slate-300 dark:text-slate-700 mb-4" />
          <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">No results found for &quot;{searchQuery}&quot;</h3>
          <p className="text-slate-500 dark:text-slate-400">Try checking for typos or using different keywords.</p>
        </div>
      ) : (
        <div className="space-y-10">
          {semesterResults.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                <Folder className="text-indigo-500" size={20} />
                Semesters ({semesterResults.length})
              </h2>
              <div className="grid gap-4">
                {semesterResults.map((result, idx) => (
                  <Link href={result.url} key={`sem-${idx}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.05 }}
                      className="bg-white dark:bg-slate-900 p-4 rounded-none border border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:shadow-sm transition-all flex items-center justify-between group"
                    >
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {result.title}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{result.subtitle}</p>
                      </div>
                      <ArrowRight className="text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" size={20} />
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {subjectResults.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                <FileText className="text-blue-500" size={20} />
                Subjects ({subjectResults.length})
              </h2>
              <div className="grid gap-4">
                {subjectResults.map((result, idx) => (
                  <Link href={result.url} key={`sub-${idx}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.05 }}
                      className="bg-white dark:bg-slate-900 p-4 rounded-none border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:shadow-sm transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-none mt-0.5">
                          <BookOpen size={18} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {result.title}
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{result.subtitle}</p>
                        </div>
                      </div>
                      <ArrowRight className="text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" size={20} />
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex items-center justify-center">
        <div className="animate-spin rounded-none h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    }>
      <SearchResults />
    </Suspense>
  );
}
