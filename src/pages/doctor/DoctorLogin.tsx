import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../../components/ui/card';
import { HeartPulse, ArrowLeft, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DoctorLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const setRole = useAuthStore(state => state.setRole);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setRole('doctor');
      navigate('/doctor/portal');
    }
  };

  return (
    <div className="min-h-screen border-t-4 border-t-accent bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="absolute top-4 left-4">
        <Link to="/" className="flex items-center text-sm font-medium text-textMuted hover:text-accent transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
        </Link>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="sm:mx-auto sm:w-full sm:max-w-md cursor-default">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
            <Stethoscope className="h-8 w-8 text-accent" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-heading font-extrabold text-textPrimary">
          Doctor Portal
        </h2>
        <p className="mt-2 text-center text-sm text-textMuted font-body">
          Authorized Medical Personnel Only
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="border-t-4 border-t-accent">
          <form onSubmit={handleLogin}>
            <CardHeader>
              <CardDescription>Sign in with your registered email and password.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none font-body">Email</label>
                <Input 
                  type="email" 
                  placeholder="doctor@hospital.gov.in" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none font-body">Password</label>
                <Input 
                  type="password" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required 
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button type="submit" variant="accent" className="w-full text-white">Sign In</Button>
            </CardFooter>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
