const express = require('express');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;
const SECRET = 'profilepilot-secret-shruti-2026-change-this';

// --- Helpers to read/write JSON files ---

function readFile(name, def) {
    try {
        return JSON.parse(fs.readFileSync(name));
    } catch (e) {
        return def;
    }
}

function writeFile(name, data) {
    fs.writeFileSync(name, JSON.stringify(data, null, 2));
}

// --- AUTH MIDDLEWARE: Check Token ---

function auth(req, res, next) {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Please login first' });
    }

    try {
        req.user = jwt.verify(token, SECRET);
        next();
    } catch (e) {
        return res.status(401).json({ error: 'Session expired, login again' });
    }
}

// --- SIGNUP ---

app.post('/api/signup', async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: 'All fields required' });
    }

    let users = readFile('users.json', []);

    if (users.find(u => u.email === email)) {
        return res.status(400).json({
            error: 'Email already registered. Please login.'
        });
    }

    const hashed = await bcrypt.hash(password, 10);

    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password: hashed,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    writeFile('users.json', users);

    const token = jwt.sign(
        { id: newUser.id, name, email },
        SECRET,
        { expiresIn: '7d' }
    );

    res.json({
        success: true,
        token,
        user: { name, email }
    });
});

// --- LOGIN ---

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;

    let users = readFile('users.json', []);

    const user = users.find(u => u.email === email);

    if (!user) {
        return res.status(400).json({
            error: 'User not found. Please signup first.'
        });
    }

    const ok = await bcrypt.compare(password, user.password);

    if (!ok) {
        return res.status(400).json({ error: 'Wrong password' });
    }

    const token = jwt.sign(
        { id: user.id, name: user.name, email: user.email },
        SECRET,
        { expiresIn: '7d' }
    );

    res.json({
        success: true,
        token,
        user: { name: user.name, email: user.email }
    });
});

// --- GET MY PROFILE (Protected) ---

app.get('/api/my-profile', auth, (req, res) => {
    let profiles = readFile('profiles.json', {});

    res.json(profiles[req.user.id] || {});
});

// --- SAVE MY PROFILE (Protected - Per User) ---

app.post('/api/save-profile', auth, (req, res) => {
    let profiles = readFile('profiles.json', {});

    profiles[req.user.id] = {
        ...req.body,
        email: req.user.email,
        updatedAt: new Date().toISOString()
    };

    writeFile('profiles.json', profiles);

    res.json({
        success: true,
        message: 'Profile saved for ' + req.user.name
    });
});

// --- SKILL MATCH (Protected) ---

const WEIGHTS = {
    'python': 3,
    'cybersecurity': 3,
    'networking': 3,
    'machine learning': 3,
    'linux': 2,
    'git': 2,
    'sql': 2,
    'aws': 2,
    'docker': 2,
    'cloud': 2,
    'siem': 2,
    'html': 1,
    'css': 1,
    'javascript': 1,
    'communication': 1
};

const RECS = {
    'aws': 'AWS Cloud Practitioner - AWS Skill Builder',
    'docker': 'Docker Essentials - IBM SkillsBuild',
    'siem': 'Splunk Fundamentals - TryHackMe',
    'sql': 'SQL - HackerRank',
    'machine learning': 'ML Specialization - Coursera'
};

app.post('/api/match', auth, (req, res) => {
    const { mySkills = [], jobDescription = '' } = req.body;

    const my = mySkills.map(s => s.toLowerCase().trim());
    const job = jobDescription.toLowerCase();

    let required = Object.keys(WEIGHTS).filter(s => job.includes(s));

    if (required.length === 0) {
        required = ['python', 'linux', 'cybersecurity'];
    }

    let total = 0;
    let mp = 0;
    let matched = [];
    let missing = [];

    required.forEach(s => {
        let w = WEIGHTS[s];

        total += w;

        if (my.some(m => m.includes(s) || s.includes(m))) {
            mp += w;
            matched.push(s);
        } else {
            missing.push(s);
        }
    });

    const score = Math.round((mp / total) * 100);

    res.json({
        score,
        matched,
        missing,
        totalPoints: total,
        matchedPoints: mp,
        recommendations: missing.map(s => ({
            skill: s,
            course: RECS[s] || `Learn ${s} - Coursera`
        })),
        verdict: score >= 80
            ? 'Excellent Match - Apply Now'
            : score >= 50
                ? 'Good Match - Upskill 1-2 Skills'
                : 'Skill Gap Found'
    });
});

// --- AI OBJECTIVE ---

app.post('/api/objective', auth, (req, res) => {
    const { headline, skills, jobRole } = req.body;

    res.json({
        objective: `Results-driven ${headline} with hands-on expertise in ${skills.slice(0, 3).join(', ')}. Seeking a ${jobRole || 'Intern'} role to apply technical skills, contribute to secure and scalable solutions, and continuously bridge skill gaps aligned with industry requirements.`
    });
});

// --- START SERVER ---

app.listen(PORT, () => {
    console.log(`ProfilePilot with Login running on http://localhost:${PORT}`);
});