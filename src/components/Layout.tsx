import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Shortlist } from "./Shortlist";

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

export function Layout({ children, title }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <Link
            to="/"
            className="text-3xl font-bold text-blue-600"
          >
            Influencer Search
          </Link>

          {title && (
            <h1 className="text-xl text-gray-700 mt-2">{title}</h1>
          )}
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {children}
        </div>

        <div>
          <Shortlist />
        </div>
      </div>
    </div>
  );
}