import express from 'express';
import compression from 'compression';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { PAGE_SEO_METADATA } from './src/utils/seo';
import { BLOG_POSTS } from './src/data/blogData';
import { PageId } from './src/types';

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
- Workout Programs: Heavy Strength & Hypertrophy, CrossFit & Functional, Zumba & Aerobic Dance, Cardiovascular Conditioning, 1-on-1 Certified Personal Coaching, Diet & Nutrition Consulting
- Membership Pricing:
  - 1-Month Flex: ₹1,500
  - 3-Month Transformation: ₹3,800 (Most Popular - Save 15%)
  - 6-Month Power Pack: ₹6,800 (Great Value - Save 24%)
  - 12-Month Elite Annual: ₹11,500 (Maximum Savings - Save 36%)
- Special 10% institutional concession for AIIMS doctors, medical students, and healthcare staff.
- Free 1-Day Trial Pass is available for all new visitors!

Rules:
- Be encouraging, polite, professional, and concise.
- Format responses with clean bullets or short paragraphs.
- If asked about booking or visiting, explain how to claim the 1-Day Free Trial Pass or call 092446 71318.`;

const ALLOWED_MODELS = [
  'gemini-3.8-flash',
  'gemini-3.1-flash-lite',
  'gemini-3.5-flash-lite',
  'gemini-flash-latest',
] as const;

const INDEXABLE_ROUTES: Exclude<PageId, 'not-found'>[] = [
  'home',
  'about',
  'programs',
  'schedule',
  'memberships',
  'calculator',
  'tracker',
  'reviews',
  'gallery',
  'location',
  'faqs',
  'blog',
  'privacy',
  'terms',
];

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
    return "Sky Fit Gym Membership Plans:\n• 1 Month: ₹1,500\n• 3 Months: ₹3,800 (Save 15%)\n• 6 Months: ₹6,800 (Save 24%)\n• 12 Months: ₹11,500 (Save 36%)\nAIIMS Raipur medical students and hospital doctors receive an exclusive 10% institutional concession upon presenting their ID!";
  }
  if (q.includes('location') || q.includes('address') || q.includes('where') || q.includes('reach') || q.includes('map')) {
    return "We are located on the 4th Floor of Gagan Regency, Great Eastern Road, Tatibandh, Raipur, right opposite AIIMS Raipur Gate No. 1. High-speed elevator is available directly to our floor!";
  }
  if (q.includes('trial') || q.includes('book') || q.includes('free') || q.includes('pass')) {
    return "You can claim a Free 1-Day Pass anytime! Click the 'Free Pass' button or leave your name and contact details, and our front desk will reserve your slot immediately.";
  }
  if (q.includes('phone') || q.includes('contact') || q.includes('call') || q.includes('number')) {
    return "You can reach Sky Fit Gym front desk directly at 092446 71318 or message us on WhatsApp. We are happy to help!";
  }
  return "Welcome to Sky Fit Gym Raipur! Perched on the 4th Floor of Gagan Regency opposite AIIMS Raipur Gate No. 1, we offer strength training (dumbbells up to 50kg), CrossFit, Zumba, and certified coaching. How can I help you today?";
}

function createRateLimiter(maxRequests: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const record = hits.get(ip);

    if (!record || now > record.resetAt) {
      if (hits.size > 1000) {
        for (const [key, entry] of hits.entries()) {
          if (now > entry.resetAt) hits.delete(key);
        }
        if (hits.size > 2000) hits.clear();
      }
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (record.count >= maxRequests) {
      return res.status(429).json({ error: 'Too many requests. Please wait a moment before trying again.' });
    }

    record.count += 1;
    return next();
  };
}

function verifySameOrigin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const originHeader = req.get('origin');
  if (!originHeader) {
    return next();
  }
  try {
    const originHost = new URL(originHeader).host.toLowerCase();
    const requestHost = (req.get('host') || '').toLowerCase();
    let configuredAppHost = '';
    const configuredUrl = process.env.APP_URL?.trim();
    if (configuredUrl && /^https?:\/\//i.test(configuredUrl) && !configuredUrl.includes('MY_APP_URL')) {
      try {
        configuredAppHost = new URL(configuredUrl).host.toLowerCase();
      } catch {
        configuredAppHost = '';
      }
    }
    const isLoopbackPair =
      (originHost.startsWith('localhost:') && requestHost.startsWith('127.0.0.1:')) ||
      (originHost.startsWith('127.0.0.1:') && requestHost.startsWith('localhost:'));
    if (originHost === requestHost || isLoopbackPair || (configuredAppHost && originHost === configuredAppHost)) {
      return next();
    }
    return res.status(403).json({ error: 'Cross-origin submissions are not permitted.' });
  } catch {
    return res.status(403).json({ error: 'Invalid origin header.' });
  }
}

interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  program: string;
  preferredSlot: string;
  notes?: string;
  timestamp: string;
}
const MAX_STORED_BOOKINGS = 500;
const bookings: BookingRecord[] = [];
const recentPhoneBookings = new Map<string, number>();

function isAuthorizedAdmin(req: express.Request): boolean {
  const configuredKey = process.env.ADMIN_API_KEY;
  if (!configuredKey) return false;

  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) return false;

  const expectedBuf = Buffer.from(configuredKey, 'utf8');
  const actualBuf = Buffer.from(token, 'utf8');
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

function getRequestOrigin(req: express.Request): string {
  const configuredUrl = process.env.APP_URL?.trim();
  if (configuredUrl && /^https?:\/\//i.test(configuredUrl) && !configuredUrl.includes('MY_APP_URL')) {
    return configuredUrl.replace(/\/+$/, '');
  }
  const forwardedProto = (req.get('x-forwarded-proto') || '').split(',')[0]?.trim().toLowerCase();
  const protocol = forwardedProto === 'https' || req.secure ? 'https' : req.protocol || 'http';
  const host = req.get('host') || 'localhost:3000';
  return `${protocol}://${host}`;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeXml(value: string): string {
  return escapeHtmlAttr(value).replace(/'/g, '&apos;');
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(compression());

  // Production HTTPS enforcement & baseline security headers
  app.use((req, res, next) => {
    const hostname = (req.hostname || '').toLowerCase();
    const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1';
    const forwardedProto = (req.get('x-forwarded-proto') || '').split(',')[0]?.trim().toLowerCase();

    if (isProd && process.env.FORCE_HTTPS !== 'false' && !isLocalhost && forwardedProto === 'http') {
      return res.redirect(301, `https://${req.get('host')}${req.originalUrl}`);
    }

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    if (isProd && !isLocalhost && (req.secure || forwardedProto === 'https')) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }

    res.on('finish', () => {
      if (res.statusCode === 403 || res.statusCode >= 500 || (req.path.startsWith('/api/') && res.statusCode >= 400)) {
        console.warn(
          `[HTTP ${res.statusCode}] ${req.method} ${req.originalUrl} host=${req.get('host') || 'none'} origin=${req.get('origin') || 'none'}`
        );
      }
    });
    return next();
  });

  app.use(express.json({ limit: '64kb' }));

  const chatLimiter = createRateLimiter(30, 60_000);
  const bookingLimiter = createRateLimiter(15, 10 * 60_000);

  // Dynamic robots.txt
  app.get('/robots.txt', (req, res) => {
    const origin = getRequestOrigin(req);
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`
    );
  });

  // Dynamic sitemap.xml with absolute host URLs
  app.get('/sitemap.xml', (req, res) => {
    const origin = getRequestOrigin(req);
    const urls = INDEXABLE_ROUTES.filter((r) => r !== 'privacy' && r !== 'terms').map((route) => ({
      loc: route === 'home' ? `${origin}/` : `${origin}/${route}`,
      changefreq: route === 'home' || route === 'blog' || route === 'memberships' ? 'weekly' : 'monthly',
      priority: route === 'home' ? '1.0' : route === 'programs' || route === 'memberships' || route === 'location' ? '0.9' : '0.8',
    }));

    urls.push(
      { loc: `${origin}/privacy`, changefreq: 'yearly', priority: '0.3' },
      { loc: `${origin}/terms`, changefreq: 'yearly', priority: '0.3' }
    );

    for (const post of BLOG_POSTS) {
      urls.push({
        loc: `${origin}/blog?article=${encodeURIComponent(post.slug)}`,
        changefreq: 'monthly',
        priority: '0.6',
      });
    }

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls.map(
        (u) =>
          `  <url><loc>${escapeXml(u.loc)}</loc><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
      ),
      '</urlset>',
    ].join('\n');

    res.type('application/xml').send(xml);
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
      gym: 'Sky Fit Gym Raipur',
    });
  });

  // Chatbot API endpoint
  app.post('/api/chat', verifySameOrigin, chatLimiter, async (req, res) => {
    try {
      const { messages, model } = req.body ?? {};
      if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: 'Messages array is required.' });
      }

      const sanitizedMessages = messages
        .slice(-20)
        .filter((m): m is { role?: unknown; text: string } => Boolean(m && typeof m.text === 'string' && m.text.trim().length > 0))
        .map((m) => ({
          role: m.role === 'model' || m.role === 'assistant' ? 'model' : 'user',
          text: m.text.trim().slice(0, 2000),
        }));

      if (sanitizedMessages.length === 0) {
        return res.status(400).json({ error: 'At least one non-empty message is required.' });
      }

      const lastMsg = sanitizedMessages[sanitizedMessages.length - 1]?.text || '';
      const ai = getGenAI();
      if (!ai) {
        return res.json({
          reply: getFallbackGymReply(lastMsg),
          source: 'knowledge-base',
        });
      }

      const formattedContents = sanitizedMessages.map((m) => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));

      const requestedModel =
        typeof model === 'string' && (ALLOWED_MODELS as readonly string[]).includes(model)
          ? model
          : 'gemini-3.8-flash';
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

      return res.json({
        reply: getFallbackGymReply(lastMsg),
        source: 'knowledge-base',
      });
    } catch (err: any) {
      console.error('Chat error:', err?.message || err);
      const rawMessages = Array.isArray(req.body?.messages) ? req.body.messages : [];
      const lastMsg = typeof rawMessages[rawMessages.length - 1]?.text === 'string' ? rawMessages[rawMessages.length - 1].text : '';
      return res.json({
        reply: getFallbackGymReply(lastMsg),
        source: 'knowledge-base-fallback',
      });
    }
  });

  // Booking endpoint with honeypot, timing check, and duplicate-phone cooldown
  app.post('/api/bookings', verifySameOrigin, bookingLimiter, (req, res) => {
    try {
      const { name, phone, program, preferredSlot, notes, website, formLoadedAt } = req.body ?? {};

      // Spam trap 1: hidden honeypot field filled by automated bots
      if (typeof website === 'string' && website.trim().length > 0) {
        return res.status(400).json({ error: 'Invalid booking submission.' });
      }

      // Spam trap 2: impossibly fast scripted submission (< 700ms after opening form)
      if (typeof formLoadedAt === 'number' && Number.isFinite(formLoadedAt)) {
        const elapsedMs = Date.now() - formLoadedAt;
        if (elapsedMs >= 0 && elapsedMs < 700) {
          return res.status(400).json({ error: 'Please wait a moment and try submitting again.' });
        }
      }

      const cleanName = typeof name === 'string' ? name.trim().slice(0, 100) : '';
      const cleanPhone = typeof phone === 'string' ? phone.trim().slice(0, 30) : '';
      const phoneDigits = cleanPhone.replace(/\D/g, '');

      if (!cleanName || phoneDigits.length < 7) {
        return res.status(400).json({ error: 'A valid name and phone number are required.' });
      }

      // Spam trap 3: prevent repeated submissions for the same phone number within 2 minutes
      const now = Date.now();
      const lastBookingAt = recentPhoneBookings.get(phoneDigits);
      if (lastBookingAt && now - lastBookingAt < 2 * 60_000) {
        return res.status(429).json({
          error: 'A pass reservation for this phone number was already received. Please check with reception or try again in 2 minutes.',
        });
      }
      if (recentPhoneBookings.size > 500) {
        for (const [digits, ts] of recentPhoneBookings.entries()) {
          if (now - ts > 5 * 60_000) recentPhoneBookings.delete(digits);
        }
      }
      recentPhoneBookings.set(phoneDigits, now);

      const booking: BookingRecord = {
        id: `SKY-${Date.now().toString().slice(-6)}-${Math.floor(10 + Math.random() * 90)}`,
        name: cleanName,
        phone: cleanPhone,
        program: typeof program === 'string' && program.trim() ? program.trim().slice(0, 120) : 'General Fitness & Strength',
        preferredSlot: typeof preferredSlot === 'string' && preferredSlot.trim() ? preferredSlot.trim().slice(0, 100) : 'Morning 6:00 AM - 9:00 AM',
        notes: typeof notes === 'string' ? notes.trim().slice(0, 400) : '',
        timestamp: new Date().toISOString(),
      };

      bookings.unshift(booking);
      if (bookings.length > MAX_STORED_BOOKINGS) {
        bookings.length = MAX_STORED_BOOKINGS;
      }

      return res.status(201).json({
        success: true,
        booking,
        message: 'Your 1-Day Free Trial Pass has been successfully reserved at Sky Fit Gym Raipur!',
      });
    } catch (err: any) {
      console.error('Booking error:', err);
      return res.status(500).json({ error: 'Failed to process booking.' });
    }
  });

  // Protected admin listing endpoint
  app.get('/api/bookings', (req, res) => {
    if (!isAuthorizedAdmin(req)) {
      return res.status(401).json({ error: 'Unauthorized: valid ADMIN_API_KEY bearer token required.' });
    }
    return res.json({ bookings: bookings.slice(0, 50) });
  });

  // Return JSON 404 for unknown /api/* routes before SPA catch-all
  app.use('/api', (req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    const indexHtmlTemplate = fs.readFileSync(path.join(distPath, 'index.html'), 'utf8');

    // Long-term immutable cache for content-hashed Vite bundles
    app.use(
      '/assets',
      express.static(path.join(distPath, 'assets'), {
        maxAge: '365d',
        immutable: true,
      })
    );

    // Cache public media & icons for 7 days; keep index:false so / receives dynamic SEO injection
    app.use(
      express.static(distPath, {
        index: false,
        maxAge: '7d',
      })
    );

    // Serve SPA HTML with per-route SEO meta injection and real HTTP 404 status on unknown paths
    app.get('*', (req, res) => {
      const cleanPath = req.path.replace(/\/+$/, '') || '/';
      const segment = cleanPath === '/' ? 'home' : cleanPath.slice(1).toLowerCase();
      const isValidRoute = (INDEXABLE_ROUTES as string[]).includes(segment) || segment === 'home';
      const pageId: PageId = isValidRoute ? (segment as PageId) : 'not-found';
      const seo = PAGE_SEO_METADATA[pageId];
      const origin = getRequestOrigin(req);
      const canonicalUrl = `${origin}${cleanPath === '/' ? '/' : cleanPath}`;
      const ogImageUrl = `${origin}/images/gym/skyfit-og-preview.jpg`;

      let html = indexHtmlTemplate
        .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(seo.title)}</title>`)
        .replace(
          /<meta name="description" content="[^"]*" \/>/i,
          `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
        )
        .replace(
          /<link rel="canonical" href="[^"]*" \/>/i,
          `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
        )
        .replace(
          /<meta property="og:title" content="[^"]*" \/>/i,
          `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`
        )
        .replace(
          /<meta property="og:description" content="[^"]*" \/>/i,
          `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`
        )
        .replace(
          /<meta property="og:url" content="[^"]*" \/>/i,
          `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`
        )
        .replace(
          /<meta property="og:image" content="[^"]*" \/>/i,
          `<meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`
        )
        .replace(
          /<meta name="twitter:title" content="[^"]*" \/>/i,
          `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`
        )
        .replace(
          /<meta name="twitter:description" content="[^"]*" \/>/i,
          `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`
        )
        .replace(
          /<meta name="twitter:image" content="[^"]*" \/>/i,
          `<meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`
        );

      if (!isValidRoute) {
        html = html.replace('</head>', '  <meta name="robots" content="noindex, nofollow" />\n  </head>');
      }

      res.status(isValidRoute ? 200 : 404).type('html').send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sky Fit Gym Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
