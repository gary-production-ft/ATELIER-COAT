import mongoose, { Schema, type Document } from 'mongoose';

export type EnquiryStatus =
  | 'new'
  | 'pending'
  | 'contacted'
  | 'quotation_sent'
  | 'completed';

export interface CommunicationLog {
  channel: 'email' | 'whatsapp' | 'note';
  summary: string;
  timestamp: Date;
}

export interface IEnquiry {
  reference: string;
  propertyType: string;
  paintingType: string;
  approximateArea?: string;
  rooms?: string;
  floors?: string;
  surfaceCondition?: string;
  additionalRequirements?: string;
  city: string;
  locality: string;
  pinCode?: string;
  schedule: string;
  images: string[];
  fullName: string;
  phone: string;
  email: string;
  message?: string;
  preferredContact: string;
  consent: boolean;
  status: EnquiryStatus;
  notes: string;
  appointmentDate?: string;
  communicationHistory: CommunicationLog[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IEnquiryDocument extends IEnquiry, Document {}

const EnquirySchema = new Schema<IEnquiryDocument>(
  {
    reference: { type: String, required: true, unique: true },
    propertyType: { type: String, required: true },
    paintingType: { type: String, required: true },
    approximateArea: String,
    rooms: String,
    floors: String,
    surfaceCondition: String,
    additionalRequirements: String,
    city: { type: String, required: true },
    locality: { type: String, required: true },
    pinCode: String,
    schedule: { type: String, required: true },
    images: { type: [String], default: [] },
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    message: String,
    preferredContact: { type: String, default: 'WhatsApp' },
    consent: { type: Boolean, required: true },
    status: {
      type: String,
      enum: ['new', 'pending', 'contacted', 'quotation_sent', 'completed'],
      default: 'new',
    },
    notes: { type: String, default: '' },
    appointmentDate: String,
    communicationHistory: [
      {
        channel: { type: String, enum: ['email', 'whatsapp', 'note'] },
        summary: String,
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

export const EnquiryModel =
  mongoose.models.Enquiry || mongoose.model<IEnquiryDocument>('Enquiry', EnquirySchema);

// Graceful in-memory fallback when MONGODB_URI is not configured
export const memoryEnquiries: (IEnquiry & { _id: string })[] = [];
