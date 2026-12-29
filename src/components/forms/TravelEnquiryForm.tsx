'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Compass, FlaskConical, Send, Trash2 } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { TravelEnquiry, TravelEnquiryPayload } from '@/types';
import { dataProvider } from '@/services/data-provider';
import {
  clearStoredDemoEnquiries,
  getStoredDemoTravelEnquiries,
} from '@/services/mock/mock-provider';
import { validateTravelEnquiry } from '@/lib/validation';
import { FormInput, SelectInput, TextareaField } from '@/components/ui/FormFields';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/ToastProvider';
import { DESTINATIONS, TRAVEL_SERVICES } from '@/data/travels';
import { getWhatsAppUrl } from '@/data/site-config';

interface TravelEnquiryFormProps {
  defaultCategory?: string;
  defaultDestination?: string;
}

export function TravelEnquiryForm({
  defaultCategory = 'Senior Citizen Tourism',
  defaultDestination = '',
}: TravelEnquiryFormProps) {
  const { showToast } = useToast();
  const [form, setForm] = useState<TravelEnquiryPayload>({
    fullName: '',
    email: '',
    phone: '',
    travelCategory: defaultCategory,
    preferredDestination: defaultDestination,
    preferredTravelDate: '',
    numberOfTravellers: 2,
    specialRequests: '',
    message: '',
    privacyConsent: false,
    honeypot: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [demoSubmittedBanner, setDemoSubmittedBanner] = useState<string | null>(null);
  const [localHistory, setLocalHistory] = useState<TravelEnquiry[]>([]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setLocalHistory(getStoredDemoTravelEnquiries());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDemoSubmittedBanner(null);

    const validationErrors = validateTravelEnquiry(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast({
        variant: 'warning',
        title: 'Validation Check',
        message: 'Please complete all required travel enquiry fields.',
      });
      return;
    }

    setErrors({});
    setSubmitting(true);

    const response = await dataProvider.submitTravelEnquiry(form);
    setSubmitting(false);

    if (response.ok) {
      setDemoSubmittedBanner(
        'DEMO MODE: This is a test submission. Your enquiry has not been sent to MCS Group.'
      );
      showToast({
        variant: 'info',
        title: 'Demo Travel Enquiry Recorded Locally',
        message: 'This preview does not process real bookings or send emails.',
      });
      setLocalHistory(getStoredDemoTravelEnquiries());
    }
  }

  const travelWhatsAppUrl = getWhatsAppUrl(
    `Hello MCS Ceylon Travels, I would like to enquire about ${form.travelCategory}${
      form.preferredDestination ? ` for ${form.preferredDestination}` : ''
    }${form.preferredTravelDate ? ` around ${form.preferredTravelDate}` : ''} (${
      form.numberOfTravellers
    } travellers).`
  );

  return (
    <div className="space-y-4">
      <form
        id="travel-enquiry-form"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-2xl border border-[#E6D5B8] bg-white p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>MCS Ceylon Travels Enquiry</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
            <FlaskConical className="h-3 w-3" aria-hidden="true" />
            DEMO FORM
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl font-bold text-[#0F4C81]">
            Plan Your Sri Lankan Journey
          </h3>
          <p className="mt-1 text-sm text-[#667085]">
            Preview test form — no payment is collected and no real travel request is transmitted.
          </p>
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="travel-website">Website</label>
          <input
            id="travel-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.honeypot}
            onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormInput
            id="travel-fullName"
            label="Full Name"
            placeholder="Your full name"
            required
            value={form.fullName}
            error={errors.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          />
          <FormInput
            id="travel-email"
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
            id="travel-phone"
            label="Contact Number / WhatsApp"
            type="tel"
            placeholder="076 275 4503"
            required
            value={form.phone}
            error={errors.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <SelectInput
            id="travel-category"
            label="Travel Category"
            required
            value={form.travelCategory}
            error={errors.travelCategory}
            onChange={(e) => setForm({ ...form, travelCategory: e.target.value })}
            options={TRAVEL_SERVICES.map((svc) => ({
              value: svc.title,
              label: svc.title,
            }))}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div className="sm:col-span-1">
            <FormInput
              id="travel-destination"
              label="Preferred Destination"
              list="sri-lanka-destinations"
              placeholder="e.g., Kandy, Ella, Sigiriya"
              required
              value={form.preferredDestination}
              error={errors.preferredDestination}
              onChange={(e) =>
                setForm({ ...form, preferredDestination: e.target.value })
              }
            />
            <datalist id="sri-lanka-destinations">
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.name} />
              ))}
            </datalist>
          </div>

          <FormInput
            id="travel-date"
            label="Preferred Travel Date"
            type="date"
            required
            value={form.preferredTravelDate}
            error={errors.preferredTravelDate}
            onChange={(e) =>
              setForm({ ...form, preferredTravelDate: e.target.value })
            }
          />

          <FormInput
            id="travel-count"
            label="Number of Travellers"
            type="number"
            min={1}
            max={100}
            required
            value={form.numberOfTravellers}
            error={errors.numberOfTravellers}
            onChange={(e) =>
              setForm({
                ...form,
                numberOfTravellers: Math.max(1, Number(e.target.value) || 1),
              })
            }
          />
        </div>

        <FormInput
          id="travel-special"
          label="Special Requests (Optional)"
          placeholder="e.g., Ground-floor room, relaxed schedule, rest stops"
          value={form.specialRequests}
          onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
        />

        <TextareaField
          id="travel-message"
          label="Additional Message"
          rows={4}
          placeholder="Enter test travel preferences..."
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
              className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488]"
            />
            <span>
              I agree to the{' '}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#0F4C81] underline hover:text-[#0D9488]"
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
                Recorded locally in browser storage for UI verification only.
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button
            type="submit"
            variant="teal"
            size="lg"
            isLoading={submitting}
            iconLeft={<Send className="h-4 w-4" aria-hidden="true" />}
          >
            {submitting ? 'Simulating Submit...' : 'Submit Test Travel Enquiry'}
          </Button>

          <Button
            href={travelWhatsAppUrl}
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
              Temporary Local Demo Travel Submissions ({localHistory.length})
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
                <span className="font-semibold text-[#0F4C81]">{item.preferredDestination}</span> ·{' '}
                <span className="text-[#667085]">{item.travelCategory}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
