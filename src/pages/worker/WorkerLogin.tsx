import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../../components/ui/card';
import { HeartPulse, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WorkerLogin() {
  const [healthId, setHealthId] = useState('');
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  
  const setRole = useAuthStore(state => state.setRole);
  const navigate = useNavigate();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (healthId && phone) {
      setOtpSent(true);
      // Mock logic: Firebase Recaptcha verification triggers here
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === '123456') { // Mock OTP Verification
      setRole('worker');
      navigate('/worker/dashboard');
    } else {
      alert("Invalid OTP! Try 123456 for demo.");
    }
  };

  return (
    <div className="min-h-screen border-t-4 border-t-primary bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="absolute top-4 left-4">
        <Link to="/" className="flex items-center text-sm font-medium text-textMuted hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
        </Link>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="sm:mx-auto sm:w-full sm:max-w-md cursor-default">
        <div className="flex justify-center">
          <HeartPulse className="h-12 w-12 text-primary" />
        </div>
        <h2 className="mt-6 text-center text-3xl font-heading font-extrabold text-textPrimary">
          Worker Login
        </h2>
        <p className="mt-2 text-center text-sm text-textMuted font-body">
          Access your digital health record securely
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card>
          {!otpSent ? (
            <form onSubmit={handleSendOtp}>
              <CardHeader>
                <CardDescription>Enter your SwasthyaID credentials to receive a text message code.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none font-body">Health ID (e.g. MI3946)</label>
                  <Input 
                    type="text" 
                    placeholder="MI3946" 
                    value={healthId} 
                    onChange={e => setHealthId(e.target.value)}
                    required
                    className="font-mono uppercase" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none font-body">Phone Number</label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-border bg-slate-50 text-textMuted sm:text-sm">
                      +91
                    </span>
                    <Input 
                      type="tel" 
                      placeholder="9876543210" 
                      className="rounded-l-none" 
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      required 
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col space-y-4">
                <Button type="submit" className="w-full">Send OTP</Button>
                <p className="text-sm text-center text-textMuted w-full">
                  Don't have a Health ID? <Link to="/worker/register" className="text-primary hover:underline font-medium">Register here</Link>
                </p>
              </CardFooter>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp}>
              <CardHeader>
                <CardTitle className="text-xl">Verify Phone</CardTitle>
                <CardDescription>We've sent a 6-digit code to +91 {phone}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none font-body">One Time Password (OTP)</label>
                  <Input 
                    type="text" 
                    placeholder="••••••" 
                    maxLength={6} 
                    className="bg-slate-50 tracking-widest text-center text-xl font-mono h-12"
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                    required 
                  />
                  <p className="text-xs text-textMuted pt-1 italic">Use '123456' for demo</p>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col space-y-2">
                <Button type="submit" className="w-full">Sign In</Button>
                <Button type="button" variant="ghost" onClick={() => setOtpSent(false)} className="w-full">Back</Button>
              </CardFooter>
            </form>
          )}
        </Card>
      </motion.div>
    </div>
  );
}
