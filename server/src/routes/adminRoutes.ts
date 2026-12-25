import { Router } from 'express';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { z } from 'zod';
import { env } from '../config/env';
import { requireAdminAuth } from '../middleware/auth';
import { EnquiryModel, memoryEnquiries, type EnquiryStatus } from '../models/Enquiry';
import { sendAppointmentConfirmation, sendFollowUpEmail } from '../integrations/email/resend';

const router = Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };
  if (email !== env.adminEmail || password !== env.adminPassword) {
    res.status(401).json({ message: 'Invalid admin credentials' });
    return;
  }

  const token = jwt.sign({ email }, env.jwtSecret, { expiresIn: '12h' });
  res.json({ token, email });
});

router.get('/enquiries', requireAdminAuth, async (_req, res) => {
  if (mongoose.connection.readyState === 1) {
    const items = await EnquiryModel.find().sort({ createdAt: -1 }).lean();
    res.json({ enquiries: items });
    return;
  }
  res.json({ enquiries: memoryEnquiries });
});

const patchSchema = z.object({
  status: z.enum(['new', 'pending', 'contacted', 'quotation_sent', 'completed']).optional(),
  notes: z.string().optional(),
});

router.patch('/enquiries/:id', requireAdminAuth, async (req, res) => {
  const parsed = patchSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: 'Invalid update payload' });
    return;
  }

  const { id } = req.params;
  if (mongoose.connection.readyState === 1) {
    const updated = await EnquiryModel.findByIdAndUpdate(
      id,
      { $set: parsed.data },
      { new: true },
    ).lean();
    if (!updated) {
      res.status(404).json({ message: 'Enquiry not found' });
      return;
    }
    res.json({ enquiry: updated });
    return;
  }

  const idx = memoryEnquiries.findIndex((e) => e._id === id || e.reference === id);
  if (idx === -1) {
    res.status(404).json({ message: 'Enquiry not found' });
    return;
  }
  memoryEnquiries[idx] = {
    ...memoryEnquiries[idx],
    ...(parsed.data.status ? { status: parsed.data.status as EnquiryStatus } : {}),
    ...(parsed.data.notes !== undefined ? { notes: parsed.data.notes } : {}),
    updatedAt: new Date(),
  };
  res.json({ enquiry: memoryEnquiries[idx] });
});

router.post('/enquiries/:id/follow-up', requireAdminAuth, async (req, res) => {
  const { id } = req.params;
  const { note } = req.body as { note?: string };

  const enquiry =
    mongoose.connection.readyState === 1
      ? await EnquiryModel.findById(id).lean()
      : memoryEnquiries.find((e) => e._id === id || e.reference === id);

  if (!enquiry) {
    res.status(404).json({ message: 'Enquiry not found' });
    return;
  }

  const emailRes = await sendFollowUpEmail(enquiry, note);
  res.json({ sent: emailRes.sent, reason: emailRes.reason });
});

router.post('/enquiries/:id/appointment', requireAdminAuth, async (req, res) => {
  const { id } = req.params;
  const { appointmentDate } = req.body as { appointmentDate?: string };
  if (!appointmentDate) {
    res.status(400).json({ message: 'appointmentDate is required' });
    return;
  }

  let enquiry;
  if (mongoose.connection.readyState === 1) {
    enquiry = await EnquiryModel.findByIdAndUpdate(
      id,
      { $set: { appointmentDate } },
      { new: true },
    ).lean();
  } else {
    const idx = memoryEnquiries.findIndex((e) => e._id === id || e.reference === id);
    if (idx !== -1) {
      memoryEnquiries[idx].appointmentDate = appointmentDate;
      enquiry = memoryEnquiries[idx];
    }
  }

  if (!enquiry) {
    res.status(404).json({ message: 'Enquiry not found' });
    return;
  }

  const emailRes = await sendAppointmentConfirmation(enquiry, appointmentDate);
  res.json({ enquiry, emailSent: emailRes.sent, reason: emailRes.reason });
});

export default router;
