export function errorHandler(err, _req, res, _next) {
console.error('[tasks] error:', err);
res.status(err.status || 500).json({ error: err.message || 'server_error' });
}