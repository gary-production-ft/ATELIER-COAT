import dotenv from 'dotenv';
dotenv.config();

export const env = {
  port: Number(process.env.PORT || 5000),
  mongodbUri: process.env.MONGODB_URI || '',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-in-production',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@ateliercoat.example',
  adminPassword: process.env.ADMIN_PASSWORD || 'AtelierAdmin2026!',
  resendApiKey: process.env.RESEND_API_KEY || '',
  emailFrom: process.env.EMAIL_FROM || 'Atelier Coat <onboarding@resend.dev>',
  ownerEmail: process.env.OWNER_EMAIL || '',
  whatsappToken: process.env.WHATSAPP_ACCESS_TOKEN || '',
  whatsappPhoneId: process.env.WHATSAPP_PHONE_NUMBER_ID || '',
  businessName: process.env.BUSINESS_NAME || 'ATELIER COAT',
  businessPhone: process.env.BUSINESS_PHONE || '+91 98765 43210',
};
