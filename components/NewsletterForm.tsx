'use client';

import { useState } from 'react';
import { useTranslations } from '@/lib/i18n/hooks';
import { submitForm } from '@/lib/submit-form';

export default function NewsletterForm() {
  const { t, locale } = useTranslations();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const error = await submitForm('/api/newsletter', { email }, locale, t.home.newsletter.error);

    setIsSubmitting(false);
    setTimeout(() => setSubmitStatus('idle'), 5000);
    if (error) {
      setSubmitError(error);
      setSubmitStatus('error');
      return;
    }

    setSubmitStatus('success');
    setEmail('');
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
        <div className="flex-1">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder={t.home.newsletter.emailPlaceholder}
            className="w-full px-6 py-4 rounded-lg border-2 border-gray-300 focus:border-[#3d4f5f] focus:ring-2 focus:ring-[#3d4f5f]/20 outline-none transition-all text-gray-900 placeholder-gray-400"
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className={`px-8 py-4 bg-[#3d4f5f] text-white font-bold rounded-lg transition-all whitespace-nowrap ${
            isSubmitting
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-[#1a16a8] hover:shadow-lg transform hover:scale-105'
          }`}
        >
          {isSubmitting ? t.home.newsletter.submitting : t.home.newsletter.submit}
        </button>
      </div>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center">
          {t.home.newsletter.success}
        </div>
      )}
      {submitStatus === 'error' && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-center">
          {submitError}
        </div>
      )}
    </form>
  );
}

