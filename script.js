const syllabusData = {
        'DCA Python': [
                { day: 'DAY 1', topic: '<b>WINDOWS</b> - Computer Fundamentals - Introduction to OS/GUI - Paint Brush' },
                { day: 'DAY 2', topic: 'Notepad - Right Click Properties - Control Panel' },
                { day: 'DAY 3', topic: 'Wordpad - Windows Explorer' },
                { day: 'DAY 4', topic: '<b>MS-WORD</b> - Home Tab - Clipboard - Paragraph - Font Styles - Editing' },
                { day: 'DAY 5', topic: 'Insert Tab - Pages - Tables - Illustration - Links - Header & Footer - Text - Symbols' },
                { day: 'DAY 6', topic: 'Page Layout - Themes - Page Setup - Page Background - Paragraph - Arrange' },
                { day: 'DAY 7', topic: 'References - Table of Contents - Footnotes - Endnotes - Citations & Bibliography - Captions - Index' },
                { day: 'DAY 8', topic: 'Mailings - Letters and Envelopes - Mail Merge - Insert fields - Preview Results' },
                { day: 'DAY 9', topic: 'Review - Track Changes - Comment - Spelling & Grammar - Protect Document - View Tab - Document Views - Window Arrangements - Zoom Levels' },
                { day: 'DAY 10', topic: 'Macros' },
                { day: 'DAY 11', topic: 'Doubt Session' },
                { day: 'DAY 12', topic: 'Practical & Theory Exam' },
                { day: 'DAY 13', topic: '<b>MS-EXCEL</b> - Home Tab - Cell Formatting - Styles - Cell Editing - Font Setting - Insert Tab - Table - Illustrations - Introduction to Basic Formulas' },
                { day: 'DAY 14', topic: 'Insert Tab - Pivot Table - Charts - Hyperlinks - Text Functions - Date & Time Functions' },
                { day: 'DAY 15', topic: 'Page Layout Tab - Themes - Page Setup - Sheet Options - Arrange options - Data Tab - Import from Access - Data Sorting - Filter - Auto & Advance Filter - Data Tools - Outline' },
                { day: 'DAY 16', topic: 'Review Tab - Proofing - Comments - Protect Sheet & Workbook - Sharing - Track Changes - View Tab - Workbook Views - Window Arrangements - Math & Trig Functions' },
                { day: 'DAY 17', topic: 'Formulas Tab - Functions (Statistical, Logical, Lookup) - Names - Formula Auditing - Calculations' },
                { day: 'DAY 18', topic: 'Doubt Session' },
                { day: 'DAY 19', topic: 'Practical & Theory Exam' },
                { day: 'DAY 20', topic: '<b>MS-POWER POINT</b> - Introduction - Home Tab - Insert Tab - Design - Transition - Animation - Slide Show - Presentation - Slide Design - Format Background - Rehearse Timing - Custom Slide Show' },
                { day: 'DAY 21', topic: '<b>INTERNET</b> - Mail ID Creation - Send and Receive Mails - WhatsApp Web - Chatting - Locating Information - Downloading - Basics of Networking - ISP - DNS - IP - Optical Fibres - Surfing - Search Engines - Wi-Fi' },
                { day: 'DAY 22', topic: '<b>CHATGPT</b> - Intro to AI - History - Features - GPT Model - Prompt Engineering - Automate Tasks - Gain Insights - Integrating with Tools like Excel - Future of AI - Scope of AI - Job Roles - GPT Store - Open AI - Latest Updates' },
                { day: 'DAY 23', topic: '<b>PYTHON</b> - Introduction to Python - History - Features - Working with Python - Basic Syntax - Variable and Data Types - Operator and Expressions' },
                { day: 'DAY 24', topic: 'Conditional Statements - If - If-else - Nested if-else - Looping - For - While - Nested loops - Control Statements - Break - Continue - Pass' },
                { day: 'DAY 25', topic: 'Functions - Types of functions - Function Arguments - Anonymous functions - Global and local variables' },
                { day: 'DAY 26', topic: 'Modules - Importing module - Math module - Random module - Packages' },
                { day: 'DAY 27', topic: 'String Manipulation - Accessing Strings - Basic Operation - String slicing' },
                { day: 'DAY 28', topic: 'Lists - Introduction - Accessing list - Operations - Working with lists' },
                { day: 'DAY 29', topic: 'Tuple - Introduction - Accessing tuples - Operations' }
        ],
        'HDCA Programming': [
                { day: 'DAY 1-10', topic: 'Windows, MS-Office & Internet Fundamentals' },
                { day: 'DAY 11-20', topic: 'HTML5 & CSS3 Web Designing' },
                { day: 'DAY 21-30', topic: 'C & C++ Programming Basics' },
                { day: 'DAY 31-40', topic: 'Python Programming Core' },
                { day: 'DAY 41-45', topic: 'Projects & Certification' }
        ]
};

function openSyllabus(course) {
        const modal = document.getElementById('syllabusModal');
        const title = document.getElementById('modalCourseTitle');
        const tbody = document.getElementById('modalTableBody');
        const data = syllabusData[course] || [];

        title.innerHTML = course.includes('Python') ? course.replace('Python', '<em>Python</em>') : course;
        tbody.innerHTML = data.map(item => `
    <tr>
      <td class="theory-day">${item.day}</td>
      <td class="theory-topic">${item.topic}</td>
    </tr>
  `).join('');

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
}

function closeModal() {
        const modal = document.getElementById('syllabusModal');
        modal.classList.remove('active');
        document.body.style.overflow = '';
}

// Close on overlay click
document.getElementById('syllabusModal').addEventListener('click', (e) => {
        if (e.target.id === 'syllabusModal') closeModal();
});

const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                        setTimeout(() => entry.target.classList.add('up'), i * 100);
                        obs.unobserve(entry.target);
                }
        });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// EmailJS Form Submission with inline feedback
const enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) {
        enquiryForm.addEventListener('submit', function (event) {
                event.preventDefault();

                const btn = document.getElementById('submitBtn');
                const originalText = btn.innerHTML;
                btn.innerHTML = 'Sending…';
                btn.disabled = true;

                const oldMsg = document.getElementById('formFeedback');
                if (oldMsg) oldMsg.remove();

                const templateParams = {
                        name: document.getElementById('fullname').value,
                        email: document.getElementById('email_id').value,
                        title: document.getElementById('course').value,
                        message: document.getElementById('message').value + "\n\nPhone: " + document.getElementById('mobile').value
                };

                const serviceID = 'service_fvulr2v';
                const templateID = 'template_c6y5s5b';

                function showFeedback(text, success) {
                        const msg = document.createElement('div');
                        msg.id = 'formFeedback';
                        msg.style.cssText = 'margin-top:16px;padding:14px 20px;border-radius:10px;font-weight:600;font-size:14px;text-align:center;' +
                                (success
                                        ? 'background:#d1fae5;color:#065f46;border:1px solid #6ee7b7;'
                                        : 'background:#fee2e2;color:#991b1b;border:1px solid #fca5a5;');
                        msg.innerHTML = text;
                        enquiryForm.appendChild(msg);
                }

                emailjs.send(serviceID, templateID, templateParams)
                        .then(() => {
                                showFeedback('✅ Thank you! Your enquiry has been sent. CSC Walajapet will contact you soon.', true);
                                enquiryForm.reset();
                                btn.innerHTML = originalText;
                                btn.disabled = false;
                        }, (err) => {
                                console.error('Failed to send email:', err);
                                showFeedback('❌ Something went wrong. Please try again or call us at <a href="tel:9003803703" style="color:#991b1b;font-weight:800;">9003803703</a>.', false);
                                btn.innerHTML = originalText;
                                btn.disabled = false;
                        });
        });
}

// New Year 2027 One-Day Mega Offer Countdown (Target: Jan 1, 2027 23:59:59 IST)
function startNewYear2027Countdown() {
        const offerStart = new Date('2027-01-01T00:00:00+05:30').getTime();
        const offerEnd = new Date('2027-01-01T23:59:59+05:30').getTime();

        function updateCD() {
                const now = Date.now();
                const labelEl = document.getElementById('cd-label');
                const dEl = document.getElementById('cd-days');
                const hEl = document.getElementById('cd-hrs');
                const mEl = document.getElementById('cd-min');
                const sEl = document.getElementById('cd-sec');
                const modalCdEl = document.getElementById('modal-cd-text');

                if (!labelEl || !dEl || !hEl || !mEl || !sEl) return;

                let diff = Math.max(0, Math.floor((offerEnd - now) / 1000));
                if (diff <= 0) {
                        labelEl.innerText = 'JAN 1 OFFER ENDED — CALL FOR 2027 OFFERS';
                        dEl.innerText = '00';
                        hEl.innerText = '00';
                        mEl.innerText = '00';
                        sEl.innerText = '00';
                        if (modalCdEl) modalCdEl.innerText = '📞 One-day offer ended — Call 9003803703 for latest 2027 offers!';
                        return;
                }

                const days = Math.floor(diff / 86400);
                const hours = Math.floor((diff % 86400) / 3600);
                const minutes = Math.floor((diff % 3600) / 60);
                const seconds = diff % 60;

                const dd = String(days).padStart(2, '0');
                const hh = String(hours).padStart(2, '0');
                const mm = String(minutes).padStart(2, '0');
                const ss = String(seconds).padStart(2, '0');

                if (now >= offerStart) {
                        labelEl.innerText = '🔥 LIVE TODAY! ENDS IN:';
                        if (modalCdEl) modalCdEl.innerText = `🔥 LIVE NOW! Ends in ${hh}h : ${mm}m : ${ss}s (Jan 1 midnight)`;
                } else {
                        labelEl.innerText = '⏳ OFFER ENDS JAN 1, 2027:';
                        if (modalCdEl) modalCdEl.innerText = `⏳ Ends Jan 1, 2027 midnight — ${dd}d : ${hh}h : ${mm}m : ${ss}s left`;
                }

                dEl.innerText = dd;
                hEl.innerText = hh;
                mEl.innerText = mm;
                sEl.innerText = ss;
        }

        updateCD();
        setInterval(updateCD, 1000);
}

// Lightbox gallery collection (posters + real 2027 campus photos)
const lightboxGallery = [
        { src: 'assets/newyear_2027_offer_en.jpg', caption: 'New Year One-Day Mega Offer 2027 (English Poster)' },
        { src: 'assets/newyear_2027_offer_ta.jpg', caption: 'புத்தாண்டு ஒரு நாள் சிறப்பு சலுகை 2027 (தமிழ்)' },
        { src: 'assets/newyear_2027_flyer_front.jpg', caption: 'CSC New Year Mega Offer 2027 Flyer' },
        { src: 'assets/newyear_2027_flyer_courses.jpg', caption: 'Official 12 Courses • New Year Mega Offer 2027' },
        { src: 'assets/center_front_wide_2027.jpg', caption: 'CSC Computer Software College — Walajapet Entrance' },
        { src: 'assets/center_lab_2027.jpg', caption: 'Air-Conditioned 1:1 Computer Lab' },
        { src: 'assets/center_classroom_2027.jpg', caption: 'Smart Classroom Training Session' },
        { src: 'assets/center_practical_2027.jpg', caption: 'Hands-on Practical Session' },
        { src: 'assets/center_reception_2027.jpg', caption: 'Front Office & Admission Enquiry Desk' }
];
let currentLightboxIdx = 0;

// Toast notification helper
let toastTimer;
function showToast(message) {
        const el = document.getElementById('nyToast');
        if (!el) return;
        el.textContent = message;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

// Celebratory confetti burst (lightweight canvas)
function launchConfetti(count = 75) {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const canvas = document.getElementById('nyConfettiCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const colors = ['#f5c400', '#fde047', '#ef4444', '#38bdf8', '#22c55e', '#ffffff'];
        const pieces = Array.from({ length: count }, () => ({
                x: canvas.width * (0.2 + Math.random() * 0.6),
                y: canvas.height * 0.35,
                vx: (Math.random() - 0.5) * 14,
                vy: -Math.random() * 14 - 4,
                size: 5 + Math.random() * 6,
                color: colors[Math.floor(Math.random() * colors.length)],
                rot: Math.random() * Math.PI * 2,
                vr: (Math.random() - 0.5) * 0.25,
                alpha: 1
        }));
        let frames = 0;
        function tick() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                pieces.forEach(p => {
                        p.x += p.vx;
                        p.y += p.vy;
                        p.vy += 0.34;
                        p.vx *= 0.99;
                        p.rot += p.vr;
                        if (frames > 60) p.alpha -= 0.02;
                        ctx.save();
                        ctx.globalAlpha = Math.max(0, p.alpha);
                        ctx.translate(p.x, p.y);
                        ctx.rotate(p.rot);
                        ctx.fillStyle = p.color;
                        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
                        ctx.restore();
                });
                frames++;
                if (frames < 120 && pieces.some(p => p.alpha > 0)) {
                        requestAnimationFrame(tick);
                } else {
                        ctx.clearRect(0, 0, canvas.width, canvas.height);
                }
        }
        requestAnimationFrame(tick);
}

// 1-Click Coupon Copy + Celebration
function copyOfferCode() {
        const code = 'CSC2027';
        const done = () => {
                showToast('🎉 Code CSC2027 copied! Show it at CSC Walajapet on Jan 1, 2027.');
                launchConfetti(85);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(code).then(done).catch(done);
        } else {
                const tmp = document.createElement('textarea');
                tmp.value = code;
                document.body.appendChild(tmp);
                tmp.select();
                try { document.execCommand('copy'); } catch (e) {}
                document.body.removeChild(tmp);
                done();
        }
}

// Real-time Hero Fireworks Canvas — BRIGHT, VIVID, MULTI-COLOR
function startHeroFireworks() {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const canvas = document.getElementById('nyFireworksCanvas');
        const hero = document.getElementById('hero');
        if (!canvas || !hero) return;
        const ctx = canvas.getContext('2d');
        const colors = ['#ffe600', '#ff2d75', '#00f5ff', '#ff9d00', '#ffffff', '#ff6bd6', '#7cff00'];
        let sparks = [];
        let running = true;

        function resize() {
                canvas.width = hero.clientWidth;
                canvas.height = hero.clientHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        function burst(cx, cy) {
                const col = colors[Math.floor(Math.random() * colors.length)];
                const col2 = colors[Math.floor(Math.random() * colors.length)];
                const n = 34 + Math.floor(Math.random() * 18);
                for (let i = 0; i < n; i++) {
                        const angle = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.16;
                        const speed = 2.0 + Math.random() * 4.4;
                        sparks.push({
                                x: cx,
                                y: cy,
                                px: cx,
                                py: cy,
                                vx: Math.cos(angle) * speed,
                                vy: Math.sin(angle) * speed,
                                life: 1,
                                decay: 0.011 + Math.random() * 0.011,
                                size: 2 + Math.random() * 2.4,
                                color: i % 2 === 0 ? col : col2
                        });
                }
        }

        // Immediate festive opening salvo
        setTimeout(() => burst(canvas.width * 0.18, canvas.height * 0.24), 150);
        setTimeout(() => burst(canvas.width * 0.82, canvas.height * 0.20), 480);
        setTimeout(() => burst(canvas.width * 0.52, canvas.height * 0.18), 850);

        let lastBurst = Date.now();
        const heroObserver = new IntersectionObserver(entries => {
                running = entries[0].isIntersecting;
        }, { threshold: 0.05 });
        heroObserver.observe(hero);

        function loop() {
                if (running) {
                        ctx.clearRect(0, 0, canvas.width, canvas.height);
                        const now = Date.now();
                        if (now - lastBurst > 1050 + Math.random() * 650) {
                                burst(
                                        canvas.width * (0.08 + Math.random() * 0.84),
                                        canvas.height * (0.08 + Math.random() * 0.45)
                                );
                                lastBurst = now;
                        }
                        for (let i = sparks.length - 1; i >= 0; i--) {
                                const s = sparks[i];
                                s.px = s.x;
                                s.py = s.y;
                                s.x += s.vx;
                                s.y += s.vy;
                                s.vy += 0.04;
                                s.vx *= 0.985;
                                s.life -= s.decay;
                                if (s.life <= 0) {
                                        sparks.splice(i, 1);
                                        continue;
                                }
                                ctx.save();
                                ctx.globalAlpha = s.life;
                                // Bright glowing tail
                                ctx.strokeStyle = s.color;
                                ctx.lineWidth = s.size * 0.95;
                                ctx.shadowBlur = 14;
                                ctx.shadowColor = s.color;
                                ctx.beginPath();
                                ctx.moveTo(s.px, s.py);
                                ctx.lineTo(s.x, s.y);
                                ctx.stroke();
                                // Hot white spark head
                                ctx.fillStyle = '#ffffff';
                                ctx.beginPath();
                                ctx.arc(s.x, s.y, s.size * 0.65, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.restore();
                        }
                }
                requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
}

// Interactive Scratch-to-Reveal Card
let scratchRevealed = false;
function initScratchCard() {
        const canvas = document.getElementById('nyScratchCanvas');
        if (!canvas) return;
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = Math.max(260, Math.floor(rect.width));
        canvas.height = Math.max(140, Math.floor(rect.height));
        const ctx = canvas.getContext('2d');

        // Gold foil gradient cover
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, '#d97706');
        grad.addColorStop(0.35, '#fde047');
        grad.addColorStop(0.65, '#f59e0b');
        grad.addColorStop(1, '#b45309');
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Subtle sparkle stripes
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        for (let i = -canvas.height; i < canvas.width; i += 28) {
                ctx.beginPath();
                ctx.moveTo(i, 0);
                ctx.lineTo(i + 10, 0);
                ctx.lineTo(i + canvas.height + 10, canvas.height);
                ctx.lineTo(i + canvas.height, canvas.height);
                ctx.closePath();
                ctx.fill();
        }

        // Foil label text
        ctx.fillStyle = '#0b1e4d';
        ctx.font = '800 18px Sora, Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('✨ SCRATCH HERE ✨', canvas.width / 2, canvas.height / 2 - 4);
        ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
        ctx.fillText('Unlock Your 2027 New Year Bonus', canvas.width / 2, canvas.height / 2 + 18);

        canvas.style.opacity = '1';
        canvas.style.pointerEvents = 'auto';
        scratchRevealed = false;

        let drawing = false;
        function scratchAt(clientX, clientY) {
                if (scratchRevealed) return;
                const r = canvas.getBoundingClientRect();
                const x = ((clientX - r.left) / r.width) * canvas.width;
                const y = ((clientY - r.top) / r.height) * canvas.height;
                ctx.globalCompositeOperation = 'destination-out';
                ctx.beginPath();
                ctx.arc(x, y, 22, 0, Math.PI * 2);
                ctx.fill();
        }

        function checkPercent() {
                if (scratchRevealed) return;
                const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
                let clear = 0;
                const total = data.length / 4;
                for (let i = 3; i < data.length; i += 16) {
                        if (data[i] < 128) clear++;
                }
                if (clear / (total / 4) > 0.38) {
                        revealScratchCard();
                }
        }

        canvas.onpointerdown = (e) => {
                drawing = true;
                canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
                scratchAt(e.clientX, e.clientY);
        };
        canvas.onpointermove = (e) => {
                if (!drawing) return;
                scratchAt(e.clientX, e.clientY);
        };
        canvas.onpointerup = () => {
                drawing = false;
                checkPercent();
        };
        canvas.onpointercancel = () => { drawing = false; };
}

function revealScratchCard() {
        const canvas = document.getElementById('nyScratchCanvas');
        if (!canvas || scratchRevealed) return;
        scratchRevealed = true;
        canvas.style.opacity = '0';
        canvas.style.pointerEvents = 'none';
        launchConfetti(90);
        showToast('🎁 Gift Unlocked! Use code CSC2027 on Jan 1, 2027.');
}

function resetScratchCard() {
        initScratchCard();
}

function claimScratchReward() {
        const msg = encodeURIComponent('Hi CSC Walajapet! I unlocked code CSC2027 on your website for the New Year 2027 Offer (DCA ₹8,000 + Free Gift). Please share admission details!');
        window.open(`https://wa.me/919003803703?text=${msg}`, '_blank');
}

// Live Count-Up Stats Animation
function initCountUpStats() {
        const nums = document.querySelectorAll('.ny-count');
        if (!nums.length) return;
        const obsStats = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                        if (!entry.isIntersecting) return;
                        const el = entry.target;
                        const target = parseInt(el.dataset.target || '0', 10);
                        const duration = 1200;
                        const start = performance.now();
                        function step(now) {
                                const t = Math.min(1, (now - start) / duration);
                                const eased = 1 - Math.pow(1 - t, 3);
                                el.textContent = Math.round(target * eased).toLocaleString('en-IN');
                                if (t < 1) requestAnimationFrame(step);
                        }
                        requestAnimationFrame(step);
                        obsStats.unobserve(el);
                });
        }, { threshold: 0.4 });
        nums.forEach(n => obsStats.observe(n));
}

// Smart Course Filter Tabs + Live Search
let activeCourseFilter = 'all';
function filterCourses(btn) {
        activeCourseFilter = btn.dataset.filter || 'all';
        document.querySelectorAll('.ny-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        applyCourseFilters();
}

function applyCourseFilters() {
        const input = document.getElementById('courseSearchInput');
        const q = (input ? input.value : '').trim().toLowerCase();
        const cards = document.querySelectorAll('#coursesGrid .course-card');
        let visible = 0;

        cards.forEach(card => {
                const cats = (card.dataset.category || '').split(' ');
                const matchesCat = activeCourseFilter === 'all' || cats.includes(activeCourseFilter);
                const matchesText = !q || card.innerText.toLowerCase().includes(q);
                if (matchesCat && matchesText) {
                        card.classList.remove('is-hidden');
                        visible++;
                } else {
                        card.classList.add('is-hidden');
                }
        });

        const emptyMsg = document.getElementById('courseNoResults');
        if (emptyMsg) emptyMsg.style.display = visible === 0 ? 'block' : 'none';
}

// Mouse-follow spotlight glow + auto-select course on Enroll click
function initCourseCardInteractions() {
        document.querySelectorAll('#coursesGrid .course-card').forEach(card => {
                card.addEventListener('mousemove', e => {
                        const r = card.getBoundingClientRect();
                        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
                        card.style.setProperty('--my', `${e.clientY - r.top}px`);
                });

                const enrollLink = card.querySelector('.cc-btn');
                if (enrollLink && card.dataset.course) {
                        enrollLink.addEventListener('click', () => {
                                const select = document.getElementById('course');
                                if (!select) return;
                                const target = card.dataset.course;
                                for (let i = 0; i < select.options.length; i++) {
                                        if (select.options[i].text.trim() === target.trim()) {
                                                select.selectedIndex = i;
                                                showToast(`✅ Selected: ${select.options[i].text.split('–')[0].trim()}`);
                                                break;
                                        }
                                }
                        });
                }
        });
}

// Subtle 3D tilt on Hero Poster Frame
function initPosterTilt() {
        const frame = document.querySelector('.ny-poster-frame');
        if (!frame || window.matchMedia('(max-width: 980px)').matches) return;
        frame.addEventListener('mousemove', e => {
                const r = frame.getBoundingClientRect();
                const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
                const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
                frame.style.transform = `perspective(900px) rotateY(${dx * 6}deg) rotateX(${-dy * 6}deg) translateY(-4px)`;
        });
        frame.addEventListener('mouseleave', () => {
                frame.style.transform = '';
        });
}

// Top Scroll Progress Bar
function initScrollProgress() {
        const bar = document.getElementById('scrollProgress');
        if (!bar) return;
        const update = () => {
                const h = document.documentElement.scrollHeight - window.innerHeight;
                const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
                bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
        };
        window.addEventListener('scroll', update, { passive: true });
        update();
}

// Poster switchers (Hero & Modal)
function switchHeroPoster(btn) {
        const img = document.getElementById('heroPosterImg');
        const tag = document.getElementById('heroPosterTag');
        if (!img || !btn) return;
        img.src = btn.dataset.poster;
        if (tag && btn.dataset.label) tag.textContent = '🎆 ' + btn.dataset.label;
        btn.parentElement.querySelectorAll('.ny-poster-tab').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
}

function switchModalPoster(btn) {
        const img = document.getElementById('modalOfferPoster');
        if (!img || !btn) return;
        img.src = btn.dataset.poster;
        btn.parentElement.querySelectorAll('.ny-poster-tab').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
}

// New Year 2027 Offer Modal
function openNewYearModal() {
        const modal = document.getElementById('newYearModal');
        if (modal) {
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
        }
}

function closeNewYearModal() {
        const modal = document.getElementById('newYearModal');
        if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = '';
        }
}

// Interactive Lightbox Gallery Modal
function openImageModal(src) {
        const modal = document.getElementById('imageModal');
        const img = document.getElementById('modalImage');
        const cap = document.getElementById('modalImageCaption');
        if (!modal || !img) return;
        const found = lightboxGallery.findIndex(item => src.endsWith(item.src));
        currentLightboxIdx = found >= 0 ? found : 0;
        img.src = src;
        if (cap) {
                cap.textContent = found >= 0
                        ? `${lightboxGallery[found].caption} (${found + 1}/${lightboxGallery.length})`
                        : 'CSC Walajapet • New Year 2027';
        }
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
}

function navigateLightbox(dir) {
        const img = document.getElementById('modalImage');
        const cap = document.getElementById('modalImageCaption');
        if (!img || !lightboxGallery.length) return;
        currentLightboxIdx = (currentLightboxIdx + dir + lightboxGallery.length) % lightboxGallery.length;
        const item = lightboxGallery[currentLightboxIdx];
        img.src = item.src;
        if (cap) cap.textContent = `${item.caption} (${currentLightboxIdx + 1}/${lightboxGallery.length})`;
}

function closeImageModal() {
        const modal = document.getElementById('imageModal');
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
}

// SAT Gallery Modal
function openSatGallery() {
        const modal = document.getElementById('satModal');
        if (!modal) return;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
}

function closeSatGallery() {
        const modal = document.getElementById('satModal');
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
}

// Mobile Navigation Toggle
function toggleMenu() {
        const navLinks = document.getElementById('navLinks');
        const hamburger = document.getElementById('hamburger');
        if (navLinks) navLinks.classList.toggle('active');
        if (hamburger) hamburger.classList.toggle('toggle');
}

// Keyboard shortcuts for modals & lightbox
document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
                closeNewYearModal();
                closeImageModal();
                closeModal();
                closeSatGallery();
        }
        const imgModal = document.getElementById('imageModal');
        if (imgModal && imgModal.classList.contains('active')) {
                if (e.key === 'ArrowRight') navigateLightbox(1);
                if (e.key === 'ArrowLeft') navigateLightbox(-1);
        }
});

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
        startNewYear2027Countdown();
        initScrollProgress();
        startHeroFireworks();
        initScratchCard();
        initCountUpStats();
        initCourseCardInteractions();
        initPosterTilt();

        // Animate Savings Meter smoothly to 69%
        setTimeout(() => {
                const fill = document.getElementById('nySavingsFill');
                if (fill) fill.style.width = '69%';
        }, 450);

        document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', () => {
                        const navLinks = document.getElementById('navLinks');
                        const hamburger = document.getElementById('hamburger');
                        if (navLinks) navLinks.classList.remove('active');
                        if (hamburger) hamburger.classList.remove('toggle');
                });
        });

        // Auto open New Year 2027 Offer Modal once per session after 2.4 seconds
        if (!sessionStorage.getItem('newyear_2027_modal_shown')) {
                setTimeout(() => {
                        openNewYearModal();
                        sessionStorage.setItem('newyear_2027_modal_shown', 'true');
                }, 2400);
        }
});


