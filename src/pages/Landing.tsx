import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';
import { motion } from 'framer-motion';

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 flex flex-col items-center">
        {/* Hero Section */}
        <section className="w-full relative overflow-hidden bg-gradient-hero text-white py-24 md:py-32">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent mix-blend-overlay"></div>
          
          <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4 max-w-3xl"
            >
              <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight">
                Your Health Identity,<br/>
                <span className="text-accent-soft">Everywhere You Go</span>
              </h1>
              <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto font-body">
                SwasthyaID empowers migrant workers in Kerala with portable, secure, and multilingual digital health records accessible seamlessly at any clinic or hospital.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md pt-4"
            >
              <Link to="/worker/register" className="w-full sm:w-auto px-8 py-3 rounded-xl bg-accent text-slate-900 font-bold hover:bg-accent-soft transition-all shadow-soft flex items-center justify-center">
                Get Your Health ID
              </Link>
              <Link to="/worker/login" className="w-full sm:w-auto px-8 py-3 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-all backdrop-blur flex items-center justify-center">
                Worker Login
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Stats Section Placeholder */}
        <section className="w-full py-16 bg-white border-b">
          <div className="container px-4 md:px-6 grid gap-8 sm:grid-cols-3 text-center">
            <div className="space-y-2">
              <h3 className="text-4xl font-heading font-bold text-primary">4.8M+</h3>
              <p className="text-textMuted">Workers Protected</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-heading font-bold text-success">100%</h3>
              <p className="text-textMuted">Digital Records</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-heading font-bold text-accent">7</h3>
              <p className="text-textMuted">Languages Supported</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
