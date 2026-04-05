'use client';

import { use, useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { semestersData } from '@/lib/data';
import { ArrowLeft, ExternalLink, FileText, AlertCircle } from 'lucide-react';

export default function SubjectPage({ params }: { params: Promise<{ id: string; subjectSlug: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [iframeError, setIframeError] = useState(false);

  const { semesterData, subjectData } = useMemo(() => {
    const semester = semestersData.find(
      (s) => s.semester.toLowerCase().replace(/\s+/g, '-') === resolvedParams.id
    );
    
    const subject = semester?.subjects.find(
      (s) => encodeURIComponent(s.name.toLowerCase().replace(/\s+/g, '-')) === resolvedParams.subjectSlug
    );
    
    return { semesterData: semester, subjectData: subject };
  }, [resolvedParams.id, resolvedParams.subjectSlug]);

  if (!semesterData || !subjectData) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Subject not found</h1>
        <button 
          onClick={() => router.back()}
          className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-2"
        >
          <ArrowLeft size={16} /> Go Back
        </button>
      </div>
    );
  }

  // Determine the best way to embed based on link type
  let embedUrl = subjectData.link;
  if (subjectData.link_type === 'google_drive') {
    // Convert view link to preview link for embedding
    embedUrl = subjectData.link.replace('/view?usp=sharing', '/preview').replace('/view?usp=drive_link', '/preview');
  }

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 py-4 flex-shrink-0">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link 
              href={`/semester/${resolvedParams.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors mb-2"
            >
              <ArrowLeft size={14} /> Back to {semesterData.semester}
            </Link>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="text-indigo-600 dark:text-indigo-400" size={24} />
              {subjectData.name}
            </h1>
          </div>
          
          <a
            href={subjectData.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap"
          >
            Open in New Tab
            <ExternalLink size={16} />
          </a>
        </div>
      </div>

      {/* Viewer Area */}
      <div className="flex-1 bg-slate-100 dark:bg-slate-950 p-4 md:p-6 overflow-hidden flex flex-col">
        <div className="flex-1 w-full max-w-5xl mx-auto bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden relative flex flex-col">
          {iframeError ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <AlertCircle className="h-12 w-12 text-amber-500 mb-4" />
              <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">Unable to display document</h3>
              <p className="text-slate-500 dark:text-slate-400 max-w-md mb-6">
                This document cannot be embedded directly due to platform restrictions. Please open it in a new tab to view.
              </p>
              <a
                href={subjectData.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
              >
                Open Document
                <ExternalLink size={16} />
              </a>
            </div>
          ) : (
            <iframe
              src={embedUrl}
              className="w-full h-full border-0 flex-1"
              allow="autoplay"
              onError={() => setIframeError(true)}
              title={subjectData.name}
            />
          )}
        </div>
      </div>
    </div>
  );
}
