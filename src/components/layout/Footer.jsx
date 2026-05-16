import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Phone, Mail, MapPin } from 'lucide-react';

const LOGO_URL = "https://familyguard360.blob.core.windows.net/documents/LP/670d14673546b4d4eccab5e4/21183933937988397-2025-07-17-38363059497007623-2025-01-17-Logo%20(2)%20(1).png";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <img src={LOGO_URL} alt="FamilyGuard360" className="h-12 w-auto brightness-200" />
            <p className="text-sm text-background/70 leading-relaxed">
              Guarding the dream. Securing the future. Complete 360° protection for your family.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="https://www.instagram.com/familyguard.360/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-secondary transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://www.facebook.com/people/FamilyGuard360/61577094428747/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-secondary transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://www.youtube.com/@FamilyGuard360" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-secondary transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Our Services</h4>
            <div className="space-y-3">
              <Link to="/lifeinsurance" className="block text-sm text-background/70 hover:text-secondary transition-colors">Life Insurance</Link>
              <Link to="/healthinsurance" className="block text-sm text-background/70 hover:text-secondary transition-colors">Health Insurance</Link>
              <Link to="/willandtrust" className="block text-sm text-background/70 hover:text-secondary transition-colors">Will & Trust</Link>
              <Link to="/finalexpenses" className="block text-sm text-background/70 hover:text-secondary transition-colors">Final Expenses</Link>
            </div>
          </div>

          {/* Carriers */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Our Carriers</h4>
            <div className="space-y-2 text-sm text-background/70">
              <p>AIG</p>
              <p>North American</p>
              <p>Nationwide</p>
              <p>Lincoln Financial</p>
              <p>Mutual of Omaha</p>
              <p>United Healthcare</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a href="mailto:info@familyguard360.com" className="flex items-center gap-3 text-sm text-background/70 hover:text-secondary transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                info@familyguard360.com
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-3 text-sm text-background/70 hover:text-secondary transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                Call Us Today
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center">
          <p className="text-sm text-background/50">
            © {new Date().getFullYear()} FamilyGuard360. All rights reserved. Guarding the dream. Securing the future.
          </p>
        </div>
      </div>
    </footer>
  );
}