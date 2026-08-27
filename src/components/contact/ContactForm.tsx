'use client';

import React, { useState } from 'react';
import { Mail, MapPin, Clock, CheckCircle2, AlertCircle, Send, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ContactFormData } from '@/types';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    workEmail: '',
    company: '',
    subject: 'General Sales Inquiry',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.workEmail.trim()) {
      newErrors.workEmail = 'Work email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.workEmail)) {
      newErrors.workEmail = 'Please enter a valid work email address';
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details in your message';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message should be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulated API dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      workEmail: '',
      company: '',
      subject: 'General Sales Inquiry',
      message: '',
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div className="space-y-16 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="primary" size="md">
          GET IN TOUCH
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          We are here to help your <span className="text-blue-500">business grow</span>.
        </h1>
        <p className="text-lg text-slate-300">
          Have questions about pricing tiers, integrations, or custom enterprise requirements? Send us a message and our team will respond within 2 hours.
        </p>
      </div>

      {/* 4 / 8 Balanced Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Information Pane (lg:col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          <Card glass className="space-y-6">
            <h2 className="text-xl font-bold text-white">Contact Finova</h2>

            <div className="space-y-5 text-sm text-slate-300">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">Direct Inquiries</div>
                  <p className="text-slate-400 text-xs mt-0.5">sales@finova-demo.app</p>
                  <p className="text-slate-400 text-xs">support@finova-demo.app</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">Support SLA</div>
                  <p className="text-slate-400 text-xs mt-0.5">Monday – Friday: 24/5 Live Chat</p>
                  <p className="text-slate-400 text-xs">Average response time: &lt; 15 mins</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">Global Headquarters</div>
                  <p className="text-slate-400 text-xs mt-0.5">Finova Technologies Inc.</p>
                  <p className="text-slate-400 text-xs">100 Financial Plaza, Suite 1400</p>
                  <p className="text-slate-400 text-xs">San Francisco, CA 94111</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 space-y-2">
              <Badge variant="emerald" size="sm">
                SOC2 TYPE II CERTIFIED
              </Badge>
              <p className="text-xs text-slate-400 leading-relaxed">
                All communications and customer data are handled under strict enterprise security protocols.
              </p>
            </div>
          </Card>
        </div>

        {/* Contact Form Pane (lg:col-span-8) */}
        <div className="lg:col-span-8">
          <Card glass className="p-6 sm:p-8">
            {isSubmitted ? (
              <div className="py-12 text-center space-y-6 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">Thank you for reaching out!</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto">
                    We received your message. A Finova solutions specialist will review your inquiry and reply to{' '}
                    <strong className="text-blue-400">{formData.workEmail}</strong> shortly.
                  </p>
                </div>
                <Button variant="outline" onClick={handleReset}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold text-white">Send a Message</h2>
                  <p className="text-xs text-slate-400">Fill out the fields below and our team will get right back to you.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="fullName" className="text-sm font-medium text-slate-200 block">
                      Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Sarah Lin"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-lg bg-slate-950 border text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.fullName
                          ? 'border-rose-500/80 focus:border-rose-500'
                          : 'border-slate-800 focus:border-blue-500'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Work Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="workEmail" className="text-sm font-medium text-slate-200 block">
                      Work Email <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="workEmail"
                      type="email"
                      placeholder="sarah@company.com"
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-lg bg-slate-950 border text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.workEmail
                          ? 'border-rose-500/80 focus:border-rose-500'
                          : 'border-slate-800 focus:border-blue-500'
                      }`}
                    />
                    {errors.workEmail && (
                      <p className="text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.workEmail}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Company */}
                  <div className="space-y-1.5">
                    <label htmlFor="company" className="text-sm font-medium text-slate-200 block">
                      Company Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="company"
                      type="text"
                      placeholder="Northstar Digital"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-lg bg-slate-950 border text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.company
                          ? 'border-rose-500/80 focus:border-rose-500'
                          : 'border-slate-800 focus:border-blue-500'
                      }`}
                    />
                    {errors.company && (
                      <p className="text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.company}
                      </p>
                    )}
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-sm font-medium text-slate-200 block">
                      Subject
                    </label>
                    <div className="relative">
                      <select
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full appearance-none pl-4 pr-10 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
                      >
                        <option value="General Sales Inquiry" className="bg-slate-900 text-white">General Sales Inquiry</option>
                        <option value="Request Product Demo" className="bg-slate-900 text-white">Request Product Demo</option>
                        <option value="Enterprise Scale Plan" className="bg-slate-900 text-white">Enterprise Scale Plan</option>
                        <option value="Technical & API Support" className="bg-slate-900 text-white">Technical &amp; API Support</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-sm font-medium text-slate-200 block">
                    Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your team size, accounting workflow, and any custom requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-lg bg-slate-950 border text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-colors ${
                      errors.message
                        ? 'border-rose-500/80 focus:border-rose-500'
                        : 'border-slate-800 focus:border-blue-500'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  isLoading={isSubmitting}
                  className="w-full justify-center"
                  rightIcon={<Send className="w-4 h-4" />}
                >
                  Submit Inquiry
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
