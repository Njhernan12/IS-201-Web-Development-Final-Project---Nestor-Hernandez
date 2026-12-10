/*!
* Start Bootstrap - Clean Blog v6.0.9 (https://startbootstrap.com/theme/clean-blog)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-clean-blog/blob/master/LICENSE)
*
* Extended with interactive features for Nestor Hernandez's site.
*/
window.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---- Theme: hide/show nav on scroll ----
    let scrollPos = 0;
    const mainNav = document.getElementById('mainNav');
    const toTop = document.getElementById('toTop');
    if (mainNav) {
        const headerHeight = mainNav.clientHeight;
        window.addEventListener('scroll', function () {
            const currentTop = document.body.getBoundingClientRect().top * -1;
            if (currentTop < scrollPos) {
                if (currentTop > 0 && mainNav.classList.contains('is-fixed')) {
                    mainNav.classList.add('is-visible');
                } else {
                    mainNav.classList.remove('is-visible', 'is-fixed');
                }
            } else {
                mainNav.classList.remove('is-visible');
                if (currentTop > headerHeight && !mainNav.classList.contains('is-fixed')) {
                    mainNav.classList.add('is-fixed');
                }
            }
            scrollPos = currentTop;
            if (toTop) toTop.classList.toggle('show', currentTop > 600);
        });
    }
    if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

    // Close the mobile menu after picking a section
    document.querySelectorAll('#navbarResponsive .nav-link').forEach(link => {
        link.addEventListener('click', () => {
            const menu = document.getElementById('navbarResponsive');
            if (menu.classList.contains('show') && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(menu).hide();
        });
    });

    // ---- Highlight the nav link for the section in view ----
    const sections = [...document.querySelectorAll('main section[id]')];
    const navLinks = [...document.querySelectorAll('#mainNav .nav-link[href^="#"]')];
    if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
        const spy = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
                }
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(s => spy.observe(s));
    }

    // ---- Typing headline ----
    const typed = document.getElementById('typed');
    if (typed) {
        const phrases = ['Future Global Supply Chain major.', '3.9 GPA at BYU Marriott.', 'Bilingual: English & Spanish.', 'Leader of 60+ volunteers.', 'Future business owner.'];
        if (reduceMotion) {
            typed.textContent = phrases[0];
        } else {
            let p = 0, i = 0, deleting = false;
            const tick = () => {
                const word = phrases[p];
                typed.textContent = word.slice(0, i);
                if (!deleting && i < word.length) { i++; setTimeout(tick, 60); }
                else if (!deleting) { deleting = true; setTimeout(tick, 1600); }
                else if (i > 0) { i--; setTimeout(tick, 30); }
                else { deleting = false; p = (p + 1) % phrases.length; setTimeout(tick, 300); }
            };
            tick();
        }
    }

    // ---- Animated counters ----
    const runCounter = el => {
        const target = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const fmt = v => prefix + v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
        if (reduceMotion) { el.textContent = fmt(target); return; }
        const start = performance.now(), dur = 1400;
        const step = now => {
            const t = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = fmt(target * eased);
            if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };

    // ---- Reveal on scroll (also starts counters) ----
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('in');
                entry.target.querySelectorAll('[data-count]').forEach(runCounter);
                if (entry.target.querySelector('#barChart')) animateBars();
                io.unobserve(entry.target);
            });
        }, { threshold: 0.15 });
        revealEls.forEach(el => io.observe(el));
    } else {
        revealEls.forEach(el => { el.classList.add('in'); el.querySelectorAll('[data-count]').forEach(runCounter); });
    }

    // ---- Career timeline: click/Enter to expand ----
    document.querySelectorAll('.tl-step').forEach(step => {
        const toggle = () => step.classList.toggle('open');
        step.addEventListener('click', toggle);
        step.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });

    // ---- Experience bar chart ----
    const chart = document.getElementById('barChart');
    const note = document.getElementById('chartNote');
    const datasets = {
        people: {
            note: 'Approximate numbers from my résumé.',
            rows: [
                ['Volunteers trained', 60, '60+'],
                ['Daily patrons (Chipotle & Swig)', 50, '50+'],
                ['Violinists led', 40, '40+'],
                ['CUTCO clients built', 20, '20+'],
                ['Painting clients', 15, '15+'],
                ['CUTCO teammates', 15, '15']
            ]
        },
        results: {
            note: 'Percentage improvements from my résumé.',
            rows: [
                ['New-member growth (6 mo.)', 120, '+120%'],
                ['Painting drying time cut', 40, '−40%']
            ]
        },
        pace: {
            note: 'Peak-hour pace, estimated from customers per shift window on my résumé.',
            rows: [
                ['Swig', 140, '~140/hr'],
                ['Chipotle', 75, '~75/hr']
            ]
        }
    };
    let chartShown = false;
    function renderChart(key) {
        if (!chart) return;
        const set = datasets[key];
        const max = Math.max(...set.rows.map(r => r[1]));
        chart.innerHTML = set.rows.map(([label, value, display]) =>
            `<div class="bar-row"><span class="bar-label">${label}</span>` +
            `<div class="bar-track" role="img" aria-label="${label}: ${display}"><div class="bar-fill" data-w="${(value / max) * 100}"></div></div>` +
            `<span class="bar-value">${display}</span></div>`).join('');
        note.textContent = set.note;
        if (chartShown) requestAnimationFrame(() => requestAnimationFrame(animateBars));
    }
    function animateBars() {
        chartShown = true;
        chart.querySelectorAll('.bar-fill').forEach(b => { b.style.width = b.dataset.w + '%'; });
    }
    if (chart) {
        renderChart('people');
        document.querySelectorAll('.chart-toggle button').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.chart-toggle button').forEach(b => b.classList.toggle('active', b === btn));
                renderChart(btn.dataset.set);
            });
        });
    }
});
