import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Upload,
  X,
  MessageCircle,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';

const STORAGE_KEY = 'atelier_coat_quote_draft_v1';

const PROPERTY_TYPES = ['House', 'Apartment', 'Office', 'Commercial building', 'Other'];
const PAINTING_TYPES = [
  'Interior',
  'Exterior',
  'Complete property',
  'Repainting',
  'Decorative finishes',
];
const SCHEDULES = ['Immediately', 'Within 7 days', 'Within 30 days', 'Just exploring'];
const CONTACT_METHODS = ['WhatsApp', 'Phone Call', 'Email'];

export interface QuoteFormData {
  propertyType: string;
  paintingType: string;
  approximateArea: string;
  rooms: string;
  floors: string;
  surfaceCondition: string;
  additionalRequirements: string;
  city: string;
  locality: string;
  pinCode: string;
  schedule: string;
  fullName: string;
  phone: string;
  email: string;
  message: string;
  preferredContact: string;
  consent: boolean;
}

const INITIAL_DATA: QuoteFormData = {
  propertyType: '',
  paintingType: '',
  approximateArea: '',
  rooms: '',
  floors: '',
  surfaceCondition: '',
  additionalRequirements: '',
  city: '',
  locality: '',
  pinCode: '',
  schedule: '',
  fullName: '',
  phone: '',
  email: '',
  message: '',
  preferredContact: 'WhatsApp',
  consent: false,
};

interface QuotationWizardSectionProps {
  preselectedService?: string;
}

export function QuotationWizardSection({ preselectedService }: QuotationWizardSectionProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<QuoteFormData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...INITIAL_DATA, ...JSON.parse(saved) };
    } catch {
      // ignore storage errors
    }
    return INITIAL_DATA;
  });
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    reference: string;
    whatsappSent: boolean;
    emailSent: boolean;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      const mapped = preselectedService.toLowerCase().includes('exterior')
        ? 'Exterior'
        : preselectedService.toLowerCase().includes('texture')
          ? 'Decorative finishes'
          : preselectedService.toLowerCase().includes('prep')
            ? 'Repainting'
            : 'Interior';
      setData((prev) => ({ ...prev, paintingType: mapped }));
    }
  }, [preselectedService]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }, [data]);

  const updateField = <K extends keyof QuoteFormData>(key: K, value: QuoteFormData[K]) => {
    setError(null);
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const validateStep = (currentStep: number): boolean => {
    setError(null);
    if (currentStep === 1 && !data.propertyType) {
      setError('Please select what needs painting.');
      return false;
    }
    if (currentStep === 2 && !data.paintingType) {
      setError('Please select the type of painting.');
      return false;
    }
    if (currentStep === 4 && (!data.city.trim() || !data.locality.trim())) {
      setError('Please enter your city and area/locality.');
      return false;
    }
    if (currentStep === 5 && !data.schedule) {
      setError('Please select your preferred project schedule.');
      return false;
    }
    if (currentStep === 7) {
      if (!data.fullName.trim()) {
        setError('Please enter your full name.');
        return false;
      }
      if (!data.phone.trim() || data.phone.trim().length < 7) {
        setError('Please enter a valid phone number.');
        return false;
      }
      if (!data.email.trim() || !data.email.includes('@')) {
        setError('Please enter a valid email address.');
        return false;
      }
      if (!data.consent) {
        setError('Please confirm consent for WhatsApp/email communication.');
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(7, s + 1));
    }
  };

  const prevStep = () => {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selected = Array.from(e.target.files).slice(0, 5);
    setFiles((prev) => [...prev, ...selected].slice(0, 5));
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(7)) return;

    setSubmitting(true);
    setError(null);

    try {
      const formData = new FormData();
      Object.entries(data).forEach(([k, v]) => {
        formData.append(k, String(v));
      });
      files.forEach((file) => formData.append('images', file));

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        body: formData,
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.message || 'Unable to submit enquiry. Please try again.');
      }

      localStorage.removeItem(STORAGE_KEY);
      setSubmittedResult({
        reference: json.reference,
        whatsappSent: Boolean(json.notifications?.whatsapp?.sent),
        emailSent: Boolean(json.notifications?.email?.customerSent),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const contextualWhatsApp = buildWhatsAppUrl(
    `Hello, I just submitted a quotation enquiry (${submittedResult?.reference || 'New'}) for ${data.paintingType || 'painting'} at my ${data.propertyType || 'property'} in ${data.city || 'my area'}.`,
  );

  return (
    <section
      id="quote"
      className="py-24 sm:py-32 px-5 sm:px-8 max-w-5xl mx-auto border-t border-[#252725]/15"
    >
      <div className="mb-12">
        <span className="inline-block text-xs font-semibold tracking-[0.22em] uppercase text-[#A65F40] mb-3">
          08 — Request a Quotation
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.02em] uppercase text-[#252725]">
          TELL US ABOUT YOUR SPACE
        </h2>
        <p className="text-sm sm:text-base text-[#252725]/75 mt-3 max-w-xl">
          Share your project details in a few quick steps. We will review your requirements and
          arrange a site inspection or consultation.
        </p>
      </div>

      {submittedResult ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#FFFFFF] border border-[#252725]/15 rounded-sm p-8 sm:p-12 space-y-6"
        >
          <div className="w-12 h-12 rounded-full bg-[#A8AA87]/25 text-[#252725] flex items-center justify-center">
            <Check className="w-6 h-6 text-[#A65F40]" />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#A65F40]">
              Enquiry Reference: {submittedResult.reference}
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase text-[#252725]">
              QUOTATION REQUEST RECEIVED
            </h3>
            <p className="text-sm sm:text-base text-[#252725]/80 max-w-xl">
              Thank you, {data.fullName}. Your project details have been saved. Our team will review
              your scope and reach out via {data.preferredContact}.
            </p>
          </div>

          <div className="text-xs text-[#252725]/70 space-y-1 bg-[#F1EBDD] p-4 rounded-sm">
            <p>
              Email confirmation:{' '}
              {submittedResult.emailSent
                ? 'Sent to your inbox.'
                : 'Recorded (email service not configured on server).'}
            </p>
            <p>
              WhatsApp automation:{' '}
              {submittedResult.whatsappSent
                ? 'Automated acknowledgement sent.'
                : 'Use the button below to message us directly on WhatsApp.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={contextualWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#252725] text-[#F1EBDD] text-xs font-semibold tracking-[0.16em] uppercase rounded-sm hover:bg-[#A65F40] transition-colors min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" />
              Continue on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmittedResult(null);
                setData(INITIAL_DATA);
                setFiles([]);
                setStep(1);
              }}
              className="px-6 py-3.5 border border-[#252725]/25 text-xs font-semibold tracking-[0.16em] uppercase rounded-sm hover:border-[#A65F40] cursor-pointer"
            >
              Submit Another Enquiry
            </button>
          </div>
        </motion.div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-[#FFFFFF]/80 border border-[#252725]/15 rounded-sm p-6 sm:p-10 space-y-8"
        >
          {/* Step Indicator */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold tracking-[0.18em] uppercase text-[#252725]/65">
              <span>Step 0{step} of 07</span>
              <span>{Math.round((step / 7) * 100)}% Complete</span>
            </div>
            <div className="h-1.5 w-full bg-[#E5DEC9] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#A65F40] transition-all duration-300"
                style={{ width: `${(step / 7) * 100}%` }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="min-h-[240px]"
            >
              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-xl sm:text-2xl uppercase">
                    What needs painting?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PROPERTY_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => updateField('propertyType', type)}
                        className={`p-4 text-left border rounded-sm text-sm font-medium transition-all min-h-[48px] cursor-pointer ${
                          data.propertyType === type
                            ? 'bg-[#252725] text-[#F1EBDD] border-[#252725]'
                            : 'bg-[#F1EBDD]/50 text-[#252725] border-[#252725]/15 hover:border-[#A65F40]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-xl sm:text-2xl uppercase">
                    What type of painting?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PAINTING_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => updateField('paintingType', type)}
                        className={`p-4 text-left border rounded-sm text-sm font-medium transition-all min-h-[48px] cursor-pointer ${
                          data.paintingType === type
                            ? 'bg-[#252725] text-[#F1EBDD] border-[#252725]'
                            : 'bg-[#F1EBDD]/50 text-[#252725] border-[#252725]/15 hover:border-[#A65F40]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-xl sm:text-2xl uppercase">
                    Property Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Approximate area (e.g. 1,400 sq ft)"
                      value={data.approximateArea}
                      onChange={(e) => updateField('approximateArea', e.target.value)}
                      className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                    />
                    <input
                      type="text"
                      placeholder="Number of rooms (e.g. 3 BHK)"
                      value={data.rooms}
                      onChange={(e) => updateField('rooms', e.target.value)}
                      className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                    />
                    <input
                      type="text"
                      placeholder="Number of floors"
                      value={data.floors}
                      onChange={(e) => updateField('floors', e.target.value)}
                      className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                    />
                    <input
                      type="text"
                      placeholder="Surface condition (e.g. fresh, dampness, cracks)"
                      value={data.surfaceCondition}
                      onChange={(e) => updateField('surfaceCondition', e.target.value)}
                      className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                    />
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Additional requirements (optional)"
                    value={data.additionalRequirements}
                    onChange={(e) => updateField('additionalRequirements', e.target.value)}
                    className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                  />
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-xl sm:text-2xl uppercase">
                    Project Location
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="City *"
                      value={data.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Area / Locality *"
                      value={data.locality}
                      onChange={(e) => updateField('locality', e.target.value)}
                      className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                    />
                    <input
                      type="text"
                      placeholder="PIN Code"
                      value={data.pinCode}
                      onChange={(e) => updateField('pinCode', e.target.value)}
                      className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                    />
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-xl sm:text-2xl uppercase">
                    Project Schedule
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SCHEDULES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => updateField('schedule', item)}
                        className={`p-4 text-left border rounded-sm text-sm font-medium transition-all min-h-[48px] cursor-pointer ${
                          data.schedule === item
                            ? 'bg-[#252725] text-[#F1EBDD] border-[#252725]'
                            : 'bg-[#F1EBDD]/50 text-[#252725] border-[#252725]/15 hover:border-[#A65F40]'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 6 && (
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-xl sm:text-2xl uppercase">
                    Upload Photographs (Optional)
                  </h3>
                  <p className="text-sm text-[#252725]/70">
                    Share up to 5 photos of your walls or space so we can better understand the
                    surface condition.
                  </p>
                  <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#252725]/25 rounded-sm p-8 cursor-pointer hover:border-[#A65F40] transition-colors bg-[#F1EBDD]/30">
                    <Upload className="w-6 h-6 text-[#A65F40] mb-2" />
                    <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                      Click to select images (JPG, PNG, WebP)
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  {files.length > 0 && (
                    <div className="flex flex-wrap gap-3 pt-2">
                      {files.map((file, idx) => (
                        <div
                          key={`${file.name}-${idx}`}
                          className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#E5DEC9] rounded-sm text-xs"
                        >
                          <span className="truncate max-w-[160px]">{file.name}</span>
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            aria-label={`Remove ${file.name}`}
                            className="hover:text-[#A65F40]"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {step === 7 && (
                <div className="space-y-5">
                  <h3 className="font-display font-bold text-xl sm:text-2xl uppercase">
                    Your Contact Details &amp; Summary
                  </h3>

                  {/* Enquiry Summary */}
                  <div className="bg-[#F1EBDD] p-4 rounded-sm text-xs grid grid-cols-2 sm:grid-cols-4 gap-3 border border-[#252725]/10">
                    <div>
                      <span className="block text-[#252725]/60 uppercase">Property</span>
                      <span className="font-semibold">{data.propertyType}</span>
                    </div>
                    <div>
                      <span className="block text-[#252725]/60 uppercase">Service</span>
                      <span className="font-semibold">{data.paintingType}</span>
                    </div>
                    <div>
                      <span className="block text-[#252725]/60 uppercase">Location</span>
                      <span className="font-semibold">
                        {data.locality}, {data.city}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#252725]/60 uppercase">Timeline</span>
                      <span className="font-semibold">{data.schedule}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={data.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone / WhatsApp Number *"
                      value={data.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={data.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                    />
                    <select
                      value={data.preferredContact}
                      onChange={(e) => updateField('preferredContact', e.target.value)}
                      aria-label="Preferred contact method"
                      className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                    >
                      {CONTACT_METHODS.map((m) => (
                        <option key={m} value={m}>
                          Prefer {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Additional message (optional)"
                    value={data.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    className="w-full px-4 py-3 bg-[#F1EBDD]/40 border border-[#252725]/20 rounded-sm text-sm focus:outline-none focus:border-[#A65F40]"
                  />

                  <label className="flex items-start gap-3 text-xs text-[#252725]/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={data.consent}
                      onChange={(e) => updateField('consent', e.target.checked)}
                      className="mt-0.5 accent-[#A65F40] w-4 h-4"
                    />
                    <span>
                      I agree to receive quotation updates and site inspection coordination via
                      WhatsApp and email.
                    </span>
                  </label>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {error && (
            <div className="flex items-center gap-2 text-xs font-medium text-[#8C4D32] bg-[#A65F40]/10 px-4 py-3 rounded-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-[#252725]/12">
            <button
              type="button"
              onClick={prevStep}
              disabled={step === 1}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase border border-[#252725]/20 rounded-sm disabled:opacity-35 hover:border-[#252725] transition-colors min-h-[44px] cursor-pointer disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            {step < 7 ? (
              <button
                type="button"
                onClick={nextStep}
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#252725] text-[#F1EBDD] text-xs font-semibold tracking-[0.16em] uppercase rounded-sm hover:bg-[#A65F40] transition-colors min-h-[44px] cursor-pointer"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-7 py-3 bg-[#A65F40] text-[#FFFFFF] text-xs font-semibold tracking-[0.16em] uppercase rounded-sm hover:bg-[#8C4D32] transition-colors min-h-[44px] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Enquiry
                    <Check className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
