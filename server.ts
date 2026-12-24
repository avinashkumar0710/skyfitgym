import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const SYSTEM_INSTRUCTION = `You are the official AI Fitness Coach & Reception Assistant for Sky Fit Gym Raipur.
Location: 4th Floor, Gagan Regency, Opposite AIIMS Raipur Gate No. 1, Great Eastern Road, Tatibandh, Raipur, Chhattisgarh.
Phone: 092446 71318.
Operating Hours:
- Monday to Saturday: 6:00 AM – 10:00 PM (open 16 hours daily)
- Sunday: 5:30 AM – 12:00 PM (Noon)

Gym Highlights:
- 4th-Floor panoramic view training deck with fresh cross-ventilation and full central AC
- High-speed elevator directly to 4th Floor
- Heavy strength equipment: dumbbells up to 50kg, Olympic barbells, power cages, cable crossovers
- Cardio floor: treadmills, ellipticals, spin bikes, rowers
- Dedicated CrossFit & functional zone: battle ropes, kettlebells, plyo boxes
- Workout Programs: Heavy Strength Training, CrossFit & Functional, Zumba Dance Fitness, Fat Loss & HIIT, Personal 1-on-1 Coaching, Nutrition & Dietetics
- Membership Pricing:
  - 1 Month: ₹1,500
  - 3 Months: ₹3,800 (Save 15%)
  - 6 Months: ₹6,500 (Popular - Save 28%)
  - 12 Months: ₹11,000 (Best Value - Save 39%)
- Special discounts for AIIMS doctors, medical students, and healthcare staff.
- Free 1-Day Trial Pass is available for all new visitors!

Rules:
- Be encouraging, polite, professional, and concise.
- Format responses with clean bullets or short paragraphs.
- If asked about booking or visiting, explain how to claim the 1-Day Free Trial Pass or call 092446 71318.`;

let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

function getFallbackGymReply(query: string): string {
  const q = query.toLowerCase();
  if (q.includes('time') || q.includes('hour') || q.includes('open') || q.includes('close') || q.includes('sunday')) {
    return "Sky Fit Gym operating hours:\n• Monday – Saturday: 6:00 AM – 10:00 PM\n• Sunday: 5:30 AM – 12:00 PM (Noon)\nWe are located on the 4th Floor of Gagan Regency, opposite AIIMS Raipur Gate No. 1!";
  }
  if (q.includes('price') || q.includes('fee') || q.includes('cost') || q.includes('plan') || q.includes('member')) {
    return "Sky Fit Gym Membership Plans:\n• 1 Month: ₹1,500\n• 3 Months: ₹3,800 (Save 15%)\n• 6 Months: ₹6,500 (Save 28%)\n• 12 Months: ₹11,000 (Save 39%)\nAIIMS Raipur medical students and hospital doctors receive exclusive discounts upon presenting their ID!";
  }
  if (q.includes('location') || q.includes('address') || q.includes('where') || q.includes('reach') || q.includes('map')) {
    return "We are located on the 4th Floor of Gagan Regency, Great Eastern Road, Tatibandh, Raipur, right opposite AIIMS Raipur Gate No. 1. High-speed elevator is available directly to our floor!";
  }
  if (q.includes('trial') || q.includes('book') || q.includes('free') || q.includes('pass')) {
    return "You can claim a Free 1-Day Pass anytime! Click the 'Claim Free Pass' button or leave your name and contact details, and our front desk will reserve your slot immediately.";
  }
  if (q.includes('phone') || q.includes('contact') || q.includes('call') || q.includes('number')) {
    return "You can reach Sky Fit Gym front desk directly at 092446 71318 or message us on WhatsApp. We are happy to help!";
  }
  return "Welcome to Sky Fit Gym Raipur! Perched on the 4th Floor of Gagan Regency opposite AIIMS Raipur Gate No. 1, we offer strength training (dumbbells up to 50kg), CrossFit, Zumba, and certified coaching. How can I help you today?";
}

// In-memory trial bookings storage
interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  program: string;
  preferredSlot: string;
  notes?: string;
  timestamp: string;
}
const bookings: BookingRecord[] = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
      gym: 'Sky Fit Gym Raipur',
    });
  });

  // Chatbot API endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      const { messages, model } = req.body;
      if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: 'Messages array is required.' });
      }

      const ai = getGenAI();
      if (!ai) {
        const lastMsg = messages[messages.length - 1]?.text || '';
        return res.json({
          reply: getFallbackGymReply(lastMsg),
          source: 'knowledge-base',
        });
      }

      // Convert conversation history
      const formattedContents = messages.map((m: { role: string; text: string }) => ({
        role: m.role === 'model' || m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.text }],
      }));

      // Candidate models for automatic failover when a model experiences high demand (503)
      const requestedModel = model || 'gemini-3.8-flash';
      const candidateModels = [
        requestedModel,
        'gemini-3.8-flash',
        'gemini-3.1-flash-lite',
        'gemini-flash-latest',
      ].filter((m, idx, arr) => arr.indexOf(m) === idx);

      let replyText = '';
      let usedModel = '';

      for (const modelCandidate of candidateModels) {
        try {
          const response = await ai.models.generateContent({
            model: modelCandidate,
            contents: formattedContents,
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              temperature: 0.7,
            },
          });

          if (response.text) {
            replyText = response.text;
            usedModel = modelCandidate;
            break;
          }
        } catch (candidateErr: any) {
          console.warn(`Gemini candidate ${modelCandidate} returned error: ${candidateErr?.message || candidateErr?.status}. Trying fallback model...`);
        }
      }

      if (replyText) {
        return res.json({ reply: replyText, source: 'gemini', model: usedModel });
      }

      // If all models are temporarily busy or offline, fall back to rich gym knowledge base
      const lastMsg = messages[messages.length - 1]?.text || '';
      return res.json({
        reply: getFallbackGymReply(lastMsg),
        source: 'knowledge-base',
      });
    } catch (err: any) {
      console.error('Chat error:', err?.message || err);
      // Fallback gracefully so chat never breaks
      const lastMsg = req.body?.messages?.[req.body.messages.length - 1]?.text || '';
      return res.json({
        reply: getFallbackGymReply(lastMsg),
        source: 'knowledge-base-fallback',
      });
    }
  });

  // Booking endpoint
  app.post('/api/bookings', (req, res) => {
    try {
      const { name, phone, program, preferredSlot, notes } = req.body;
      if (!name || !phone) {
        return res.status(400).json({ error: 'Name and phone number are required.' });
      }

      const booking: BookingRecord = {
        id: `SKY-${Date.now().toString().slice(-6)}`,
        name: String(name).trim(),
        phone: String(phone).trim(),
        program: program || 'General Fitness & Strength',
        preferredSlot: preferredSlot || 'Morning 7:00 AM - 9:00 AM',
        notes: notes || '',
        timestamp: new Date().toISOString(),
      };

      bookings.unshift(booking);

      return res.json({
        success: true,
        booking,
        message: 'Your 1-Day Free Trial Pass has been successfully reserved at Sky Fit Gym Raipur!',
      });
    } catch (err: any) {
      console.error('Booking error:', err);
      return res.status(500).json({ error: 'Failed to process booking.' });
    }
  });

  // List recent bookings (for demo verification)
  app.get('/api/bookings', (req, res) => {
    res.json({ bookings: bookings.slice(0, 20) });
  });

  // Vite middleware for development vs static build in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sky Fit Gym Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
