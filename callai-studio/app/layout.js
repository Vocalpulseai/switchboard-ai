import "./globals.css";
import Link from "next/link";
import JackMark from "@/components/JackMark";

export const metadata = {
  title: "Switchboard — build AI chat & call agents",
  description:
    "Create AI agents that answer chats and phone calls for your business. Bring your own API keys, no subscription.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <nav className="nav">
            <Link href="/" className="nav-brand">
              <JackMark />
              Switchboard
            </Link>
            <div className="nav-links">
              <a href="https://github.com" target="_blank" rel="noreferrer">
                Source
              </a>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/dashboard/agents/new" className="btn btn-amber">
                New agent
              </Link>
            </div>
          </nav>
        </div>
        {children}
      </body>
    </html>
  );
}
