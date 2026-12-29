import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const PHOTOS_DIR = path.join(UPLOADS_DIR, 'photos');
const AUDIO_DIR = path.join(UPLOADS_DIR, 'audio');
const CONFIG_PATH = path.join(DATA_DIR, 'wedding-config.json');
const DB_PATH = path.join(DATA_DIR, 'wedding.db');
const SECRET_PATH = path.join(DATA_DIR, '.session-secret');

for (const dir of [DATA_DIR, UPLOADS_DIR, PHOTOS_DIR, AUDIO_DIR]) {
  fs.mkdirSync(dir, { recursive: true });
}

// Persistent HMAC secret for admin session cookies
function getSessionSecret() {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  if (fs.existsSync(SECRET_PATH)) {
    return fs.readFileSync(SECRET_PATH, 'utf8').trim();
  }
  const secret = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(SECRET_PATH, secret, { mode: 0o600 });
  return secret;
}

const SESSION_SECRET = getSessionSecret();
const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || 'DineshVaishnavi2027';
const SESSION_COOKIE_NAME = 'dv_admin_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

// Initialize SQLite database
const db = new DatabaseSync(DB_PATH);
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS rsvps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    guest_name TEXT NOT NULL,
    normalized_name TEXT NOT NULL,
    contact_number TEXT DEFAULT '',
    normalized_contact TEXT DEFAULT '',
    attending TEXT NOT NULL CHECK(attending IN ('yes', 'no')),
    guest_count INTEGER NOT NULL DEFAULT 1,
    message TEXT DEFAULT '',
    submission_token TEXT UNIQUE,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_rsvps_norm_name ON rsvps(normalized_name);
  CREATE INDEX IF NOT EXISTS idx_rsvps_norm_contact ON rsvps(normalized_contact);

  CREATE TABLE IF NOT EXISTS photos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT NOT NULL,
    original_name TEXT DEFAULT '',
    caption TEXT DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );
`);

function readConfig() {
  const raw = fs.readFileSync(CONFIG_PATH, 'utf8');
  return JSON.parse(raw);
}

function writeConfig(cfg) {
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2), 'utf8');
}

// Helpers
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.ogg': 'audio/ogg',
  '.ico': 'image/x-icon',
};

const ALLOWED_IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const ALLOWED_IMAGE_MIME = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const ALLOWED_AUDIO_EXT = new Set(['.mp3', '.wav', '.m4a', '.ogg']);
const ALLOWED_AUDIO_MIME = new Set([
  'audio/mpeg',
  'audio/mp3',
  'audio/wav',
  'audio/x-wav',
  'audio/wave',
  'audio/mp4',
  'audio/x-m4a',
  'audio/ogg',
]);

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(body);
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const cookies = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) cookies[key] = decodeURIComponent(val);
  }
  return cookies;
}

function signSession(payload) {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySession(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function isAdminAuthenticated(req) {
  const cookies = parseCookies(req);
  return Boolean(verifySession(cookies[SESSION_COOKIE_NAME]));
}

function safeComparePasscode(input) {
  if (typeof input !== 'string') return false;
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(ADMIN_PASSCODE).digest();
  return crypto.timingSafeEqual(a, b);
}

async function readJsonBody(req, maxBytes = 64 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) {
      throw Object.assign(new Error('Request body too large'), { statusCode: 413 });
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw.trim()) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw Object.assign(new Error('Invalid JSON payload'), { statusCode: 400 });
  }
}

async function readFormData(req, maxBytes = 20 * 1024 * 1024) {
  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > maxBytes) {
    throw Object.assign(new Error('Uploaded file exceeds maximum allowed size'), { statusCode: 413 });
  }
  const url = `http://localhost${req.url}`;
  const webReq = new Request(url, {
    method: req.method,
    headers: req.headers,
    body: Readable.toWeb(req),
    duplex: 'half',
  });
  return await webReq.formData();
}

function normalizeName(name) {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

function normalizeContact(contact) {
  return (contact || '').replace(/[^0-9+]/g, '').slice(-10);
}

function serveFileWithRange(req, res, filePath) {
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const stat = fs.statSync(filePath);
  if (!stat.isFile()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const total = stat.size;
  const range = req.headers.range;

  if (range) {
    const match = /bytes=(\d*)-(\d*)/.exec(range);
    if (match) {
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
      if (start >= total || start > end) {
        res.writeHead(416, { 'Content-Range': `bytes */${total}` });
        res.end();
        return;
      }
      const noStoreExts = new Set(['.html', '.css', '.js']);
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${total}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': contentType,
        'Cache-Control': noStoreExts.has(ext) ? 'no-store' : 'public, max-age=3600',
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }
  }

  const noStoreExts = new Set(['.html', '.css', '.js']);
  res.writeHead(200, {
    'Content-Length': total,
    'Accept-Ranges': 'bytes',
    'Content-Type': contentType,
    'Cache-Control': noStoreExts.has(ext) ? 'no-store' : 'public, max-age=3600',
  });
  fs.createReadStream(filePath).pipe(res);
}

function escapeCsv(val) {
  const s = String(val ?? '');
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;
  const method = req.method || 'GET';

  // Basic security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  try {
    // --- PUBLIC API ---
    if (pathname === '/api/health' && method === 'GET') {
      return sendJson(res, 200, { ok: true, time: new Date().toISOString() });
    }

    if (pathname === '/api/config' && method === 'GET') {
      const cfg = readConfig();
      const customAudioExists =
        cfg.music?.customFile && fs.existsSync(path.join(AUDIO_DIR, path.basename(cfg.music.customFile)));
      return sendJson(res, 200, {
        ...cfg,
        music: {
          title: cfg.music?.title || 'Carnatic Wedding Melody (Raga Mohanam)',
          audioUrl: customAudioExists
            ? `/uploads/audio/${encodeURIComponent(path.basename(cfg.music.customFile))}`
            : '/audio/wedding-melody.wav',
          youtubeUrl: customAudioExists ? null : cfg.music?.youtubeUrl || null,
          youtubeVideoId: customAudioExists ? null : cfg.music?.youtubeVideoId || null,
          isCustom: Boolean(customAudioExists),
        },
      });
    }

    if (pathname === '/api/photos' && method === 'GET') {
      const rows = db
        .prepare('SELECT id, filename, caption, sort_order, created_at FROM photos ORDER BY sort_order ASC, id DESC')
        .all();
      const photos = rows
        .filter((r) => fs.existsSync(path.join(PHOTOS_DIR, path.basename(r.filename))))
        .map((r) => ({
          id: r.id,
          url: `/uploads/photos/${encodeURIComponent(path.basename(r.filename))}`,
          caption: r.caption || '',
          createdAt: r.created_at,
        }));
      return sendJson(res, 200, { photos });
    }

    if (pathname === '/api/rsvp' && method === 'POST') {
      const body = await readJsonBody(req);
      const guestName = typeof body.guestName === 'string' ? body.guestName.trim() : '';
      const contactNumber = typeof body.contactNumber === 'string' ? body.contactNumber.trim() : '';
      const attendingRaw = typeof body.attending === 'string' ? body.attending.trim().toLowerCase() : '';
      const attending = attendingRaw === 'yes' ? 'yes' : attendingRaw === 'no' ? 'no' : '';
      const rawCount = Number(body.guestCount);
      const guestCount = attending === 'no' ? 0 : Number.isInteger(rawCount) ? rawCount : parseInt(body.guestCount, 10);
      const message = typeof body.message === 'string' ? body.message.trim().slice(0, 800) : '';
      const submissionToken =
        typeof body.submissionToken === 'string' && body.submissionToken.trim()
          ? body.submissionToken.trim().slice(0, 80)
          : crypto.randomUUID();
      const allowUpdate = Boolean(body.allowUpdate);

      if (!guestName || guestName.length < 2 || guestName.length > 100) {
        return sendJson(res, 400, { error: 'Please enter a valid guest name (2–100 characters).' });
      }
      if (!attending) {
        return sendJson(res, 400, { error: 'Please let us know whether you will attend.' });
      }
      if (attending === 'yes' && (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 25)) {
        return sendJson(res, 400, { error: 'Please enter a valid number of guests attending (1–25).' });
      }
      if (contactNumber) {
        const digits = contactNumber.replace(/\D/g, '');
        if (digits.length < 7 || digits.length > 15) {
          return sendJson(res, 400, { error: 'Contact number looks incomplete. Please enter a valid number or leave it blank.' });
        }
      }

      const normName = normalizeName(guestName);
      const normContact = normalizeContact(contactNumber);
      const now = new Date().toISOString();

      // Check idempotent submission token first
      const tokenMatch = db.prepare('SELECT id, guest_name, attending, guest_count FROM rsvps WHERE submission_token = ?').get(submissionToken);
      if (tokenMatch) {
        return sendJson(res, 200, {
          ok: true,
          duplicatePrevented: true,
          confirmation: {
            id: tokenMatch.id,
            guestName: tokenMatch.guest_name,
            attending: tokenMatch.attending,
            guestCount: tokenMatch.guest_count,
          },
        });
      }

      // Check for existing duplicate guest (same contact if provided, or exact same normalized name)
      let existing = null;
      if (normContact) {
        existing = db
          .prepare('SELECT id, guest_name, normalized_name, attending, guest_count FROM rsvps WHERE normalized_contact = ? AND normalized_name = ?')
          .get(normContact, normName);
      } else {
        existing = db
          .prepare("SELECT id, guest_name, normalized_name, attending, guest_count FROM rsvps WHERE normalized_name = ? AND normalized_contact = ''")
          .get(normName);
      }

      if (existing) {
        if (!allowUpdate) {
          return sendJson(res, 409, {
            code: 'DUPLICATE_RSVP',
            error: `We already have an RSVP recorded for "${existing.guest_name}". Would you like to update your existing response instead?`,
          });
        }
        db.prepare(
          `UPDATE rsvps
           SET guest_name = ?, contact_number = ?, normalized_contact = ?, attending = ?, guest_count = ?, message = ?, submission_token = ?, updated_at = ?
           WHERE id = ?`
        ).run(guestName, contactNumber, normContact, attending, guestCount, message, submissionToken, now, existing.id);

        return sendJson(res, 200, {
          ok: true,
          updated: true,
          confirmation: {
            id: existing.id,
            guestName,
            attending,
            guestCount,
            message,
            submittedAt: now,
          },
        });
      }

      const result = db
        .prepare(
          `INSERT INTO rsvps (guest_name, normalized_name, contact_number, normalized_contact, attending, guest_count, message, submission_token, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .run(guestName, normName, contactNumber, normContact, attending, guestCount, message, submissionToken, now, now);

      return sendJson(res, 201, {
        ok: true,
        confirmation: {
          id: Number(result.lastInsertRowid),
          guestName,
          attending,
          guestCount,
          message,
          submittedAt: now,
        },
      });
    }

    // --- ADMIN AUTH ---
    if (pathname === '/api/admin/session' && method === 'GET') {
      return sendJson(res, 200, { authenticated: isAdminAuthenticated(req) });
    }

    if (pathname === '/api/admin/login' && method === 'POST') {
      const body = await readJsonBody(req);
      if (!safeComparePasscode(body.passcode || '')) {
        return sendJson(res, 401, { error: 'Incorrect passcode. Please try again.' });
      }
      const token = signSession({ role: 'admin', exp: Date.now() + SESSION_TTL_MS });
      const cookie = `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${Math.floor(
        SESSION_TTL_MS / 1000
      )}`;
      return sendJson(res, 200, { ok: true, authenticated: true }, { 'Set-Cookie': cookie });
    }

    if (pathname === '/api/admin/logout' && method === 'POST') {
      const cookie = `${SESSION_COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`;
      return sendJson(res, 200, { ok: true }, { 'Set-Cookie': cookie });
    }

    // --- PROTECTED ADMIN ENDPOINTS ---
    if (pathname.startsWith('/api/admin/')) {
      if (!isAdminAuthenticated(req)) {
        return sendJson(res, 401, { error: 'Admin authentication required.' });
      }

      if (pathname === '/api/admin/rsvps' && method === 'GET') {
        const rows = db.prepare('SELECT id, guest_name, contact_number, attending, guest_count, message, created_at, updated_at FROM rsvps ORDER BY created_at DESC').all();
        const stats = rows.reduce(
          (acc, r) => {
            acc.totalResponses += 1;
            if (r.attending === 'yes') {
              acc.attendingResponses += 1;
              acc.totalGuestsAttending += Number(r.guest_count) || 0;
            } else {
              acc.declinedResponses += 1;
            }
            return acc;
          },
          { totalResponses: 0, attendingResponses: 0, declinedResponses: 0, totalGuestsAttending: 0 }
        );
        return sendJson(res, 200, { rsvps: rows, stats });
      }

      if (pathname === '/api/admin/rsvps.csv' && method === 'GET') {
        const rows = db.prepare('SELECT id, guest_name, contact_number, attending, guest_count, message, created_at FROM rsvps ORDER BY created_at DESC').all();
        const header = ['ID', 'Guest Name', 'Contact Number', 'Attending', 'Guest Count', 'Message', 'Submitted At'];
        const lines = [
          header.join(','),
          ...rows.map((r) =>
            [
              r.id,
              escapeCsv(r.guest_name),
              escapeCsv(r.contact_number),
              r.attending === 'yes' ? 'Yes' : 'No',
              r.guest_count,
              escapeCsv(r.message),
              escapeCsv(r.created_at),
            ].join(',')
          ),
        ];
        res.writeHead(200, {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="dinesh-vaishnavi-rsvps.csv"',
          'Cache-Control': 'no-store',
        });
        res.end(lines.join('\r\n'));
        return;
      }

      if (pathname.startsWith('/api/admin/rsvps/') && method === 'DELETE') {
        const id = parseInt(pathname.split('/').pop(), 10);
        if (!Number.isInteger(id)) return sendJson(res, 400, { error: 'Invalid RSVP ID.' });
        db.prepare('DELETE FROM rsvps WHERE id = ?').run(id);
        return sendJson(res, 200, { ok: true });
      }

      if (pathname === '/api/admin/config' && method === 'PUT') {
        const body = await readJsonBody(req);
        const cfg = readConfig();
        const editableFields = [
          'groomParents',
          'brideParents',
          'openingBlessing',
          'openingTagline',
          'openingInviteLine',
          'invitationMessage',
        ];
        for (const field of editableFields) {
          if (typeof body[field] === 'string' && body[field].trim()) {
            cfg[field] = body[field].trim().slice(0, 300);
          }
        }
        if (body.musicTitle && typeof body.musicTitle === 'string') {
          cfg.music = cfg.music || {};
          cfg.music.title = body.musicTitle.trim().slice(0, 120);
        }
        writeConfig(cfg);
        return sendJson(res, 200, { ok: true, config: cfg });
      }

      if (pathname === '/api/admin/photos' && method === 'POST') {
        const formData = await readFormData(req, 15 * 1024 * 1024);
        const file = formData.get('photo');
        const caption = String(formData.get('caption') || '').trim().slice(0, 180);

        if (!file || typeof file === 'string') {
          return sendJson(res, 400, { error: 'Please select an image file to upload.' });
        }
        const ext = path.extname(file.name || '').toLowerCase() || '.jpg';
        if (!ALLOWED_IMAGE_EXT.has(ext) || (file.type && !ALLOWED_IMAGE_MIME.has(file.type))) {
          return sendJson(res, 400, { error: 'Only JPG, PNG, WebP, or GIF images are allowed.' });
        }
        const buf = Buffer.from(await file.arrayBuffer());
        if (buf.length === 0 || buf.length > 12 * 1024 * 1024) {
          return sendJson(res, 400, { error: 'Image size must be between 1 byte and 12 MB.' });
        }

        const safeFilename = `moment-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
        fs.writeFileSync(path.join(PHOTOS_DIR, safeFilename), buf);

        const maxRow = db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS m FROM photos').get();
        const now = new Date().toISOString();
        const resInsert = db
          .prepare('INSERT INTO photos (filename, original_name, caption, sort_order, created_at) VALUES (?, ?, ?, ?, ?)')
          .run(safeFilename, (file.name || '').slice(0, 120), caption, (maxRow?.m || 0) + 1, now);

        return sendJson(res, 201, {
          ok: true,
          photo: {
            id: Number(resInsert.lastInsertRowid),
            url: `/uploads/photos/${encodeURIComponent(safeFilename)}`,
            caption,
            createdAt: now,
          },
        });
      }

      if (pathname.startsWith('/api/admin/photos/') && method === 'DELETE') {
        const id = parseInt(pathname.split('/').pop(), 10);
        if (!Number.isInteger(id)) return sendJson(res, 400, { error: 'Invalid photo ID.' });
        const row = db.prepare('SELECT filename FROM photos WHERE id = ?').get(id);
        if (row) {
          const target = path.join(PHOTOS_DIR, path.basename(row.filename));
          if (fs.existsSync(target)) fs.unlinkSync(target);
          db.prepare('DELETE FROM photos WHERE id = ?').run(id);
        }
        return sendJson(res, 200, { ok: true });
      }

      if (pathname.startsWith('/api/admin/photos/') && method === 'PATCH') {
        const id = parseInt(pathname.split('/').pop(), 10);
        if (!Number.isInteger(id)) return sendJson(res, 400, { error: 'Invalid photo ID.' });
        const body = await readJsonBody(req);
        const caption = typeof body.caption === 'string' ? body.caption.trim().slice(0, 180) : '';
        db.prepare('UPDATE photos SET caption = ? WHERE id = ?').run(caption, id);
        return sendJson(res, 200, { ok: true });
      }

      if (pathname === '/api/admin/music' && method === 'POST') {
        const formData = await readFormData(req, 20 * 1024 * 1024);
        const file = formData.get('audio');
        const title = String(formData.get('title') || '').trim().slice(0, 120);

        if (!file || typeof file === 'string') {
          return sendJson(res, 400, { error: 'Please select an MP3 or audio file to upload.' });
        }
        const ext = path.extname(file.name || '').toLowerCase();
        if (!ALLOWED_AUDIO_EXT.has(ext) || (file.type && !ALLOWED_AUDIO_MIME.has(file.type))) {
          return sendJson(res, 400, { error: 'Please upload a valid MP3, WAV, M4A, or OGG audio file.' });
        }
        const buf = Buffer.from(await file.arrayBuffer());
        if (buf.length === 0 || buf.length > 18 * 1024 * 1024) {
          return sendJson(res, 400, { error: 'Audio file must be under 18 MB.' });
        }

        const cfg = readConfig();
        if (cfg.music?.customFile) {
          const oldPath = path.join(AUDIO_DIR, path.basename(cfg.music.customFile));
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }

        const safeFilename = `wedding-music-${Date.now()}${ext}`;
        fs.writeFileSync(path.join(AUDIO_DIR, safeFilename), buf);

        cfg.music = {
          customFile: safeFilename,
          title: title || path.basename(file.name, ext) || 'Custom Wedding Melody',
        };
        writeConfig(cfg);
        return sendJson(res, 200, {
          ok: true,
          music: {
            title: cfg.music.title,
            audioUrl: `/uploads/audio/${encodeURIComponent(safeFilename)}`,
            isCustom: true,
          },
        });
      }

      if (pathname === '/api/admin/music' && method === 'DELETE') {
        const cfg = readConfig();
        if (cfg.music?.customFile) {
          const oldPath = path.join(AUDIO_DIR, path.basename(cfg.music.customFile));
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        cfg.music = {
          customFile: null,
          title: 'Carnatic Wedding Melody (Raga Mohanam)',
        };
        writeConfig(cfg);
        return sendJson(res, 200, { ok: true });
      }

      return sendJson(res, 404, { error: 'Admin endpoint not found.' });
    }

    // --- UPLOADED MEDIA SERVING ---
    if (pathname.startsWith('/uploads/photos/') && method === 'GET') {
      const file = path.basename(decodeURIComponent(pathname.slice('/uploads/photos/'.length)));
      return serveFileWithRange(req, res, path.join(PHOTOS_DIR, file));
    }

    if (pathname.startsWith('/uploads/audio/') && method === 'GET') {
      const file = path.basename(decodeURIComponent(pathname.slice('/uploads/audio/'.length)));
      return serveFileWithRange(req, res, path.join(AUDIO_DIR, file));
    }

    // --- STATIC & SPA ROUTES ---
    if (method === 'GET') {
      const spaRoutes = new Set(['/', '/rsvp', '/confirmed', '/admin']);
      if (spaRoutes.has(pathname)) {
        return serveFileWithRange(req, res, path.join(PUBLIC_DIR, 'index.html'));
      }

      const cleanRel = path.normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, '');
      const candidate = path.join(PUBLIC_DIR, cleanRel);
      if (candidate.startsWith(PUBLIC_DIR) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        return serveFileWithRange(req, res, candidate);
      }
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  } catch (err) {
    const status = err?.statusCode || 500;
    sendJson(res, status, { error: err?.message || 'Internal server error' });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Dinesh Weds Vaishnavi server running at http://localhost:${PORT}`);
});
