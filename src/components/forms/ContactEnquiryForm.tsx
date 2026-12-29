'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FlaskConical, Send, Trash2 } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { BusinessDivision, ContactEnquiry, ContactEnquiryPayload } from '@/types';
import { dataProvider } from '@/services/data-provider';
import {
  clearStoredDemoEnquiries,
  getStoredDemoContactEnquiries,
} from '@/services/mock/mock-provider';
import { validateContactEnquiry } from '@/lib/validation';
import { FormInput, SelectInput, TextareaField } from '@/components/ui/FormFields';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/ToastProvider';
import { getWhatsAppUrl } from '@/data/site-config';

interface ContactEnquiryFormProps {
  defaultDivision?: BusinessDivision;
  defaultSubject?: string;
}

export function ContactEnquiryForm({
  defaultDivision = 'engineering',
  defaultSubject = '',
}: ContactEnquiryFormProps) {
  const { showToast } = useToast();
  const [form, setForm] = useState<ContactEnquiryPayload>({
    fullName: '',
    email: '',
    phone: '',
    businessDivision: defaultDivision,
    subject: defaultSubject,
    message: '',
    privacyConsent: false,
    honeypot: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [demoSubmittedBanner, setDemoSubmittedBanner] = useState<string | null>(null);
  const [localHistory, setLocalHistory] = useState<ContactEnquiry[]>([]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setLocalHistory(getStoredDemoContactEnquiries());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDemoSubmittedBanner(null);

    const validationErrors = validateContactEnquiry(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast({
        variant: 'warning',
        title: 'Validation Check',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setErrors({});
    setSubmitting(true);

    const response = await dataProvider.submitContactEnquiry(form);
    setSubmitting(false);

    if (response.ok) {
      setDemoSubmittedBanner(
        'DEMO MODE: This is a test submission. Your enquiry has not been sent to MCS Group.'
      );
      showToast({
        variant: 'info',
        title: 'Demo Test Submission Recorded Locally',
        message: 'This preview did not send an email or save to a real database.',
      });
      setLocalHistory(getStoredDemoContactEnquiries());
      setForm({
        fullName: '',
        email: '',
        phone: '',
        businessDivision: defaultDivision,
        subject: '',
        message: '',
        privacyConsent: false,
        honeypot: '',
      });
    }
  }

  const divisionWhatsApp = getWhatsAppUrl(
    `Hello ${
      form.businessDivision === 'travels'
        ? 'MCS Ceylon Travels'
        : form.businessDivision === 'vitanature'
          ? 'MCS VitaNature'
          : form.businessDivision === 'engineering'
            ? 'MCS Engineering'
            : 'MCS Group'
    }, ${form.subject ? `regarding "${form.subject}": ` : ''}${form.message || 'I would like to make an enquiry.'}`
  );

  return (
    <div className="space-y-4">
      <form
        id="enquiry-form"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex rounded-full bg-[#274A9B]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#274A9B]">
            General &amp; Engineering Enquiry
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
            <FlaskConical className="h-3 w-3" aria-hidden="true" />
            DEMO FORM
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl font-bold text-[#142747]">
            Send Us a Message
          </h3>
          <p className="mt-1 text-sm text-[#667085]">
            Preview test form — submissions stay strictly local in your browser and are never sent to MCS Group.
          </p>
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-company-website">Website</label>
          <input
            id="contact-company-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.honeypot}
            onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormInput
            id="contact-fullName"
            label="Full Name"
            placeholder="Your full name"
            required
            value={form.fullName}
            error={errors.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          />
          <FormInput
            id="contact-email"
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            required
            value={form.email}
            error={errors.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormInput
            id="contact-phone"
            label="Phone / WhatsApp Number"
            type="tel"
            placeholder="076 275 4503"
            required
            value={form.phone}
            error={errors.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <SelectInput
            id="contact-division"
            label="Business Division"
            required
            value={form.businessDivision}
            error={errors.businessDivision}
            onChange={(e) =>
              setForm({
                ...form,
                businessDivision: e.target.value as BusinessDivision,
              })
            }
            options={[
              { value: 'engineering', label: 'MCS Engineering (MEP, Civil, Solar)' },
              { value: 'travels', label: 'MCS Ceylon Travels (Tourism & Senior Tours)' },
              { value: 'vitanature', label: 'MCS VitaNature (Natural Foods & Wellness — Proposed)' },
              { value: 'group', label: 'General MCS Group Enquiry' },
            ]}
          />
        </div>

        <FormInput
          id="contact-subject"
          label="Subject"
          placeholder="e.g., Commercial Solar Quotation / Building Design"
          required
          value={form.subject}
          error={errors.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
        />

        <TextareaField
          id="contact-message"
          label="Message"
          rows={4}
          placeholder="Enter test enquiry details..."
          required
          value={form.message}
          error={errors.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />

        <div className="space-y-1">
          <label className="flex items-start gap-3 text-sm text-[#19263A] cursor-pointer">
            <input
              type="checkbox"
              checked={form.privacyConsent}
              onChange={(e) => setForm({ ...form, privacyConsent: e.target.checked })}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-[#274A9B] focus:ring-[#274A9B]"
            />
            <span>
              I agree to the{' '}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#274A9B] underline hover:text-[#142747]"
              >
                Privacy Policy
              </Link>{' '}
              (Preview UI consent check).
            </span>
          </label>
          {errors.privacyConsent && (
            <p className="text-xs font-medium text-red-600" role="alert">
              {errors.privacyConsent}
            </p>
          )}
        </div>

        {demoSubmittedBanner && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
          >
            <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <p className="font-bold">{demoSubmittedBanner}</p>
              <p className="mt-1 text-xs">
                Stored temporarily in browser localStorage for UI testing only.
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={submitting}
            iconLeft={<Send className="h-4 w-4" aria-hidden="true" />}
          >
            {submitting ? 'Simulating Submit...' : 'Submit Test Enquiry'}
          </Button>

          <Button
            href={divisionWhatsApp}
            external
            variant="whatsapp"
            size="lg"
            iconLeft={<WhatsAppIcon className="h-4 w-4" />}
          >
            WhatsApp Link Test
          </Button>
        </div>
      </form>

      {localHistory.length > 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-950">
              Temporary Local Demo Submissions ({localHistory.length}) — Not sent to MCS Group
            </span>
            <button
              type="button"
              onClick={() => {
                clearStoredDemoEnquiries();
                setLocalHistory([]);
              }}
              className="inline-flex items-center gap-1 font-semibold text-red-700 hover:underline cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear Demo Data
            </button>
          </div>
          <ul className="space-y-1.5">
            {localHistory.slice(0, 3).map((item) => (
              <li key={item.id} className="rounded-lg bg-white p-2.5 border border-amber-200">
                <span className="font-semibold text-[#142747]">{item.subject}</span> ·{' '}
                <span className="text-[#667085]">{item.fullName}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
