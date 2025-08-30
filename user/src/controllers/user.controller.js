import bcrypt from 'bcrypt'


import User from '../models/user.model.js'
import { sign,verify as verifyJWT } from '../utils/jwt.js'


export async function register(req, res) {
const { email, name, password } = req.body;
if (!email || !password) return res.status(400).json({ error: 'email_password_required' });
const exists = await User.findOne({ email });
if (exists) return res.status(409).json({ error: 'email_taken' });
const passwordHash = await bcrypt.hash(password, 10);
const user = await User.create({ email, name, passwordHash, tasks: [] });
const token = sign(user._id.toString());
res.json({ token, user: { id: user._id, email, name: user.name, tasks: user.tasks } });
}




export async function login(req, res) {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(401).json({ error: 'invalid_credentials' });
const ok = await bcrypt.compare(password, user.passwordHash);
if (!ok) return res.status(401).json({ error: 'invalid_credentials' });
const token = sign(user._id.toString());
res.cookie('token',token).json({ token, user: { id: user._id, email: user.email, name: user.name, tasks: user.tasks } });
}

export async function me(req, res) {
const hdr = req.headers.authorization || '';
const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : '';
try {
const { sub } = verifyJWT(token);
const u = await User.findById(sub).lean();
if (!u) return res.status(404).json({ error: 'not_found' });
res.json({ user: { id: u._id, email: u.email, name: u.name, tasks: u.tasks } });
} catch { res.status(401).json({ error: 'unauthorized' }); }
}