/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, Sparkles, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { UserAccount } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserAccount) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  const handleDemoLogin = () => {
    const demoUser: UserAccount = {
      email: 'zavira@smartevent.com',
      name: 'Zavira Zascha Amantha Kurniawan',
      plan: 'Pro',
      createdAt: new Date().toISOString()
    };
    
    // Save to localStorage
    const savedAccounts = JSON.parse(localStorage.getItem('event_planner_accounts') || '[]');
    if (!savedAccounts.find((acc: any) => acc.email === demoUser.email)) {
      savedAccounts.push({ ...demoUser, password: 'zavira123' });
      localStorage.setItem('event_planner_accounts', JSON.stringify(savedAccounts));
    }
    
    localStorage.setItem('event_planner_logged_in_user', JSON.stringify(demoUser));
    
    setSuccess('Berhasil masuk dengan Akun Demo! Membuka Dashboard...');
    setError('');
    
    setTimeout(() => {
      onLoginSuccess(demoUser);
      onClose();
    }, 1200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !password || (!isLogin && !name)) {
      setError('Mohon lengkapi semua baris input.');
      return;
    }

    const savedAccounts = JSON.parse(localStorage.getItem('event_planner_accounts') || '[]');

    if (isLogin) {
      // Find the account
      const account = savedAccounts.find((acc: any) => acc.email.toLowerCase() === email.toLowerCase());
      if (account && account.password === password) {
        const loggedUser: UserAccount = {
          email: account.email,
          name: account.name,
          plan: account.plan || 'Free',
          createdAt: account.createdAt || new Date().toISOString()
        };
        localStorage.setItem('event_planner_logged_in_user', JSON.stringify(loggedUser));
        setSuccess(`Selamat datang kembali, ${loggedUser.name}!`);
        setTimeout(() => {
          onLoginSuccess(loggedUser);
          onClose();
        }, 1000);
      } else {
        setError('Email atau kata sandi salah. Coba isi email Demo: zavira@smartevent.com, sandi: zavira123');
      }
    } else {
      // Create new account
      const exists = savedAccounts.some((acc: any) => acc.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        setError('Email sudah terdaftar. Silakan gunakan email lain atau Masuk.');
        return;
      }

      const newAccountObj = {
        email: email.toLowerCase(),
        name,
        password,
        plan: 'Free' as const,
        createdAt: new Date().toISOString()
      };

      savedAccounts.push(newAccountObj);
      localStorage.setItem('event_planner_accounts', JSON.stringify(savedAccounts));
      
      setSuccess('Akun berhasil dibuat! Silakan masuk.');
      setName('');
      // Set to login mode
      setTimeout(() => {
        setIsLogin(true);
        setSuccess('');
      }, 1500);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ scale: 0.95, y: 15, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 15, opacity: 0 }}
        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5"
      >
        {/* Banner Pink & Purple */}
        <div className="h-2 bg-gradient-to-r from-pink-500 via-purple-500 to-fuchsia-500" />

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 transition-colors bg-neutral-100 p-1.5 rounded-full"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-6 sm:p-8">
          {/* Logo & Header */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-500 to-purple-600 shadow-lg text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-neutral-900">Event Planner Ku</h3>
              <p className="text-xs text-neutral-500 font-sans">SmartEvent Planner Dashboard</p>
            </div>
          </div>

          <h4 className="font-display text-lg font-semibold text-neutral-800 mb-1">
            {isLogin ? 'Masuk ke Dashboard' : 'Buat Akun Penyelenggara'}
          </h4>
          <p className="text-sm text-neutral-500 mb-6">
            {isLogin 
              ? 'Kelola acara pendaftaran, tiket QR, dan absensi real-time.' 
              : 'Dapatkan akses gratis sistem SmartEvent Planner cloud.'}
          </p>

          {/* Quick Demo Assist */}
          {isLogin && (
            <motion.div 
              whileHover={{ scale: 1.01 }}
              onClick={handleDemoLogin}
              className="mb-5 flex cursor-pointer items-start gap-3 rounded-xl border border-pink-200 bg-pink-50/50 p-3.5 hover:bg-pink-50 transition-colors border-dashed"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-pink-100 text-pink-600">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="text-left">
                <span className="font-sans text-xs font-semibold text-purple-800 flex items-center gap-1">
                  Coba Akses Demo Instan <ArrowRight className="h-3 w-3" />
                </span>
                <p className="text-[11px] text-purple-600/80 leading-snug mt-0.5">
                  Klik di sini untuk langsung masuk dengan akun demo terisi penuh data (zavira@smartevent.com) tanpa daftar.
                </p>
              </div>
            </motion.div>
          )}

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 p-3 text-xs text-red-600 border border-red-100">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 rounded-lg bg-emerald-50 p-3 text-xs text-emerald-700 font-medium border border-emerald-100 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              {success}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1.5">Nama Lengkap</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                    <User className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Zavira Zascha"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-purple-500 focus:bg-white transition-all focus:ring-2 focus:ring-purple-200"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">Alamat Email</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-purple-500 focus:bg-white transition-all focus:ring-2 focus:ring-purple-200"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1.5">Kata Sandi</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-purple-500 focus:bg-white transition-all focus:ring-2 focus:ring-purple-200"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 font-display font-medium text-white rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 transition-all shadow-md flex items-center justify-center gap-2 mt-2"
            >
              <span>{isLogin ? 'Masuk' : 'Daftar Sekarang'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Prompt Toggle */}
          <div className="mt-6 text-center text-xs text-neutral-500">
            {isLogin ? (
              <p>
                Belum memiliki akun?{' '}
                <button 
                  onClick={() => setIsLogin(false)}
                  className="font-semibold text-purple-600 hover:underline"
                >
                  Registrasi Gratis
                </button>
              </p>
            ) : (
              <p>
                Sudah memiliki akun?{' '}
                <button 
                  onClick={() => setIsLogin(true)}
                  className="font-semibold text-purple-600 hover:underline"
                >
                  Masuk di sini
                </button>
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
