import React from 'react';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export default function SenaeyaContact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 flex items-center justify-center p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-blue-400/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-5xl w-full">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-block rounded-full p-6 mb-6" style={{background: '#1771B7'}}>
            <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center">
              <MessageCircle className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4 tracking-tight">
            Contact Us
          </h1>
          <p className="text-xl text-blue-100 mb-2">
            Senaeya Application - تطبيق الصناعية
          </p>
          <p className="text-lg text-blue-200">
            We're here to help you with your car maintenance needs
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Email Card */}
          <a
            href="mailto:info@marafy.tv"
            className="group block bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110" style={{background: '#1771B7'}}>
                <Mail className="w-10 h-10 text-white" />
              </div>
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-white">
                  Email Us
                </h2>
                <p className="text-sm text-blue-200 uppercase tracking-wider">
                  Send us a message
                </p>
                <p className="text-xl font-semibold text-blue-100 group-hover:text-white transition-colors break-all">
                  info@marafy.tv
                </p>
              </div>
              <div className="flex items-center space-x-2 text-blue-300 group-hover:text-white transition-colors">
                <span className="text-sm">Click to send email</span>
                <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </a>

          {/* Phone Card */}
          <a
            href="tel:+966559307799"
            className="group block bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110" style={{background: '#1771B7'}}>
                <Phone className="w-10 h-10 text-white" />
              </div>
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-white">
                  Call Us
                </h2>
                <p className="text-sm text-blue-200 uppercase tracking-wider">
                  We're available 24/7
                </p>
                <p className="text-xl font-semibold text-blue-100 group-hover:text-white transition-colors" dir="ltr">
                  +966 55 930 7799
                </p>
              </div>
              <div className="flex items-center space-x-2 text-blue-300 group-hover:text-white transition-colors">
                <span className="text-sm">Click to call now</span>
                <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </a>
        </div>

        {/* Company Info Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4" style={{background: '#1771B7'}}>
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Marafy Commercial Est.
              </h3>
              <div className="space-y-2 text-blue-100">
                <p className="text-lg">
                  <span className="font-semibold">Commercial Registration:</span> CR-1010347328
                </p>
                <p className="text-lg">
                  <span className="font-semibold">Tax Number:</span> VAT-300787972600003
                </p>
                <p className="text-lg">
                  <span className="font-semibold">Location:</span> Riyadh, Saudi Arabia
                </p>
              </div>
            </div>
            <div className="pt-6 border-t border-white/20">
              <p className="text-blue-200 text-sm">
                Business Hours: Saturday - Thursday, 9:00 AM - 6:00 PM (AST)
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-blue-200 text-sm">
            © 2024 Senaeya - تطبيق الصناعية. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}