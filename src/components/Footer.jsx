"use client";

import Link from "next/link";
import React from "react";
import { FaUserMd, FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full border-t border-separator bg-slate-50 dark:bg-slate-900/30 text-foreground py-12 transition-colors">
      <div className="mx-auto max-w-7xl px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* কলাম ১: ব্র্যান্ডিং ও লোগো */}
        <div className="flex flex-col gap-3">
          <Link href="/">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                <FaUserMd size={22} />
              </div>
              <p className="font-bold text-xl tracking-tight text-teal-600">CuraConnect</p>
            </div>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed">
            আধুনিক ও ডিজিটাল স্বাস্থ্যসেবা প্ল্যাটফর্ম। অভিজ্ঞ ডাক্তারদের সাথে সহজে অ্যাপয়েন্টমেন্ট বুক করুন এবং আপনার মেডিকেল রেকর্ড রাখুন সুরক্ষিত।
          </p>
        </div>

        {/* কলাম ২: কুইক লিংক (Quick Links) */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-teal-600 text-base">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li><Link href="/" className="hover:text-teal-600 transition-colors">Home</Link></li>
            <li><Link href="/doctors" className="hover:text-teal-600 transition-colors">Find Doctors</Link></li>
            <li><Link href="/about" className="hover:text-teal-600 transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-teal-600 transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* কলাম ৩: কন্টাক্ট ইনফরমেশন */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-teal-600 text-base">Contact Info</h3>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li>📍 Kishoreganj, Dhaka Division, Bangladesh</li>
            <li>📞 +880 1234-567890</li>
            <li>✉️ support@curaconnect.com</li>
          </ul>
        </div>

        {/* কলাম ৪: জরুরি হটলাইন ও সোশ্যাল লিংক */}
        <div className="flex flex-col gap-4">
          <div>
            <h3 className="font-semibold text-red-500 text-base flex items-center gap-1.5 animate-pulse">
              🚨 Emergency Hotline
            </h3>
            <p className="text-2xl font-black text-red-500 mt-1">16263</p>
            <p className="text-xs text-muted-foreground mt-0.5">২৪ ঘণ্টা যেকোনো চিকিৎসা সহায়তায়</p>
          </div>
          
          {/* সোশ্যাল মিডিয়া লিংক */}
          <div className="flex items-center gap-4 text-muted-foreground">
            <a href="#" className="hover:text-teal-600 transition-colors" aria-label="Facebook"><FaFacebook size={20} /></a>
            <a href="#" className="hover:text-teal-600 transition-colors" aria-label="Instagram"><FaInstagram size={20} /></a>
            <a href="#" className="hover:text-teal-600 transition-colors" aria-label="Twitter"><FaTwitter size={20} /></a>
            <a href="#" className="hover:text-teal-600 transition-colors" aria-label="LinkedIn"><FaLinkedin size={20} /></a>
          </div>
        </div>

      </div>

      {/* কপিরাইট সেকশন */}
      <div className="mx-auto max-w-7xl px-4 mt-12 pt-6 border-t border-separator/50 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} CuraConnect. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-teal-600">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-teal-600">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;