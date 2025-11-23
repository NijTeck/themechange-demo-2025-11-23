'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, Zap, Globe, Clock, Users, ExternalLink } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth0 } from '@auth0/auth0-react';

export default function LandingPage() {
  const router = useRouter();
  const { loginWithRedirect, isAuthenticated } = useAuth0();
  const [isLoaded, setIsLoaded] = useState(false);
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    // If already authenticated, redirect to executive dashboard immediately
    if (isAuthenticated) {
      router.replace('/executive');
    }
  }, [isAuthenticated, router]);

  // Don't render landing page if user is authenticated
  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-synthwave-purple-dark flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-synthwave-cyan shadow-glow-secondary"></div>
      </div>
    );
  }

  const handleAuth0Login = () => {
    loginWithRedirect({
      appState: { returnTo: '/executive' }
    });
  };

  const stats = [
    { icon: Clock, value: '24/7', label: 'Autonomous', color: 'from-synthwave-cyan to-blue-400' },
    { icon: Zap, value: '15-30%', label: 'Cost Reduction', color: 'from-synthwave-pink to-purple-400' },
    { icon: Users, value: '15+', label: 'Hours Back Weekly', color: 'from-synthwave-yellow to-orange-400' },
    { icon: Globe, value: 'Multi', label: 'Cloud Platform', color: 'from-green-400 to-emerald-400' }
  ];

  return (
    <div className="min-h-screen bg-synthwave-purple-dark relative overflow-hidden">
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(180, 124, 237, 0.2) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(180, 124, 237, 0.2) 1px, transparent 1px)`,
            backgroundSize: '100px 100px'
          }}
        />
      </div>

      {/* Gradient Orbs - Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-synthwave-cyan/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-synthwave-pink/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute -bottom-40 left-1/3 w-80 h-80 bg-synthwave-yellow/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      {/* Main Content Container - Using Grid for 2/3 and 1/3 split */}
      <div className="relative z-10 min-h-screen grid lg:grid-cols-3">

        {/* Left Side - Hero Content (2/3) */}
        <div className={`lg:col-span-2 px-8 lg:px-16 xl:px-24 py-12 flex flex-col justify-center space-y-12 transition-all duration-1000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>

          {/* Brand & Tagline */}
          <div className="space-y-8">
            {/* Minimal Brand Mark */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-synthwave-cyan to-synthwave-pink rounded-lg opacity-20 blur-xl" />
                <img
                  src="/logo/PNG/appicon_64.png"
                  alt="PolicyCortex Logo"
                  className="relative w-full h-full rounded-lg"
                />
              </div>
              <span className="text-white/60 text-4xl font-mono tracking-widest font-bold">POLICYCORTEX</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl xl:text-7xl font-light text-white leading-tight">
                Your Autonomous
                <span className="block font-thin text-transparent bg-clip-text bg-gradient-to-r from-synthwave-cyan via-synthwave-pink to-synthwave-yellow">
                  Cloud Engineer
                </span>
              </h1>

              <p className="text-lg lg:text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
                While your engineers focus on building innovation, PolicyCortex manages, optimizes, and secures your cloud infrastructure 24/7.
              </p>
            </div>
          </div>

          {/* Stats Grid - Minimalist Cards */}
          <div className="grid grid-cols-2 gap-4 max-w-xl">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`group relative cursor-pointer transition-all duration-500 ${
                  hoveredStat === index ? 'scale-105' : ''
                }`}
                onMouseEnter={() => setHoveredStat(index)}
                onMouseLeave={() => setHoveredStat(null)}
              >
                {/* Card Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl backdrop-blur-sm" />

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                {/* Card Content */}
                <div className="relative p-6 space-y-3">
                  <stat.icon className={`w-6 h-6 text-white/40 group-hover:text-white/60 transition-colors duration-500`} />
                  <div>
                    <div className="text-2xl font-light text-white">{stat.value}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Learn More Link */}
          <div>
            <a
              href="https://policycortex.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-gray-400 hover:text-white transition-colors duration-300"
            >
              Learn More About PolicyCortex
              <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </a>
          </div>

          {/* Bottom Status Bar */}
          <div className="pt-8 border-t border-white/5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs text-gray-500 font-mono">SYSTEM.READY</span>
              <span className="text-xs text-gray-600 ml-4">Enterprise-grade autonomous cloud management</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-600">
              <span className="text-gray-500">Protected by enterprise security</span>
              <span className="text-gray-700">SOC 2</span>
              <span className="text-gray-700">•</span>
              <span className="text-gray-700">ISO 27001</span>
              <span className="text-gray-700">•</span>
              <span className="text-gray-700">HIPAA</span>
            </div>
          </div>
        </div>

        {/* Right Side - White Login Section (1/3) */}
        <div className={`lg:col-span-1 bg-white flex flex-col justify-center transition-all duration-1000 delay-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="px-12 py-16">
            {/* Login Section */}
            <div className="space-y-8">
              {/* Header */}
              <div className="space-y-4">
                <h2 className="text-2xl font-light text-gray-900">Welcome</h2>
                <p className="text-sm text-gray-600">Access your cloud control panel</p>
                <div className="w-12 h-0.5 bg-gradient-to-r from-synthwave-cyan to-synthwave-pink" />
              </div>

              {/* Login Button */}
              <button
                onClick={handleAuth0Login}
                className="group relative w-full"
              >
                <div className="relative bg-gradient-to-r from-synthwave-cyan to-synthwave-pink rounded-lg px-6 py-4 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-white font-medium">Sign in with Auth0</span>
                    <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white px-3 text-gray-500">Secure Authentication</span>
                </div>
              </div>

              {/* Demo Note */}
              <div className="text-center">
                <p className="text-xs text-gray-500">Demo environment with sample data</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Particles - Very Subtle */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/10 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${20 + i * 10}%`,
              animation: `float ${20 + i * 5}s ease-in-out infinite`,
              animationDelay: `${i * 2}s`
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0.1;
          }
          25% {
            transform: translateY(-30px) translateX(20px) scale(1.1);
            opacity: 0.15;
          }
          50% {
            transform: translateY(20px) translateX(-20px) scale(0.9);
            opacity: 0.1;
          }
          75% {
            transform: translateY(-20px) translateX(10px) scale(1.05);
            opacity: 0.12;
          }
        }
      `}</style>
    </div>
  );
}