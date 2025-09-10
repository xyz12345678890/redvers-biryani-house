import './globals.css';
import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { AIChat } from '@/components/ai-chat';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'Redvers Biryani House - Authentic Indian Cuisine',
  description: 'Experience authentic Indian flavors in Redvers, Saskatchewan. Specializing in traditional biryani, curries, and Indian delicacies. Order online or reserve your table today!',
  keywords: 'Indian restaurant, biryani, Redvers, Saskatchewan, Indian food, curry, authentic cuisine, takeout, delivery, reservations',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <AIChat />
          <Toaster position="top-center" richColors />
        </div>
      </body>
    </html>
  );
}