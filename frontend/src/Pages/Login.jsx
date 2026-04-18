import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock Authentication Logic for Frontend Demo
    if (email === 'admin@medas.com' && password === 'password123') {
      Swal.fire({
        title: 'Login Successful',
        text: 'Welcome to MEDAS HIMS Executive Suite',
        icon: 'success',
        background: '#141414',
        color: '#fff',
        timer: 1500,
        showConfirmButton: false
      });
      setTimeout(() => navigate('/dashboard'), 1500);
    } else {
      Swal.fire({
        title: 'Authentication Failed',
        text: 'Please check your credentials and try again.',
        icon: 'error',
        background: '#141414',
        color: '#fff',
        confirmButtonColor: '#D4AF37'
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F0F0F] px-4">
      <div className="max-w-md w-full glass-panel p-8 space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold gold-gradient">MEDAS HIMS</h1>
          <p className="mt-2 text-sm text-gray-400">Welcome back! Please enter your details.</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email-address" className="block text-sm font-medium text-gray-300">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                required
                className="mt-1 block w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all"
                placeholder="admin@medas.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" name="password" className="block text-sm font-medium text-gray-300">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="mt-1 block w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 rounded bg-transparent"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-[#D4AF37] hover:text-[#F1D37E]">
                Forgot password?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-black bg-gradient-to-r from-[#D4AF37] via-[#F1D37E] to-[#B8860B] hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D4AF37] transition-all"
            >
              Sign In
            </button>
          </div>
        </form>

        <div className="text-center">
          <p className="text-xs text-gray-500 uppercase tracking-widest pt-4">
            Security & Authentication by Laravel Sanctum
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
