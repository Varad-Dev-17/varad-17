import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, FileText, Send, Check, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact({ onOpenResume }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 800);
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 w-full overflow-hidden cloud-glow bg-base-200 border-b border-neutral/50 transition-colors duration-300"
    >
      <div className="w-full max-w-[1800px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-20 relative z-10">
        {/* Bold Uppercase Section Title */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-8 border-b border-neutral/60">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase text-white">
            CONTACT
          </h2>
          <span className="px-3.5 py-1 rounded-full bg-base-100 border border-neutral text-xs font-mono text-secondary">
            {personalInfo.location}
          </span>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Get in touch
              </h3>
              <p className="text-sm sm:text-base text-base-content/75 leading-relaxed">
                Open to Full Stack Developer roles, Java / Spring Boot and React opportunities, or technical collaborations. Reach out directly anytime.
              </p>
            </div>

            {/* Direct Details */}
            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${personalInfo.social.email}`}
                className="flex items-center gap-3.5 p-3.5 rounded-xl border border-neutral/60 bg-base-100/75 hover:border-secondary/60 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] font-mono uppercase text-base-content/55">Email</span>
                  <span className="text-sm font-medium text-white group-hover:text-secondary transition-colors truncate block">
                    {personalInfo.social.email}
                  </span>
                </div>
              </a>

              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3.5 p-3.5 rounded-xl border border-neutral/60 bg-base-100/75 hover:border-secondary/60 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase text-base-content/55">Phone</span>
                  <span className="text-sm font-medium text-white group-hover:text-secondary transition-colors">
                    {personalInfo.phone}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-xl border border-neutral/60 bg-base-100/75">
                <div className="w-9 h-9 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase text-base-content/55">Location</span>
                  <span className="text-sm font-medium text-white">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social & Resume Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral bg-base-100 text-xs font-medium text-base-content hover:border-secondary hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-secondary" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral bg-base-100 text-xs font-medium text-base-content hover:border-secondary hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-secondary" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral bg-base-100 text-xs font-medium text-base-content hover:border-secondary hover:text-white transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-secondary" />
                <span>Resume (PDF)</span>
              </button>
            </div>
          </div>

          {/* Right Column: Message Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-neutral/60 bg-base-100/85 backdrop-blur-md shadow-lg">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-11 h-11 mx-auto rounded-full bg-success/20 text-success flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-white">Message Sent</h4>
                <p className="text-sm text-base-content/75">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-4 py-2 rounded-full border border-neutral text-xs font-medium text-base-content hover:border-secondary transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-neutral/60 pb-3 flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-white uppercase tracking-wider">
                    Send a Message
                  </span>
                  <span className="text-xs font-mono text-secondary">
                    {personalInfo.social.email}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-base-content/85 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-base-200 border border-neutral text-sm text-base-content placeholder:text-base-content/40 focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-base-content/85 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-base-200 border border-neutral text-sm text-base-content placeholder:text-base-content/40 focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-base-content/85 mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-base-200 border border-neutral text-sm text-base-content placeholder:text-base-content/40 focus:outline-none focus:border-secondary transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-secondary text-secondary-content text-xs font-semibold hover:bg-primary hover:text-primary-content transition-colors shadow-sm disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
