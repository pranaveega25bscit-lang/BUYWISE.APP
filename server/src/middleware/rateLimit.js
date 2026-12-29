const attempts = new Map();

function rateLimit(max = 15, windowMs = 15 * 60 * 1000) {
  return (req, res, next) => {
    const key = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    let entry = attempts.get(key);
    if (!entry || now - entry.start > windowMs) entry = { start: now, count: 0 };
    entry.count++;
    attempts.set(key, entry);
    if (entry.count > max) return res.status(429).json({ message: 'Too many requests, please try again later' });
    next();
  };
}

setInterval(() => {
  const now = Date.now();
  for (const [k, v] of attempts.entries()) if (now - v.start > 15 * 60 * 1000) attempts.delete(k);
}, 5 * 60 * 1000).unref();

module.exports = rateLimit;
