import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, User, Mail, AlertCircle } from 'lucide-react';
import { leadService } from '../../services/leadService';
import { Toast } from '../common/Toast';
import { BudgetRange } from '../../types';

const leadSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'Name must be at least 2 characters' })
    .max(100, { message: 'Name cannot exceed 100 characters' }),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  budget: z.enum(
    ['₹50,000–₹2,00,000', '₹2,00,000–₹5,00,000', '₹5,00,000–₹10,00,000', '₹10,00,000+'],
    {
      errorMap: () => ({ message: 'Please select a budget range' }),
    }
  ),
  message: z
    .string()
    .min(10, { message: 'Message must be at least 10 characters long' })
    .max(2000, { message: 'Message cannot exceed 2000 characters' }),
});

type LeadFormInputs = z.infer<typeof leadSchema>;

export const LeadFormSection: React.FC = () => {
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormInputs>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: '',
      email: '',
      budget: '₹2,00,000–₹5,00,000',
      message: '',
    },
  });

  const onSubmit = async (data: LeadFormInputs) => {
    setSubmitting(true);
    try {
      const response = await leadService.submitLead({
        name: data.name,
        email: data.email,
        budget: data.budget as BudgetRange,
        message: data.message,
      });

      if (response.success) {
        setToast({
          message: 'Thank you! Your enquiry has been submitted successfully.',
          type: 'success',
        });
        reset();
      }
    } catch (err: any) {
      setToast({
        message: err.response?.data?.message || 'Failed to submit enquiry. Please try again.',
        type: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const budgetOptions: BudgetRange[] = [
    '₹50,000–₹2,00,000',
    '₹2,00,000–₹5,00,000',
    '₹5,00,000–₹10,00,000',
    '₹10,00,000+',
  ];

  return (
    <section id="lead-form" className="py-20 relative">
      {/* Toast alert */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Card Container */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-200/80 dark:border-slate-800 relative overflow-hidden">
          
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              Start a Conversation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Tell Us About Your Project
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Fill out the details below and our team will get back to you within 24 hours.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {/* Row 1: Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Name */}
              <div>
                <label htmlFor="lead-name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    id="lead-name"
                    type="text"
                    placeholder="e.g. Sarah Jenkins"
                    {...register('name')}
                    className={`w-full pl-11 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border ${
                      errors.name ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-300 dark:border-slate-700 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
                    } text-slate-900 dark:text-white text-sm outline-none transition-all`}
                  />
                </div>
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="lead-email" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Work Email <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    id="lead-email"
                    type="email"
                    placeholder="sarah@company.com"
                    {...register('email')}
                    className={`w-full pl-11 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border ${
                      errors.email ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-300 dark:border-slate-700 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
                    } text-slate-900 dark:text-white text-sm outline-none transition-all`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.email.message}
                  </p>
                )}
              </div>

            </div>

            {/* Budget Range */}
            <div>
              <label htmlFor="lead-budget" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Estimated Budget Range (INR ₹) <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {budgetOptions.map((option) => (
                  <label
                    key={option}
                    className="relative flex items-center justify-center p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer hover:border-brand-500 has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50 dark:has-[:checked]:bg-brand-950/60 has-[:checked]:text-brand-700 dark:has-[:checked]:text-brand-300 transition-all text-center"
                  >
                    <input
                      type="radio"
                      value={option}
                      {...register('budget')}
                      className="sr-only"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              {errors.budget && (
                <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.budget.message}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="lead-message" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Project Details / Message <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <textarea
                  id="lead-message"
                  rows={4}
                  placeholder="Describe your goals, requirements, or timeline..."
                  {...register('message')}
                  className={`w-full p-4 rounded-xl bg-white dark:bg-slate-900 border ${
                    errors.message ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-300 dark:border-slate-700 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
                  } text-slate-900 dark:text-white text-sm outline-none transition-all resize-none`}
                />
              </div>
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-500 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              id="submit-lead-btn"
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-8 rounded-2xl bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 hover:from-brand-700 hover:to-brand-600 text-white font-bold text-base shadow-xl shadow-brand-500/25 hover:shadow-2xl disabled:opacity-60 transition-all duration-300"
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting Enquiry...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Submit Enquiry Now</span>
                </>
              )}
            </button>

          </form>

        </div>
      </div>
    </section>
  );
};
