'use client';

import { useState, FormEvent } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-light-text mb-2">
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full bg-dark-bg border border-gray-700 rounded-lg px-4 py-3 text-white-text focus:outline-none focus:border-cyan-primary transition"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-light-text mb-2">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full bg-dark-bg border border-gray-700 rounded-lg px-4 py-3 text-white-text focus:outline-none focus:border-cyan-primary transition"
        />
      </div>

      <div>
        <label htmlFor="subject" className="block text-light-text mb-2">
          Subject *
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          required
          value={formData.subject}
          onChange={handleChange}
          className="w-full bg-dark-bg border border-gray-700 rounded-lg px-4 py-3 text-white-text focus:outline-none focus:border-cyan-primary transition"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-light-text mb-2">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={formData.message}
          onChange={handleChange}
          className="w-full bg-dark-bg border border-gray-700 rounded-lg px-4 py-3 text-white-text focus:outline-none focus:border-cyan-primary transition resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-cyan-primary text-dark-bg px-6 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>

      {status === 'success' && (
        <div className="bg-green-success/20 border border-green-success text-green-success px-4 py-3 rounded-lg">
          Message sent successfully! We&apos;ll get back to you soon.
        </div>
      )}

      {status === 'error' && (
        <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg">
          Error sending message. Please try again or contact us directly via email.
        </div>
      )}
    </form>
  );
}

