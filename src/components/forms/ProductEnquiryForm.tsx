'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FlaskConical, Leaf, Send, Trash2 } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { ProductEnquiry, ProductEnquiryPayload } from '@/types';
import { VITANATURE_CATEGORIES } from '@/data/vitanature';
import { dataProvider } from '@/services/data-provider';
import {
  clearStoredDemoEnquiries,
  getStoredDemoProductEnquiries,
} from '@/services/mock/mock-provider';
import { validateProductEnquiry } from '@/lib/validation';
import { FormInput, SelectInput, TextareaField } from '@/components/ui/FormFields';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/ToastProvider';
import { getWhatsAppUrl } from '@/data/site-config';

interface ProductEnquiryFormProps {
  defaultCategory?: string;
  defaultProductName?: string;
  defaultMarketType?: 'domestic' | 'export' | 'both';
}

export function ProductEnquiryForm({
  defaultCategory = 'fruit-products',
  defaultProductName = '',
  defaultMarketType = 'domestic',
}: ProductEnquiryFormProps) {
  const { showToast } = useToast();
  const [form, setForm] = useState<ProductEnquiryPayload>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: 'Sri Lanka',
    marketType: defaultMarketType,
    productCategory: defaultCategory,
    productName: defaultProductName,
    estimatedQuantity: '',
    enquiryType: defaultMarketType === 'export' ? 'export' : 'wholesale',
    message: '',
    privacyConsent: false,
    honeypot: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [demoSubmittedBanner, setDemoSubmittedBanner] = useState<string | null>(null);
  const [localHistory, setLocalHistory] = useState<ProductEnquiry[]>([]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setLocalHistory(getStoredDemoProductEnquiries());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDemoSubmittedBanner(null);

    const validationErrors = validateProductEnquiry(form);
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

    const response = await dataProvider.submitProductEnquiry(form);
    setSubmitting(false);

    if (response.ok) {
      setDemoSubmittedBanner(
        'DEMO MODE: This is a test submission. Your enquiry has not been sent to MCS Group.'
      );
      showToast({
        variant: 'info',
        title: 'Demo Product Enquiry Recorded Locally',
        message: 'This preview did not send an email or save to a real database.',
      });
      setLocalHistory(getStoredDemoProductEnquiries());
      setForm({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        country: 'Sri Lanka',
        marketType: defaultMarketType,
        productCategory: defaultCategory,
        productName: defaultProductName,
        estimatedQuantity: '',
        enquiryType: defaultMarketType === 'export' ? 'export' : 'wholesale',
        message: '',
        privacyConsent: false,
        honeypot: '',
      });
    }
  }

  const whatsAppUrl = getWhatsAppUrl(
    `Hello MCS VitaNature, I would like to enquire (${form.marketType} market) regarding ${form.productCategory}.`
  );

  return (
    <div className="space-y-6">
      <form
        id="vitanature-enquiry-form"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-2xl border border-[#79A94B]/30 bg-white p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2E7D32]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#174D32]">
            <Leaf className="h-3.5 w-3.5 text-[#2E7D32]" aria-hidden="true" />
            MCS VitaNature Enquiry (Demo Mode)
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
            <FlaskConical className="h-3 w-3" aria-hidden="true" />
            Preview Only
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl font-bold text-[#142747]">
            Product, Wholesale &amp; Export Enquiry
          </h3>
          <p className="mt-1 text-sm text-[#667085]">
            Test product and market enquiry validation in Preview Mode. No real emails or database writes are performed.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormInput
            id="vita-fullName"
            label="Full Name"
            placeholder="Your full name"
            required
            value={form.fullName}
            error={errors.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          />
          <FormInput
            id="vita-companyName"
            label="Company / Organisation Name"
            placeholder="Optional (if business or importer)"
            value={form.companyName ?? ''}
            error={errors.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormInput
            id="vita-email"
            label="Email Address"
            type="email"
            placeholder="you@company.com"
            required
            value={form.email}
            error={errors.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <FormInput
            id="vita-phone"
            label="Telephone / WhatsApp Number"
            type="tel"
            placeholder="+94 76 275 4503"
            required
            value={form.phone}
            error={errors.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormInput
            id="vita-country"
            label="Country"
            placeholder="Sri Lanka / Target Destination"
            required
            value={form.country}
            error={errors.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
          />
          <SelectInput
            id="vita-marketType"
            label="Target Market"
            required
            value={form.marketType}
            error={errors.marketType}
            onChange={(e) =>
              setForm({
                ...form,
                marketType: e.target.value as ProductEnquiryPayload['marketType'],
              })
            }
            options={[
              { value: 'domestic', label: 'Sri Lankan Domestic Market' },
              { value: 'export', label: 'International Export Market' },
              { value: 'both', label: 'Both Domestic & Export' },
            ]}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <SelectInput
            id="vita-productCategory"
            label="Product Category"
            required
            value={form.productCategory}
            error={errors.productCategory}
            onChange={(e) => setForm({ ...form, productCategory: e.target.value })}
            options={[
              ...VITANATURE_CATEGORIES.map((c) => ({
                value: c.slug,
                label: c.name,
              })),
              { value: 'multiple-categories', label: 'Multiple Categories / General' },
            ]}
          />
          <SelectInput
            id="vita-enquiryType"
            label="Enquiry Type"
            required
            value={form.enquiryType}
            error={errors.enquiryType}
            onChange={(e) =>
              setForm({
                ...form,
                enquiryType: e.target.value as ProductEnquiryPayload['enquiryType'],
              })
            }
            options={[
              { value: 'retail', label: 'Retail Interest' },
              { value: 'wholesale', label: 'Wholesale / Bulk Supply' },
              { value: 'distribution', label: 'Distribution Partnership' },
              { value: 'export', label: 'International Export Enquiry' },
              { value: 'private_label', label: 'Private Label / OEM Manufacturing' },
              { value: 'product_info', label: 'Product Specifications & Information' },
              { value: 'partnership', label: 'Supplier / Farmer Partnership' },
              { value: 'other', label: 'Other Enquiry' },
            ]}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormInput
            id="vita-productName"
            label="Specific Product Interest"
            placeholder="e.g., Dried Mango, Moringa Powder"
            value={form.productName}
            onChange={(e) => setForm({ ...form, productName: e.target.value })}
          />
          <FormInput
            id="vita-estimatedQuantity"
            label="Estimated Volume / Order Interest"
            placeholder="Optional (e.g., Sample, Retail cartons, Bulk)"
            value={form.estimatedQuantity ?? ''}
            onChange={(e) => setForm({ ...form, estimatedQuantity: e.target.value })}
          />
        </div>

        <TextareaField
          id="vita-message"
          label="Enquiry Details & Market Requirements"
          rows={4}
          placeholder="Share intended market, packaging preferences, or feedback..."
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
              onChange={(e) =>
                setForm({ ...form, privacyConsent: e.target.checked })
              }
              className="mt-1 h-4 w-4 rounded border-slate-300 text-[#2E7D32] focus:ring-[#2E7D32]"
            />
            <span>
              I agree to the{' '}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#174D32] underline hover:text-[#2E7D32]"
              >
                Privacy Policy
              </Link>{' '}
              and acknowledge that this preview operates in Demo Mode.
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
            <div className="space-y-1">
              <p className="font-bold">{demoSubmittedBanner}</p>
              <p className="text-xs">
                Stored only in this browser&apos;s temporary preview history below.
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button
            type="submit"
            variant="vitanature"
            isLoading={submitting}
            iconLeft={<Send className="h-4 w-4" aria-hidden="true" />}
          >
            Simulate Product Enquiry
          </Button>
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#2E7D32]/30 bg-[#FFF8E8] px-4 py-2.5 text-sm font-semibold text-[#174D32] transition-colors hover:bg-[#E9DDC7]/50"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp Preview Link</span>
          </a>
        </div>
      </form>

      {localHistory.length > 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
              Temporary Local Demo Submissions ({localHistory.length})
            </p>
            <button
              type="button"
              onClick={() => {
                clearStoredDemoEnquiries();
                setLocalHistory([]);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear Local Demo Log
            </button>
          </div>
          <div className="space-y-2">
            {localHistory.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-amber-200 bg-white p-3 text-xs text-[#233126]"
              >
                <p className="font-semibold">
                  [DEMO] {item.fullName} · {item.marketType.toUpperCase()} ({item.productCategory})
                </p>
                <p className="text-[#667085] mt-0.5 line-clamp-1">{item.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
