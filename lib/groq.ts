import Groq from 'groq-sdk';

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  // Avoid crashing at import-time in dev builds that don't call API.
  console.warn('GROQ_API_KEY tidak ditemukan di environment.');
}

export const groq = new Groq({ apiKey: apiKey ?? '' });

