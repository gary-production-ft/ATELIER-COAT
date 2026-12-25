import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { z } from 'zod';
import mongoose from 'mongoose';
import { EnquiryModel, memoryEnquiries, type IEnquiry } from '../models/Enquiry';
import { sendCustomerAcknowledgement, sendOwnerNotification } from '../integrations/email/resend';
import { sendWhatsAppTemplateMessage } from '../integrations/whatsapp/metaCloud';

const router = Router();

const uploadsDir = path.resolve(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const upload = multer({
  dest: uploadsDir,
  limits: { fileSize: 5 * 1024 * 1024, files: 5 },
});

const enquirySchema = z.object({
  propertyType: z.string().min(1),
  paintingType: z.string().min(1),
  approximateArea: z.string().optional(),
  rooms: z.string().optional(),
  floors: z.string().optional(),
  surfaceCondition: z.string().optional(),
  additionalRequirements: z.string().optional(),
  city: z.string().min(1),
  locality: z.string().min(1),
  pinCode: z.string().optional(),
  schedule: z.string().min(1),
  fullName: z.string().min(1),
  phone: z.string().min(7),
  email: z.string().email(),
  message: z.string().optional(),
  preferredContact: z.string().default('WhatsApp'),
  consent: z.union([z.boolean(), z.string()]).transform((v) => v === true || v === 'true'),
});

router.post('/', upload.array('images', 5), async (req, res) => {
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      message: 'Invalid enquiry data',
      errors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  if (!parsed.data.consent) {
    res.status(400).json({ message: 'Communication consent is required.' });
    return;
  }

  const uploadedFiles = (req.files as Express.Multer.File[]) || [];
  const imagePaths = uploadedFiles.map((f) => `/uploads/${f.filename}`);
  const reference = `AC-${Date.now().toString(36).toUpperCase()}`;

  const enquiryPayload: IEnquiry = {
    ...parsed.data,
    reference,
    images: imagePaths,
    status: 'new',
    notes: '',
    communicationHistory: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  if (mongoose.connection.readyState === 1) {
    await EnquiryModel.create(enquiryPayload);
  } else {
    memoryEnquiries.unshift({ ...enquiryPayload, _id: reference });
  }

  const [customerEmail, ownerEmail, whatsappResult] = await Promise.all([
    sendCustomerAcknowledgement(enquiryPayload).catch(() => ({ sent: false })),
    sendOwnerNotification(enquiryPayload).catch(() => ({ sent: false })),
    sendWhatsAppTemplateMessage(enquiryPayload.phone, 'enquiry_acknowledgement', [
      enquiryPayload.fullName,
      enquiryPayload.reference,
    ]).catch(() => ({ sent: false })),
  ]);

  res.status(201).json({
    reference,
    message: 'Enquiry received successfully.',
    notifications: {
      email: {
        customerSent: customerEmail.sent,
        ownerSent: ownerEmail.sent,
      },
      whatsapp: {
        sent: whatsappResult.sent,
      },
    },
  });
});

export default router;
