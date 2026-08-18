import './globals.css';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { RoleSimulatorProvider } from '@/components/providers/RoleSimulatorProvider';
import { Toaster } from 'sonner';

export const metadata = {
  title: 'Project Detail & Task Management | Exhibyte',
  description: 'Enterprise project management with real-time tasks, optimistic updates, comments, and activity feeds.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full bg-slate-50 antialiased">
      <body className="h-full flex flex-col font-sans text-slate-900 bg-slate-50">
        <QueryProvider>
          <RoleSimulatorProvider>
            {children}
            <Toaster position="top-right" richColors closeButton />
          </RoleSimulatorProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
