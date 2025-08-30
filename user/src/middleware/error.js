export function errorHandler(err, _req, res, _next) {
console.error('[user] error:', err);
res.status(err.status || 500).json({ error: err.message || 'server_error' });
}