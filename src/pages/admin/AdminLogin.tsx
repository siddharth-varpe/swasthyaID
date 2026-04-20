import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../../components/ui/card';
import { HeartPulse, ArrowLeft, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const setRole = useAuthStore(state => state.setRole);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setRole('admin');
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-background border-t-4 border-t-textPrimary flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="absolute top-4 left-4">
        <Link to="/" className="flex items-center text-sm font-medium text-textMuted hover:text-textPrimary transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
        </Link>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="sm:mx-auto sm:w-full sm:max-w-md cursor-default">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center">
            <ShieldCheck className="h-8 w-8 text-textPrimary" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-heading font-extrabold text-textPrimary">
          State Administrator
        </h2>
        <p className="mt-2 text-center text-sm text-textMuted font-body">
          Health Department Authentication
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="border-t-4 border-t-textPrimary">
          <form onSubmit={handleLogin}>
            <CardHeader>
              <CardDescription>Secure login for government healthcare administrators</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none font-body">Secure Email</label>
                <Input type="email" placeholder="admin@kerala.gov.in" value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none font-body">Master Password</label>
                <Input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button type="submit" className="w-full bg-textPrimary hover:bg-slate-800 text-white font-bold tracking-wide">Authenticate</Button>
            </CardFooter>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
