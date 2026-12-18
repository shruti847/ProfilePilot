// ===========================================
// Multi-User | Generic Greeting: Hello, Intern
// Fixed: Score visible inside white box
// ============================================

const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user') || 'null');

// Redirect unauthenticated users to login page
if (!token && !window.location.pathname.includes('login.html')) {
    window.location.href = 'login.html';
}

// Get authentication headers
function getAuthHeaders() {
    return {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + localStorage.getItem('token')
    };
}

// Logout function
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('profilePilot');

    window.location.href = 'login.html';
}

// Collect profile form data
function getData() {
    return {
        name: document.getElementById('name').value,
        headline: document.getElementById('headline').value,
        contact: document.getElementById('contact').value,
        education: document.getElementById('education').value,

        skills: document.getElementById('skills').value
            .split(',')
            .map(s => s.trim())
            .filter(Boolean),

        projects: document.getElementById('projects').value,
        certs: document.getElementById('certs').value,
        interests: document.getElementById('interests').value,
        objective: document.getElementById('objective').value,

        show: {
            edu: document.getElementById('showEdu').checked,
            skills: document.getElementById('showSkills').checked,
            projects: document.getElementById('showProjects').checked,
            certs: document.getElementById('showCerts').checked
        }
    };
}

// Update portfolio preview
function updatePreview() {
    const d = getData();

    let h = `
        <h1 style="font-family:'Playfair Display',serif;font-size:32px;color:#0F2A44">
            ${d.name || 'Your Name'}
        </h1>

        <p style="color:#0E9F8A;font-weight:600">
            ${d.headline || 'Your Headline'}
        </p>

        <p style="font-size:13px;color:#64748B">
            ${d.contact || ''}
        </p>

        <p style="margin:10px 0;font-style:italic">
            ${d.objective || 'Your objective will appear here after you generate it.'}
        </p>
    `;

    // Education section
    if (d.show.edu) {
        h += `
            <h3 style="color:#0F2A44;margin-top:14px">
                EDUCATION
            </h3>

            <p>
                ${d.education.replace(/\n/g, '<br>') || 'Add your education'}
            </p>
        `;
    }

    // Skills section
    if (d.show.skills) {
        h += `
            <h3 style="color:#0F2A44;margin-top:14px">
                SKILLS
            </h3>

            <p>
                ${
                    d.skills.map(s => `<span class="chip">${s}</span>`).join('')
                    || 'Add your skills'
                }
            </p>
        `;
    }

    // Projects section
    if (d.show.projects) {
        h += `
            <h3 style="color:#0F2A44;margin-top:14px">
                PROJECTS
            </h3>

            <p>
                ${d.projects.replace(/\n/g, '<br>') || 'Add your projects'}
            </p>
        `;
    }

    // Certifications section
    if (d.show.certs) {
        h += `
            <h3 style="color:#0F2A44;margin-top:14px">
                CERTIFICATIONS
            </h3>

            <p>
                ${d.certs.replace(/\n/g, '<br>') || 'Add your certifications'}
            </p>
        `;
    }

    // Career interests section
    h += `
        <h3 style="color:#0F2A44;margin-top:14px">
            CAREER INTERESTS
        </h3>

        <p>${d.interests || ''}</p>
    `;

    const previewEl = document.getElementById('preview');

    if (previewEl) {
        previewEl.innerHTML = h;
    }
}

// Run internship skill matching
async function runMatch() {
    const d = getData();

    const res = await fetch('/api/match', {
        method: 'POST',
        headers: getAuthHeaders(),

        body: JSON.stringify({
            mySkills: d.skills,
            jobDescription: document.getElementById('jobDesc').value
        })
    });

    if (res.status === 401) {
        logout();
        return;
    }

    const r = await res.json();

    const color = r.score >= 80
        ? '#0E9F8A'
        : r.score >= 50
            ? '#F59E0B'
            : '#EF4444';

    // Display matching results
    document.getElementById('matchResult').innerHTML = `
        <div style="text-align:center;margin:14px 0">

            <div style="font-size:42px;font-weight:800;color:${color}">
                ${r.score}%
            </div>

            <b>${r.verdict}</b>

            <p class="small">
                ${r.matchedPoints}/${r.totalPoints} Points
            </p>

        </div>

        <p>
            <b>✅ Matched:</b>

            ${r.matched.map(s => `<span class="chip ok">${s}</span>`).join('')}
        </p>

        <p style="margin-top:8px">
            <b>❌ Missing:</b>

            ${
                r.missing.map(s => `<span class="chip bad">${s}</span>`).join('')
                || 'None'
            }
        </p>

        <p style="margin-top:10px">
            <b>💡 Recommended:</b><br>

            ${r.recommendations.map(x =>
                `• <b>${x.skill}</b>: ${x.course}`
            ).join('<br>')}
        </p>
    `;

    // Update hero card score
    // Score remains visible inside the white box

    const heroScore = document.getElementById('heroScore');
    const heroLabel = document.getElementById('heroScoreLabel');

    if (heroScore) {
        heroScore.innerText = r.score + '%';
    }

    if (heroLabel) {
        heroLabel.innerText = r.verdict;
    }

    const heroBar = document.getElementById('heroBar');

    if (heroBar) {
        heroBar.style.width = r.score + '%';
    }

    const heroMatchText = document.getElementById('heroMatchText');

    if (heroMatchText) {
        heroMatchText.innerText =
            `Matched: ${r.matched.join(', ') || 'None'} | Missing: ${r.missing.join(', ') || 'None'}`;
    }
}

// Generate AI-powered career objective
async function generateObjective() {
    const d = getData();

    const res = await fetch('/api/objective', {
        method: 'POST',
        headers: getAuthHeaders(),

        body: JSON.stringify({
            headline: d.headline,
            skills: d.skills,
            jobRole: document.getElementById('jobRole').value
        })
    });

    if (res.status === 401) {
        logout();
        return;
    }

    const r = await res.json();

    document.getElementById('objective').value = r.objective;

    updatePreview();
}

// Save user profile
async function saveProfile() {
    const d = getData();

    if (!d.name) {
        alert('Please enter your Full Name first');
        return;
    }

    const res = await fetch('/api/save-profile', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(d)
    });

    if (res.status === 401) {
        logout();
        return;
    }

    alert('Profile Saved Successfully!');
}

// Copy public portfolio link
function copyLink() {
    navigator.clipboard.writeText(
        window.location.origin + '/portfolio.html'
    );

    alert('Public Portfolio Link Copied!');
}

// Initialize application after DOM loads
window.addEventListener('DOMContentLoaded', async () => {

    // Display generic user greeting
    if (user) {
        const heroName = document.getElementById('heroName');
        const heroHeadline = document.getElementById('heroHeadline');

        if (heroName) {
            heroName.innerText = 'Hello, Intern 👋';
        }

        if (heroHeadline) {
            heroHeadline.innerText = 'Your portfolio is ready to build';
        }

        // Update navigation links
        const nav = document.getElementById('navLinks');

        if (nav) {
            nav.innerHTML = `
                <span style="font-size:14px">
                    Hello, <b>Intern</b>
                </span>

                <a href="portfolio.html">
                    My Portfolio
                </a>

                <button
                    onclick="logout()"
                    style="background:#EF4444;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer"
                >
                    Logout
                </button>
            `;
        }
    }

    // Fetch saved user profile
    try {
        const res = await fetch('/api/my-profile', {
            headers: getAuthHeaders()
        });

        const p = await res.json();

        if (p && p.name) {

            [
                'name',
                'headline',
                'contact',
                'education',
                'skills',
                'projects',
                'certs',
                'interests',
                'objective'
            ].forEach(id => {

                const el = document.getElementById(id);

                if (p[id] && el) {
                    el.value = Array.isArray(p[id])
                        ? p[id].join(', ')
                        : p[id];
                }
            });

            // Restore section visibility settings
            if (p.show) {
                document.getElementById('showEdu').checked =
                    p.show.edu !== false;

                document.getElementById('showSkills').checked =
                    p.show.skills !== false;

                document.getElementById('showProjects').checked =
                    p.show.projects !== false;

                document.getElementById('showCerts').checked =
                    p.show.certs !== false;
            }

            const heroHeadline = document.getElementById('heroHeadline');

            if (p.headline && heroHeadline) {
                heroHeadline.innerText = p.headline;
            }
        }

    } catch (e) {
        console.log('No saved profile yet');
    }

    // Initialize portfolio preview
    updatePreview();
});

// Initial preview update
updatePreview();