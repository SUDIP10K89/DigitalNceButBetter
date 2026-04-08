'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { semestersData } from '@/lib/data';
import { AlertCircle, ArrowLeft, Download, ExternalLink, FileText } from 'lucide-react';

export default function SubjectPageClient({
  id,
  subjectSlug,
}: {
  id: string;
  subjectSlug: string;
}) {
  const router = useRouter();
  const [iframeError, setIframeError] = useState(false);
  const [allowSharepointEmbed, setAllowSharepointEmbed] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const { semesterData, subjectData } = useMemo(() => {
    const semester = semestersData.find(
      (s) => s.semester.toLowerCase().replace(/\s+/g, '-') === id
    );

    const subject = semester?.subjects.find(
      (s) => encodeURIComponent(s.name.toLowerCase().replace(/\s+/g, '-')) === subjectSlug
    );

    return { semesterData: semester, subjectData: subject };
  }, [id, subjectSlug]);

  if (!semesterData || !subjectData) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
          Subject not found
        </h1>
        <button
          onClick={() => router.back()}
          className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-2"
        >
          <ArrowLeft size={16} /> Go Back
        </button>
      </div>
    );
  }

  const getGoogleFileId = (link: string) => {
    const idFromPath = link.match(/\/d\/([^/]+)\//)?.[1];
    const idFromQuery = link.match(/[?&]id=([^&]+)/)?.[1];
    return idFromPath || idFromQuery || null;
  };

  const getSharepointDownloadUrl = (link: string) => {
    return link.includes('?') ? `${link}&download=1` : `${link}?download=1`;
  };

  const handleDownload = async () => {
    if (isDownloading) return;
    setIsDownloading(true);

    try {
      if (subjectData.link_type === 'google_drive') {
        const fileId = getGoogleFileId(subjectData.link);
        const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;

        if (!fileId || !apiKey) {
          throw new Error('Missing Google Drive file ID or API key.');
        }

        const response = await fetch(
          `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${apiKey}`
        );

        if (!response.ok) {
          throw new Error(`Download failed with status ${response.status}.`);
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', subjectData.name);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        return;
      }

      const downloadUrl =
        subjectData.link_type === 'sharepoint'
          ? getSharepointDownloadUrl(subjectData.link)
          : subjectData.link;

      const link = document.createElement('a');
      link.href = downloadUrl;
      link.setAttribute('download', subjectData.name);
      link.rel = 'noopener noreferrer';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download the file. Please try previewing it instead.');
    } finally {
      setIsDownloading(false);
    }
  };

  // Determine the best way to embed based on link type
  const isSharePoint = subjectData.link_type === 'sharepoint';
  let embedUrl = subjectData.link;

  if (subjectData.link_type === 'google_drive') {
    // Convert view link to preview link for embedding
    embedUrl = subjectData.link
      .replace('/view?usp=sharing', '/preview')
      .replace('/view?usp=drive_link', '/preview');
  } else if (isSharePoint) {
    // Use Office Online Viewer for SharePoint documents as requested
    // This often works better for Word, Excel, and PowerPoint files
    // embedUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
    //   subjectData.link
    // )}`;
    embedUrl = subjectData.link
  }

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-2 sm:px-3 lg:px-4 h-12 flex items-center flex-shrink-0 w-full">
        <div className="max-w-7xl mx-auto w-full flex items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href={`/semester/${id}`}
            className="inline-flex items-center justify-center h-9 w-9 border border-slate-200 dark:border-slate-700 rounded-none text-slate-500 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex-shrink-0"
            aria-label={`Back to ${semesterData.semester}`}
            title={`Back to ${semesterData.semester}`}
          >
            <ArrowLeft size={16} />
          </Link>

          <div className="flex items-center gap-2 min-w-0 flex-1">
            <h1 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
              {subjectData.name}
            </h1>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="inline-flex items-center justify-center h-9 w-9 sm:h-auto sm:w-auto sm:px-3 sm:py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-none transition-colors whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
              aria-label="Download"
              title="Download"
            >
              <Download size={16} />
              <span className="hidden sm:inline">
                {isDownloading ? 'Downloading…' : 'Download'}
              </span>
            </button>
            <a
              href={subjectData.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-9 w-9 sm:h-auto sm:w-auto sm:px-3 sm:py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-none transition-colors whitespace-nowrap"
              aria-label="Open in new tab"
              title="Open in new tab"
            >
              <ExternalLink size={16} />
              <span className="hidden sm:inline">Open</span>
            </a>
          </div>
        </div>
      </div>
{/* max-w-7xl mx-auto w-full flex items-center gap-3 px-4 sm:px-6 lg:px-8 */}
      {/* Viewer Area */}
      <div className="flex-1 bg-slate-100 dark:bg-slate-950 p-0 overflow-hidden flex flex-col ">
        <div className="flex-1 w-full max-w-5xl mx-auto bg-white dark:bg-slate-900 rounded-none border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden relative flex flex-col ">
          {isSharePoint && !allowSharepointEmbed ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <AlertCircle className="h-12 w-12 text-amber-500 mb-4" />
              <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
                SharePoint blocks embedding
              </h3>
              <p className="text-slate-500 dark:text-slate-400 max-w-md mb-6">
                Many SharePoint links send headers that prevent iframes from rendering on
                other sites. The link still works in a new tab.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={subjectData.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-none transition-colors"
                >
                  Open Document
                  <ExternalLink size={16} />
                </a>
                <button
                  onClick={() => setAllowSharepointEmbed(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-none hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Try Embed Anyway
                </button>
              </div>
            </div>
          ) : iframeError ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <AlertCircle className="h-12 w-12 text-amber-500 mb-4" />
              <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
                Unable to display document
              </h3>
              <p className="text-slate-500 dark:text-slate-400 max-w-md mb-6">
                This document (SharePoint) cannot be embedded directly due to security
                restrictions from the provider. Please open it in a new tab to view.
              </p>
              <a
                href={subjectData.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-none transition-colors"
              >
                Open Document
                <ExternalLink size={16} />
              </a>
            </div>
          ) : (
            <>
              <iframe
                src={embedUrl}
                className="w-full h-full border-0 flex-1"
                allow="autoplay"
                onError={() => setIframeError(true)}
                title={subjectData.name}
              />
              {/* Manual fallback button if iframe fails to load (since we can't always detect it) */}
              <div className="absolute bottom-4 right-4 z-10">
                <button
                  onClick={() => setIframeError(true)}
                  className="px-3 py-1.5 bg-white/90 dark:bg-slate-800/90 backdrop-blur shadow-sm border border-slate-200 dark:border-slate-700 rounded-none text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-all"
                >
                  Not loading? Click here
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
