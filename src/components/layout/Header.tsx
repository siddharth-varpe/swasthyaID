import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Globe } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <HeartPulse className="h-8 w-8 text-danger" />
          <span className="font-heading font-bold text-xl text-primary tracking-tight">SwasthyaID</span>
        </Link>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-1 text-sm font-medium hover:text-primary transition-colors">
            <Globe className="h-4 w-4" />
            <span>English</span>
          </button>
          <div className="hidden md:flex space-x-2 border-l pl-4">
            <Link to="/worker/login" className="text-sm font-medium hover:bg-slate-100 px-3 py-2 rounded-md transition-colors">Worker Login</Link>
            <Link to="/doctor/login" className="text-sm font-medium hover:bg-slate-100 px-3 py-2 rounded-md transition-colors">Doctor Login</Link>
            <Link to="/admin/login" className="text-sm font-medium hover:bg-slate-100 px-3 py-2 rounded-md transition-colors">Admin Login</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
