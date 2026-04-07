import type {Metadata} from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/navbar';
import { InstallPWA } from '@/components/install-pwa';

export const metadata: Metadata = {
  title: 'Better digitalnce | Question Papers Platform',
  description: 'Engineering Question Papers Platform organized semester-wise for easy access',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico', 
    apple: '/apple-icon.png', 
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 font-sans antialiased selection:bg-indigo-100 dark:selection:bg-indigo-900/50">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navbar />
          <main className="pt-14 min-h-screen flex flex-col">
            {children}
          </main>
          
          <InstallPWA />
        </ThemeProvider>
      </body>
    </html>
  );
}
