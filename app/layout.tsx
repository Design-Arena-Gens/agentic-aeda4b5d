import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cinematic Prompt Studio',
  description: 'Turn simple ideas into cinematic text-to-video prompts',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-container">
          <header className="app-header">
            <h1>Cinematic Prompt Studio</h1>
            <p>Turn simple ideas into production-ready video prompts.</p>
          </header>
          <main className="app-main">{children}</main>
          <footer className="app-footer">
            <span>Built for AI video generators ? Vercel-ready</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
