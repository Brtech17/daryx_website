'use client';

import { useState, FormEvent } from 'react';
import ContactForm from '@/components/ContactForm';

export default function Contact() {
  return (
    <div className="min-h-screen bg-dark-bg py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white-text mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-light-text max-w-3xl mx-auto">
            Get in touch with our team. We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-dark-card rounded-lg p-8 border border-gray-800">
            <h2 className="text-2xl font-bold text-white-text mb-6">Send us a message</h2>
            <ContactForm />
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-dark-card rounded-lg p-8 border border-gray-800">
              <h2 className="text-2xl font-bold text-white-text mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-cyan-primary mb-2">CEO & Founder</h3>
                  <p className="text-light-text">Fnu AbdulSattar (aka Darian Phoenix)</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-cyan-primary mb-2">Email</h3>
                  <a 
                    href="mailto:Darian@daryxtech.com" 
                    className="text-light-text hover:text-cyan-primary transition"
                  >
                    Darian@daryxtech.com
                  </a>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-cyan-primary mb-2">Phone</h3>
                  <a 
                    href="tel:+19095122571" 
                    className="text-light-text hover:text-cyan-primary transition"
                  >
                    +1 909-512-2571
                  </a>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-cyan-primary mb-2">Website</h3>
                  <a 
                    href="https://www.daryxtech.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-light-text hover:text-cyan-primary transition"
                  >
                    www.daryxtech.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-dark-card rounded-lg p-8 border border-gray-800">
              <h2 className="text-2xl font-bold text-white-text mb-6">Locations</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-purple-secondary mb-2">United States</h3>
                  <p className="text-light-text">California, USA</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-purple-secondary mb-2">United Arab Emirates</h3>
                  <p className="text-light-text">Dubai, UAE</p>
                </div>
                <div className="pt-4 border-t border-gray-700">
                  <p className="text-light-text text-sm">
                    <strong className="text-white-text">Legal Entity:</strong> DARYX Tech Inc.
                  </p>
                  <p className="text-light-text text-sm">
                    <strong className="text-white-text">Type:</strong> Delaware C-Corporation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

