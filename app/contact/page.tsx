'use client';

import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const contactInfo = [
  { icon: '✉️', label: 'Email', value: 'naveenthanniru2107@gmail.com', link: 'mailto:naveenthanniru2107@gmail.com' },
  { icon: '📱', label: 'Phone', value: '+91 9542866956', link: 'tel:+919542866956' },
  { icon: '📍', label: 'Location', value: 'Hyderabad, India', link: '#' },
];

const socialLinks = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/naveen-thanniru-0bbbb4201', icon: '💼' },
  { name: 'GitHub', url: 'https://github.com/naveenthanniru?tab=packages', icon: '⚙️' },
  { name: 'Portfolio', url: '/', icon: '🌐' },
];

const faqs = [
  { q: 'What is your response time?', a: 'I typically respond to inquiries within 24-48 hours during business days.' },
  { q: 'Do you accept remote projects?', a: 'Yes! I work with clients globally and am experienced in remote collaboration.' },
  { q: 'What are your hourly rates?', a: "Rates depend on project scope and complexity. Let's discuss your specific needs." },
  { q: 'Can you help with existing projects?', a: 'Absolutely! I can help with debugging, optimization, or adding new features.' },
];

function ContactSkeleton() {
  return (
    <main className="min-h-screen bg-background px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto animate-pulse pt-6">
        <div className="mb-12 space-y-3">
          <div className="h-12 bg-white/30 rounded-xl w-1/2" />
          <div className="h-5 bg-white/30 rounded w-2/3" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-10">
          <div className="space-y-4">
            <div className="h-6 bg-white/30 rounded w-1/3" />
            {[1, 2, 3].map(i => <div key={i} className="h-20 bg-white/30 rounded-xl" />)}
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3].map(i => <div key={i} className="h-14 bg-white/30 rounded-lg" />)}
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="h-96 bg-white/30 rounded-2xl" />
          </div>
        </div>
        <div className="space-y-4">
          <div className="h-8 bg-white/30 rounded w-1/3" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map(i => <div key={i} className="h-20 bg-white/30 rounded-lg" />)}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function Contact() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(t);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await emailjs.send(
        'service_twu8rrj',
        'template_uqg9jno',
        { name: formData.name, email: formData.email, subject: formData.subject, message: formData.message },
        'YZ3flMYcQEEGJOqxo'
      );
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      console.error('EmailJS error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {!visible ? (
        <ContactSkeleton />
      ) : (
        <div className="animate-fade-in">
          <main className="min-h-screen bg-background">
            <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="mb-6 lg:mb-10">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 pt-6">
                    Let's <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Connect</span>
                  </h1>
                  <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
                    Have a project in mind? Want to discuss collaboration opportunities? Feel free to reach out!
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-12">
                  <div className="lg:col-span-1 space-y-4 sm:space-y-6">
                    <h2 className="text-xl sm:text-2xl font-bold">Get in Touch</h2>
                    {contactInfo.map((info, index) => (
                      <a key={index} href={info.link} className="flex items-start gap-4 bg-card border border-border rounded-xl p-4 sm:p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                        <span className="text-2xl sm:text-3xl shrink-0">{info.icon}</span>
                        <div>
                          <h3 className="font-semibold text-foreground text-sm sm:text-base">{info.label}</h3>
                          <p className="text-muted-foreground hover:text-primary transition-colors text-sm sm:text-base break-all">{info.value}</p>
                        </div>
                      </a>
                    ))}
                    <div>
                      <h3 className="font-semibold text-foreground mb-3 mt-4">Follow Me</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {socialLinks.map((social, index) => (
                          <a key={index} href={social.url} target="_blank" rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 bg-card border border-border rounded-lg p-3 sm:p-4 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group">
                            <span className="text-lg sm:text-xl group-hover:scale-125 transition-transform">{social.icon}</span>
                            <span className="text-xs sm:text-sm font-medium">{social.name}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-2">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl opacity-20 blur-3xl" />
                      <div className="relative bg-card border border-border rounded-2xl p-5 sm:p-8">
                        {submitted ? (
                          <div className="text-center py-10 sm:py-12">
                            <div className="text-4xl sm:text-5xl mb-4">✅</div>
                            <h3 className="text-xl sm:text-2xl font-bold mb-2 text-foreground">Message Sent!</h3>
                            <p className="text-muted-foreground mb-6 text-sm sm:text-base">Thank you for reaching out. I'll get back to you soon.</p>
                            <button onClick={() => setSubmitted(false)} className="px-6 py-2 bg-primary text-background rounded-lg font-semibold hover:bg-secondary transition-colors text-sm sm:text-base">
                              Send Another Message
                            </button>
                          </div>
                        ) : (
                          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {[{ label: 'Name', name: 'name', type: 'text', placeholder: 'Your name' },
                                { label: 'Email', name: 'email', type: 'email', placeholder: 'your@email.com' }].map((field) => (
                                <div key={field.name}>
                                  <label className="block text-sm font-semibold text-foreground mb-2">{field.label}</label>
                                  <input type={field.type} name={field.name} value={formData[field.name as keyof FormData]}
                                    onChange={handleChange} required placeholder={field.placeholder}
                                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base" />
                                </div>
                              ))}
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-foreground mb-2">Subject</label>
                              <input type="text" name="subject" value={formData.subject} onChange={handleChange} required placeholder="What is this about?"
                                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base" />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
                              <textarea name="message" value={formData.message} onChange={handleChange} required rows={5}
                                placeholder="Your message here..."
                                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none text-sm sm:text-base" />
                            </div>
                            <button type="submit" disabled={loading}
                              className="w-full px-6 py-3 bg-gradient-to-r from-primary to-secondary text-background rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 text-sm sm:text-base">
                              {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                  <svg className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="10" strokeWidth="2" fill="none" opacity="0.3" />
                                    <path d="M12 2a10 10 0 010 20" strokeWidth="2" fill="none" />
                                  </svg>
                                  Sending...
                                </span>
                              ) : 'Send Message'}
                            </button>
                          </form>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-foreground">Frequently Asked Questions</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {faqs.map((faq, index) => (
                      <details key={index} className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 transition-colors cursor-pointer group">
                        <summary className="font-semibold text-foreground group-open:text-primary transition-colors flex justify-between items-center text-sm sm:text-base">
                          {faq.q}
                          <span className="text-primary ml-2 shrink-0">+</span>
                        </summary>
                        <p className="text-muted-foreground mt-3 text-sm sm:text-base">{faq.a}</p>
                      </details>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      )}
    </div>
  );
}
