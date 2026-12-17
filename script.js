/**
 * ==========================================================================
 * ANANYA GOURISHETTY — PORTFOLIO CLIENT JAVASCRIPT
 * Fully Static Architecture (Zero runtime dependencies, 100% S3 Compatible)
 * ==========================================================================
 */

// ==========================================================================
// PERSONAL LINKS — EDIT THESE
// Add your real URLs here when ready. If left empty (""), the corresponding
// button or icon will be automatically hidden so no broken links are shown.
// ==========================================================================
const profileLinks = {
    // Contact Information (from resume & LinkedIn)
    email: "ananyagourishetty2@gmail.com",
    linkedin: "https://www.linkedin.com/in/ananya-gourishetty-313062352/",
    github: "https://github.com/Ananya-ghub",
    
    // Personal Site & Local Resume PDF
    website: "", // e.g. "https://ananyagourishetty.com"
    resume: "assets/Ananya_Gourishetty_Resume.pdf",

    // Future Profiles (will automatically display once populated)
    kaggle: "",
    leetcode: "",
    hackerrank: "",
    medium: "",
    scholar: ""
};

// ==========================================================================
// PROJECT LINKS — EDIT THESE
// Provide repository or live deployment links for individual projects.
// If empty, the buttons remain hidden gracefully.
// ==========================================================================
const projectLinks = {
    riskManagement: {
        github: "", // e.g. "https://github.com/Ananya-ghub/Advanced-Equity-Portfolio-Risk-Management"
        demo: "",   // e.g. "https://ananya-equity-risk.streamlit.app"
        docs: ""
    },
    electronicShop: {
        github: "", // e.g. "https://github.com/Ananya-ghub/Electronic-Shop-Management-System"
        demo: "",
        docs: ""
    },
    tradingSimulator: {
        github: "", // e.g. "https://github.com/Ananya-ghub/Trading-Strategy-Simulator"
        demo: "",
        docs: ""
    }
};

/* --------------------------------------------------------------------------
   Initialization on DOM Content Loaded
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    initDynamicLinks();
    initHeroCanvas();
    initNavigation();
    initScrollSpy();
    initContactForm();
    initImageFallbacks();
    initFooterYear();
});

/* --------------------------------------------------------------------------
   1. Dynamic Profile & Project Links Manager
   -------------------------------------------------------------------------- */
function initDynamicLinks() {
    // 1A. Hero Social Links Bar
    const heroSocialContainer = document.getElementById('heroSocialLinks');
    if (heroSocialContainer) {
        heroSocialContainer.innerHTML = ''; // Clear initial state

        // Standard profile definitions with inline SVGs
        const socialDefinitions = [
            {
                key: 'github',
                title: 'GitHub Profile',
                label: 'Visit Ananya\'s GitHub profile',
                url: profileLinks.github,
                svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>'
            },
            {
                key: 'linkedin',
                title: 'LinkedIn Profile',
                label: 'Connect with Ananya on LinkedIn',
                url: profileLinks.linkedin,
                svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>'
            },
            {
                key: 'email',
                title: 'Send Email',
                label: 'Send an email to Ananya',
                url: profileLinks.email ? `mailto:${profileLinks.email}` : '',
                svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>'
            },
            {
                key: 'kaggle',
                title: 'Kaggle Profile',
                label: 'View Kaggle profile',
                url: profileLinks.kaggle,
                svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v16"></path><path d="M18 4l-9 8 9 8"></path><path d="M12 12l8 8"></path></svg>'
            },
            {
                key: 'leetcode',
                title: 'LeetCode Profile',
                label: 'View LeetCode profile',
                url: profileLinks.leetcode,
                svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>'
            },
            {
                key: 'website',
                title: 'Personal Website',
                label: 'Visit personal website',
                url: profileLinks.website,
                svg: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>'
            }
        ];

        socialDefinitions.forEach(item => {
            if (item.url && item.url.trim() !== '') {
                const linkEl = document.createElement('a');
                linkEl.href = item.url;
                linkEl.className = 'social-icon-btn';
                linkEl.setAttribute('aria-label', item.label);
                linkEl.setAttribute('title', item.title);
                if (!item.url.startsWith('mailto:')) {
                    linkEl.setAttribute('target', '_blank');
                    linkEl.setAttribute('rel', 'noopener noreferrer');
                }
                linkEl.innerHTML = item.svg;
                heroSocialContainer.appendChild(linkEl);
            }
        });
    }

    // 1B. Resume Buttons Visibility
    const navResume = document.getElementById('navResumeBtn');
    const heroResume = document.getElementById('heroResumeBtn');
    const contactResume = document.getElementById('contactResumeBtn');
    const contactResumeBox = document.getElementById('contactResumeBox');

    if (profileLinks.resume && profileLinks.resume.trim() !== '') {
        if (navResume) navResume.href = profileLinks.resume;
        if (heroResume) heroResume.href = profileLinks.resume;
        if (contactResume) contactResume.href = profileLinks.resume;
    } else {
        if (navResume) navResume.style.display = 'none';
        if (heroResume) heroResume.style.display = 'none';
        if (contactResumeBox) contactResumeBox.style.display = 'none';
    }

    // 1C. Project Action Buttons
    setupProjectActionButtons('riskManagement', 'actions-riskManagement', 'Advanced Equity Risk Management');
    setupProjectActionButtons('electronicShop', 'actions-electronicShop', 'Electronic Shop Management System');
    setupProjectActionButtons('tradingSimulator', 'actions-tradingSimulator', 'Trading Strategy Simulator');

    // 1D. Contact Items List
    const contactList = document.getElementById('contactItemsList');
    if (contactList) {
        contactList.innerHTML = '';

        if (profileLinks.email && profileLinks.email.trim() !== '') {
            contactList.appendChild(createContactItem(
                `mailto:${profileLinks.email}`,
                'Email Address',
                profileLinks.email,
                '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>',
                false
            ));
        }

        if (profileLinks.linkedin && profileLinks.linkedin.trim() !== '') {
            contactList.appendChild(createContactItem(
                profileLinks.linkedin,
                'LinkedIn Profile',
                'linkedin.com/in/ananya-gourishetty',
                '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
                true
            ));
        }

        if (profileLinks.github && profileLinks.github.trim() !== '') {
            contactList.appendChild(createContactItem(
                profileLinks.github,
                'GitHub Profile',
                'github.com/Ananya-ghub',
                '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>',
                true
            ));
        }
    }
}

/**
 * Creates dynamic project buttons (GitHub, Live Demo, Docs).
 * Only renders buttons when the URL is explicitly present.
 */
function setupProjectActionButtons(projectKey, containerId, projectName) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    const config = projectLinks[projectKey];
    if (!config) return;

    let hasAnyLink = false;

    if (config.github && config.github.trim() !== '') {
        hasAnyLink = true;
        const btn = document.createElement('a');
        btn.href = config.github;
        btn.target = '_blank';
        btn.rel = 'noopener noreferrer';
        btn.className = 'btn btn-outline btn-sm';
        btn.setAttribute('aria-label', `View ${projectName} GitHub repository`);
        btn.innerHTML = `
            <svg class="btn-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
            <span>GitHub Repository</span>
        `;
        container.appendChild(btn);
    }

    if (config.demo && config.demo.trim() !== '') {
        hasAnyLink = true;
        const btn = document.createElement('a');
        btn.href = config.demo;
        btn.target = '_blank';
        btn.rel = 'noopener noreferrer';
        btn.className = 'btn btn-primary btn-sm';
        btn.setAttribute('aria-label', `Launch ${projectName} Live Demo`);
        btn.innerHTML = `
            <span>Live Demo</span>
            <svg class="btn-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
        `;
        container.appendChild(btn);
    }

    if (config.docs && config.docs.trim() !== '') {
        hasAnyLink = true;
        const btn = document.createElement('a');
        btn.href = config.docs;
        btn.target = '_blank';
        btn.rel = 'noopener noreferrer';
        btn.className = 'btn btn-secondary btn-sm';
        btn.setAttribute('aria-label', `Read ${projectName} Documentation`);
        btn.innerHTML = `<span>Documentation</span>`;
        container.appendChild(btn);
    }

    // If no links are provided yet, display a subtle technical status pill
    if (!hasAnyLink) {
        const placeholder = document.createElement('span');
        placeholder.className = 'tag-pill';
        placeholder.style.fontSize = '0.75rem';
        placeholder.innerHTML = `
            <svg class="tag-icon" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            Source Code Available Upon Request
        `;
        container.appendChild(placeholder);
    }
}

function createContactItem(href, label, val, iconSvg, isExternal) {
    const a = document.createElement('a');
    a.href = href;
    a.className = 'contact-item-link';
    if (isExternal) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
    }
    a.innerHTML = `
        <div class="contact-item-icon">${iconSvg}</div>
        <div class="contact-item-details">
            <span class="contact-item-label">${label}</span>
            <span class="contact-item-val">${val}</span>
        </div>
    `;
    return a;
}

/* --------------------------------------------------------------------------
   2. Quantitative Finance Hero Background Canvas
   Simulates subtle stochastic Brownian walks, geometric data grids & volatility waves
   -------------------------------------------------------------------------- */
function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Check user preference for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        // Draw one static subtle grid and stop
        drawStaticGrid(canvas, ctx);
        return;
    }

    let width, height;
    let animationFrameId;

    function resizeCanvas() {
        width = canvas.parentElement.offsetWidth;
        height = canvas.parentElement.offsetHeight;
        canvas.width = width;
        canvas.height = height;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // Geometric data particles & financial paths
    const particleCount = Math.min(Math.floor(width / 35), 45);
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5 + 0.8,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            alpha: Math.random() * 0.5 + 0.2
        });
    }

    // Stochastic time series curves (simulating market walks)
    let step = 0;

    function render() {
        ctx.clearRect(0, 0, width, height);

        // 1. Draw subtle coordinate grid
        const gridSize = 60;
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.035)';
        ctx.lineWidth = 1;

        ctx.beginPath();
        for (let x = 0; x < width; x += gridSize) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
        }
        for (let y = 0; y < height; y += gridSize) {
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
        }
        ctx.stroke();

        // 2. Draw quantitative floating nodes
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha})`;
            ctx.fill();

            // Connect nearby nodes
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 100) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 * (1 - dist / 100)})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        // 3. Subtle harmonic volatility sine wave along bottom
        step += 0.015;
        const waveY = height * 0.75;
        ctx.beginPath();
        ctx.moveTo(0, waveY);

        for (let x = 0; x < width; x += 8) {
            const y = waveY + Math.sin(x * 0.006 + step) * 22 + Math.cos(x * 0.012 - step * 0.8) * 14;
            ctx.lineTo(x, y);
        }

        ctx.strokeStyle = 'rgba(16, 185, 129, 0.18)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        animationFrameId = requestAnimationFrame(render);
    }

    render();

    // Pause animation when hero is off-screen to conserve CPU / battery
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (!animationFrameId) render();
            } else {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
            }
        });
    }, { threshold: 0.1 });

    const heroSection = document.getElementById('hero');
    if (heroSection) observer.observe(heroSection);
}

function drawStaticGrid(canvas, ctx) {
    const width = canvas.parentElement.offsetWidth;
    const height = canvas.parentElement.offsetHeight;
    canvas.width = width;
    canvas.height = height;

    const gridSize = 60;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.04)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
    }
    for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
    }
    ctx.stroke();
}

/* --------------------------------------------------------------------------
   3. Navigation & Mobile Drawer Handler
   -------------------------------------------------------------------------- */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky header shadow on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });

    // Mobile menu toggle
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
            mobileToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('open');
            document.body.style.overflow = isExpanded ? '' : 'hidden';
        });

        // Close mobile menu when clicking any nav link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('open')) {
                    mobileToggle.setAttribute('aria-expanded', 'false');
                    navMenu.classList.remove('open');
                    document.body.style.overflow = '';
                }
            });
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                mobileToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('open');
                document.body.style.overflow = '';
                mobileToggle.focus();
            }
        });
    }
}

/* --------------------------------------------------------------------------
   4. ScrollSpy: Highlight Active Navigation Section
   -------------------------------------------------------------------------- */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });
}

/* --------------------------------------------------------------------------
   5. Static Contact Form Handler (Direct mailto: composition)
   -------------------------------------------------------------------------- */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('formName');
        const subjectInput = document.getElementById('formSubject');
        const messageInput = document.getElementById('formMessage');

        const senderName = nameInput ? nameInput.value.trim() : '';
        const rawSubject = subjectInput ? subjectInput.value.trim() : 'Portfolio Contact';
        const rawMessage = messageInput ? messageInput.value.trim() : '';

        const recipient = profileLinks.email || 'ananyagourishetty2@gmail.com';
        const subject = encodeURIComponent(`[Portfolio Contact] ${rawSubject}`);
        const body = encodeURIComponent(`Name: ${senderName}\n\nMessage:\n${rawMessage}\n\n--\nSent from Ananya Gourishetty's Portfolio`);

        // Launch mail client
        window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
}

/* --------------------------------------------------------------------------
   6. Image Fallback Management
   -------------------------------------------------------------------------- */
function initImageFallbacks() {
    // Profile Image error listener
    const profileImg = document.getElementById('profileImage');
    const profileFallback = document.getElementById('profileFallback');

    if (profileImg && profileFallback) {
        profileImg.addEventListener('error', () => {
            profileImg.style.display = 'none';
            profileFallback.style.display = 'flex';
        });
    }

    // Project Images error listeners
    const projectImgs = document.querySelectorAll('.project-img');
    projectImgs.forEach(img => {
        img.addEventListener('error', () => {
            img.style.display = 'none';
            const fallback = img.nextElementSibling;
            if (fallback && fallback.classList.contains('project-image-fallback')) {
                fallback.style.display = 'flex';
            }
        });
    });
}

/* --------------------------------------------------------------------------
   7. Dynamic Footer Year
   -------------------------------------------------------------------------- */
function initFooterYear() {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}
