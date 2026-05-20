export default function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') return res.status(200).end();

    const { password } = req.body;
    if (password === 'cv2026') {
        return res.json({ success: true, token: Date.now() });
    }
    return res.status(401).json({ success: false, message: 'Falsches Passwort!' });
}