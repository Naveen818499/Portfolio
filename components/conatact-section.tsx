'use client';

import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Send } from 'lucide-react';
import { useState } from 'react';
import emailjs from '@emailjs/browser';

export default function ContactSection() {
  const { elementRef, isVisible } = useScrollAnimation();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const copyEmail = () => {
    navigator.clipboard.writeText('naveenthanniru2107@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await emailjs.send(
        'service_twu8rrj',
        'template_uqg9jno',
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        'YZ3flMYcQEEGJOqxo'
      );
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
    }
  };

  return (
    <section id="contact" ref={elementRef} className="py-20 px-4 bg-card/20 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className={`mb-16 text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Let's Work Together
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <div className="w-20 h-1 bg-linear-to-r from-cyan-500 to-blue-500 rounded-full mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Contact Info */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h3 className="text-2xl font-bold text-foreground mb-8">Get in Touch</h3>
            <div className="space-y-6">
              <a
                href="mailto:naveenthanniru2107@gmail.com"
                onClick={(e) => {
                  e.preventDefault();
                  copyEmail();
                }}
                className="flex items-start p-4 bg-background/40 backdrop-blur border border-border rounded-xl hover:border-cyan-500/50 transition-all duration-300 cursor-pointer group"
              >
                <div className="p-3 bg-cyan-500/20 rounded-lg mr-4 group-hover:bg-cyan-500/30 transition-colors">
                  <Mail className="text-cyan-400" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <p className="text-slate-400 text-sm">naveenthanniru2107@gmail.com</p>
                  {copied && <p className="text-cyan-400 text-xs mt-1">Copied to clipboard!</p>}
                </div>
              </a>

              <div className="flex items-start p-4 bg-background/40 backdrop-blur border border-border rounded-xl hover:border-cyan-500/50 transition-all duration-300 group">
                <div className="p-3 bg-cyan-500/20 rounded-lg mr-4 group-hover:bg-cyan-500/30 transition-colors">
                  <Phone className="text-cyan-400" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Phone</p>
                  <p className="text-slate-400 text-sm">+91 9542866956</p>
                </div>
              </div>

              <div className="flex items-start p-4 bg-background/40 backdrop-blur border border-border rounded-xl hover:border-cyan-500/50 transition-all duration-300 group">
                <div className="p-3 bg-cyan-500/20 rounded-lg mr-4 group-hover:bg-cyan-500/30 transition-colors">
                  <MapPin className="text-cyan-400" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Location</p>
                  <p className="text-slate-400 text-sm">Hyderabad, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: isVisible ? '150ms' : '0ms' }}>
            <h3 className="text-2xl font-bold text-foreground mb-8">Connect</h3>
            <div className="space-y-4">
              <a
                href="https://linkedin.com/in/naveen-thanniru-0bbbb4201"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-background/40 backdrop-blur border border-border rounded-xl hover:border-cyan-500/50 hover:bg-background/60 transition-all duration-300 group"
              >
                <div className="flex items-center">
                  <Linkedin className="text-cyan-400 mr-4 group-hover:scale-110 transition-transform" size={24} />
                  <span className="font-semibold text-foreground">LinkedIn</span>
                </div>
                <ExternalLink className="text-slate-400 group-hover:text-cyan-400 transition-colors" size={20} />
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-background/40 backdrop-blur border border-border rounded-xl hover:border-cyan-500/50 hover:bg-background/60 transition-all duration-300 group"
              >
                <div className="flex items-center">
                  <Github className="text-cyan-400 mr-4 group-hover:scale-110 transition-transform" size={24} />
                  <span className="font-semibold text-foreground">GitHub</span>
                </div>
                <ExternalLink className="text-slate-400 group-hover:text-cyan-400 transition-colors" size={20} />
              </a>

              <a
                href="mailto:naveenthanniru2107@gmail.com"
                className="flex items-center justify-between p-4 bg-linear-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur border border-cyan-500/30 rounded-xl hover:border-cyan-500 hover:bg-cyan-500/30 transition-all duration-300 group"
              >
                <span className="font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors">Send Me an Email</span>
                <ExternalLink className="text-cyan-400 group-hover:translate-x-1 transition-transform" size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className={`mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: isVisible ? '200ms' : '0ms' }}>
          <h3 className="text-2xl font-bold text-foreground mb-8">Send a Message</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 bg-background/40 backdrop-blur border border-border rounded-xl text-foreground placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 bg-background/40 backdrop-blur border border-border rounded-xl text-foreground placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>
            <input
              type="text"
              placeholder="Subject"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full p-3 bg-background/40 backdrop-blur border border-border rounded-xl text-foreground placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
            <textarea
              placeholder="Your Message"
              required
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full p-3 bg-background/40 backdrop-blur border border-border rounded-xl text-foreground placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors resize-none"
            />
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3 bg-linear-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all duration-300"
            >
              <Send size={18} />
              Send Message
            </button>

          </form>
        </div>

        {/* Footer */}
        <div className={`text-center pt-12 border-t border-border transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: isVisible ? '300ms' : '0ms' }}>
          <p className="text-slate-400 mb-4">
            Designed & Built by <span className="text-cyan-400 font-semibold">Naveen</span>
          </p>
          <p className="text-slate-500 text-sm">
            © 2024 All rights reserved. Made with React & Next.js
          </p>
        </div>
      </div>
    </section>
  );
}
