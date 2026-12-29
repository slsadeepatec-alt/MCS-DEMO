import {
  ContactEnquiryPayload,
  ProductEnquiryPayload,
  TravelEnquiryPayload,
} from '@/types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s\-()]{6,20}$/;

export function validateContactEnquiry(
  payload: ContactEnquiryPayload
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.fullName || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!payload.email || !EMAIL_REGEX.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!payload.phone || !PHONE_REGEX.test(payload.phone.trim())) {
    errors.phone = 'Please enter a valid contact phone or WhatsApp number.';
  }
  if (!payload.businessDivision) {
    errors.businessDivision = 'Please select a business division.';
  }
  if (!payload.subject || payload.subject.trim().length < 3) {
    errors.subject = 'Please enter a brief subject for your enquiry.';
  }
  if (!payload.message || payload.message.trim().length < 10) {
    errors.message = 'Please provide details about your enquiry (at least 10 characters).';
  }
  if (!payload.privacyConsent) {
    errors.privacyConsent = 'Please confirm that you agree to our Privacy Policy.';
  }

  return errors;
}

export function validateTravelEnquiry(
  payload: TravelEnquiryPayload
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.fullName || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!payload.email || !EMAIL_REGEX.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!payload.phone || !PHONE_REGEX.test(payload.phone.trim())) {
    errors.phone = 'Please enter a valid contact number.';
  }
  if (!payload.travelCategory) {
    errors.travelCategory = 'Please choose a travel category.';
  }
  if (!payload.preferredDestination || payload.preferredDestination.trim().length < 2) {
    errors.preferredDestination = 'Please choose or enter your preferred destination.';
  }
  if (!payload.preferredTravelDate) {
    errors.preferredTravelDate = 'Please select a preferred travel date.';
  }
  if (!payload.numberOfTravellers || payload.numberOfTravellers < 1) {
    errors.numberOfTravellers = 'Number of travellers must be at least 1.';
  }
  if (!payload.message || payload.message.trim().length < 10) {
    errors.message = 'Please share any itinerary preferences or questions (at least 10 characters).';
  }
  if (!payload.privacyConsent) {
    errors.privacyConsent = 'Please confirm that you agree to our Privacy Policy.';
  }

  return errors;
}

export function validateProductEnquiry(
  payload: ProductEnquiryPayload
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.fullName || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!payload.email || !EMAIL_REGEX.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!payload.phone || !PHONE_REGEX.test(payload.phone.trim())) {
    errors.phone = 'Please enter a valid contact telephone or WhatsApp number.';
  }
  if (!payload.country || payload.country.trim().length < 2) {
    errors.country = 'Please specify your country.';
  }
  if (!payload.marketType) {
    errors.marketType = 'Please select the target market.';
  }
  if (!payload.productCategory) {
    errors.productCategory = 'Please select a product category.';
  }
  if (!payload.enquiryType) {
    errors.enquiryType = 'Please select an enquiry type.';
  }
  if (!payload.message || payload.message.trim().length < 10) {
    errors.message =
      'Please share product, packaging, or partnership details (at least 10 characters).';
  }
  if (!payload.privacyConsent) {
    errors.privacyConsent = 'Please confirm that you agree to our Privacy Policy.';
  }

  return errors;
}
