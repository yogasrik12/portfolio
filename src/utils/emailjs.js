// EmailJS configuration.
//
// 1. Create a free account at https://www.emailjs.com
// 2. Add an Email Service (e.g. Gmail) and note its Service ID
// 3. Create an Email Template and note its Template ID
// 4. Copy your Public Key from Account > General
// 5. Replace the placeholder values below with your real IDs
//
// These can safely live in the frontend — EmailJS public keys are
// designed to be exposed client-side. For extra safety you can also
// move these into a .env file and reference them via import.meta.env.

export const EMAILJS_CONFIG = {
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID",
  publicKey: "YOUR_PUBLIC_KEY",
};
