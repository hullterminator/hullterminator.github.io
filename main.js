// Main JavaScript for Portfolio
class PortfolioApp {
    constructor() {
        this.reducedMotion =
            typeof window !== 'undefined' &&
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupScrollAnimations();
        this.setupTypewriterEffect();
        this.setupCounterAnimations();
        this.setupSkillsChart();
        this.setupCircuitBackground();
        this.setupSkillBars();
    }

    // Scroll-triggered reveal animations
    setupScrollAnimations() {
        const targets = Array.from(document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right'));
        if (!targets.length) return;

        if (this.reducedMotion || typeof IntersectionObserver === 'undefined') {
            targets.forEach((el) => el.classList.add('visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        targets.forEach((el) => observer.observe(el));

        // Reveal elements that were scrolled past in a single jump (e.g. End key or hash anchor)
        let pendingFrame = false;
        const revealPassed = () => {
            pendingFrame = false;
            const cutoff = window.innerHeight * 0.98;
            for (const el of targets) {
                if (el.classList.contains('visible')) continue;
                const rect = el.getBoundingClientRect();
                if (rect.top < cutoff) {
                    el.classList.add('visible');
                    observer.unobserve(el);
                }
            }
        };

        window.addEventListener(
            'scroll',
            () => {
                if (!pendingFrame) {
                    pendingFrame = true;
                    requestAnimationFrame(revealPassed);
                }
            },
            { passive: true }
        );
    }

    // Typewriter effect for hero section (index.html)
    setupTypewriterEffect() {
        const heroTitle = document.getElementById('hero-title');
        const heroSubtitle = document.getElementById('hero-subtitle');
        if (!heroTitle || !heroSubtitle) return;
        if (this.reducedMotion || typeof Typed === 'undefined') return;

        const titleText = heroTitle.textContent.trim();
        const subtitleText = heroSubtitle.textContent.trim();
        if (!titleText || !subtitleText) return;

        heroTitle.textContent = '';
        heroSubtitle.textContent = '';

        new Typed('#hero-title', {
            strings: [titleText],
            typeSpeed: 50,
            startDelay: 200,
            showCursor: false,
            loop: false,
            onComplete: () => {
                setTimeout(() => {
                    new Typed('#hero-subtitle', {
                        strings: [subtitleText],
                        typeSpeed: 40,
                        showCursor: false,
                        loop: false
                    });
                }, 150);
            }
        });
    }

    // Animated counters for stats
    setupCounterAnimations() {
        const statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;

        const counters = statsSection.querySelectorAll('.stat-number');
        const setFinalValues = () => {
            counters.forEach((counter) => {
                const target = parseInt(counter.getAttribute('data-count'), 10);
                if (Number.isFinite(target)) {
                    counter.textContent = String(target);
                }
            });
        };

        if (this.reducedMotion || typeof IntersectionObserver === 'undefined') {
            setFinalValues();
            return;
        }

        const animateCounter = (counter) => {
            const target = parseInt(counter.getAttribute('data-count'), 10);
            if (!Number.isFinite(target)) return;

            const duration = 1600;
            const start = performance.now();

            const updateCounter = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                counter.textContent = String(Math.floor(progress * target));
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = String(target);
                }
            };

            requestAnimationFrame(updateCounter);
        };

        const statsObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    counters.forEach((counter) => animateCounter(counter));
                    obs.unobserve(entry.target);
                }
            });
        });

        statsObserver.observe(statsSection);
    }

    // Skills radar chart (supports index.html 6-axis and about.html 8-axis profiles)
    setupSkillsChart() {
        const chartContainer = document.getElementById('skills-radar');
        if (!chartContainer || typeof echarts === 'undefined') return;

        const isAboutProfile = chartContainer.dataset.chartProfile === 'about';
        const indicators = isAboutProfile
            ? [
                  { name: 'PCB Design', max: 100 },
                  { name: 'Embedded Systems', max: 100 },
                  { name: 'IoT Development', max: 100 },
                  { name: 'BMS Systems', max: 100 },
                  { name: 'Test Automation', max: 100 },
                  { name: 'Team Leadership', max: 100 },
                  { name: 'Project Management', max: 100 },
                  { name: 'Innovation', max: 100 }
              ]
            : [
                  { name: 'PCB Design', max: 100 },
                  { name: 'Embedded Systems', max: 100 },
                  { name: 'IoT Development', max: 100 },
                  { name: 'BMS Systems', max: 100 },
                  { name: 'Test Automation', max: 100 },
                  { name: 'Team Leadership', max: 100 }
              ];

        const values = isAboutProfile
            ? [95, 90, 85, 88, 82, 75, 80, 85]
            : [95, 90, 85, 88, 82, 75];

        const chart = echarts.init(chartContainer);
        const getRadarLayout = () => {
            const narrow = window.innerWidth < 480;
            const formattedIndicators = indicators.map((item) => ({
                ...item,
                name: narrow ? item.name.replace(' ', '\n') : item.name
            }));
            return {
                indicator: formattedIndicators,
                radius: narrow ? '45%' : '64%',
                fontSize: narrow ? 10 : 13,
                nameGap: narrow ? 6 : 12
            };
        };

        const initialLayout = getRadarLayout();
        chart.setOption({
            backgroundColor: 'transparent',
            radar: {
                indicator: initialLayout.indicator,
                radius: initialLayout.radius,
                axisNameGap: initialLayout.nameGap,
                shape: 'polygon',
                splitNumber: isAboutProfile ? 5 : 4,
                axisName: {
                    color: '#00d4ff',
                    fontSize: initialLayout.fontSize,
                    fontWeight: 500,
                    lineHeight: 13
                },
                splitLine: {
                    lineStyle: { color: 'rgba(255, 255, 255, 0.1)' }
                },
                splitArea: { show: false },
                axisLine: {
                    lineStyle: { color: 'rgba(255, 255, 255, 0.2)' }
                }
            },
            series: [
                {
                    name: 'Skills',
                    type: 'radar',
                    data: [
                        {
                            value: values,
                            name: 'Technical Skills',
                            areaStyle: { color: 'rgba(0, 212, 255, 0.2)' },
                            lineStyle: { color: '#00d4ff', width: 2 },
                            itemStyle: { color: '#ff6b35' }
                        }
                    ],
                    animationDuration: this.reducedMotion ? 0 : 1800,
                    animationEasing: 'cubicOut'
                }
            ]
        });

        window.addEventListener(
            'resize',
            utils.debounce(() => {
                const layout = getRadarLayout();
                chart.setOption({
                    radar: {
                        indicator: layout.indicator,
                        radius: layout.radius,
                        axisNameGap: layout.nameGap,
                        axisName: { fontSize: layout.fontSize }
                    }
                });
                chart.resize();
            }, 150)
        );
    }

    // Animated skill bars
    setupSkillBars() {
        const skillsSection = document.querySelector('.skills-section');
        const skillBars = document.querySelectorAll('.skill-progress');
        if (!skillsSection || !skillBars.length) return;

        const applySkillWidths = (delayMs) => {
            skillBars.forEach((bar) => {
                const width = parseInt(bar.getAttribute('data-width'), 10);
                if (!Number.isFinite(width)) return;
                const clamped = Math.max(0, Math.min(100, width));
                if (delayMs > 0) {
                    setTimeout(() => {
                        bar.style.width = `${clamped}%`;
                    }, delayMs);
                } else {
                    bar.style.width = `${clamped}%`;
                }
            });
        };

        if (this.reducedMotion || typeof IntersectionObserver === 'undefined') {
            applySkillWidths(0);
            return;
        }

        const skillsObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    applySkillWidths(200);
                    obs.unobserve(entry.target);
                }
            });
        });

        skillsObserver.observe(skillsSection);
    }

    // Circuit background animation with p5.js
    setupCircuitBackground() {
        const heroBg = document.getElementById('hero-bg');
        if (!heroBg || this.reducedMotion || typeof p5 === 'undefined') return;

        new p5((p) => {
            const nodes = [];
            const connections = [];
            const particles = [];
            let stopped = false;

            p.setup = () => {
                const canvas = p.createCanvas(1920, 1080);
                canvas.parent('hero-bg');
                canvas.style('position', 'absolute');
                canvas.style('top', '0');
                canvas.style('left', '0');
                canvas.style('width', '100%');
                canvas.style('height', '100%');
                canvas.style('object-fit', 'cover');

                for (let i = 0; i < 30; i++) {
                    nodes.push({
                        x: p.random(p.width),
                        y: p.random(p.height),
                        vx: p.random(-0.3, 0.3),
                        vy: p.random(-0.3, 0.3)
                    });
                }

                for (let i = 0; i < nodes.length; i++) {
                    for (let j = i + 1; j < nodes.length; j++) {
                        if (p.dist(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y) < 200) {
                            connections.push({ from: i, to: j });
                        }
                    }
                }

                for (let i = 0; i < 10; i++) {
                    particles.push({
                        x: p.random(p.width),
                        y: p.random(p.height),
                        vx: p.random(-0.5, 0.5),
                        vy: p.random(-0.5, 0.5),
                        life: p.random(150, 255)
                    });
                }
            };

            p.draw = () => {
                p.clear();

                p.stroke(0, 212, 255, 80);
                p.strokeWeight(1);
                p.noFill();

                for (const node of nodes) {
                    node.x += node.vx;
                    node.y += node.vy;

                    if (node.x < 50 || node.x > p.width - 50) node.vx *= -1;
                    if (node.y < 50 || node.y > p.height - 50) node.vy *= -1;

                    node.x = p.constrain(node.x, 0, p.width);
                    node.y = p.constrain(node.y, 0, p.height);
                    p.circle(node.x, node.y, 3);
                }

                p.stroke(0, 212, 255, 30);
                p.strokeWeight(0.5);

                for (const conn of connections) {
                    const from = nodes[conn.from];
                    const to = nodes[conn.to];
                    p.line(from.x, from.y, to.x, to.y);
                }

                p.fill(255, 107, 53, 100);
                p.noStroke();

                for (const particle of particles) {
                    particle.x += particle.vx;
                    particle.y += particle.vy;
                    particle.life -= 0.5;

                    if (
                        particle.life <= 0 ||
                        particle.x < 0 ||
                        particle.x > p.width ||
                        particle.y < 0 ||
                        particle.y > p.height
                    ) {
                        particle.x = p.random(p.width);
                        particle.y = p.random(p.height);
                        particle.vx = p.random(-0.5, 0.5);
                        particle.vy = p.random(-0.5, 0.5);
                        particle.life = p.random(150, 255);
                    }

                    p.circle(particle.x, particle.y, 2);
                }
            };

            p.windowResized = () => {};

            document.addEventListener('visibilitychange', () => {
                if (stopped) return;
                if (document.hidden) {
                    p.noLoop();
                } else {
                    p.loop();
                }
            });

            setTimeout(() => {
                stopped = true;
                p.noLoop();
            }, 30000);
        });
    }

    // Shared navigation scroll state, mobile drawer toggle, and smooth anchor scrolling
    setupNavigation() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            const updateNavbarScroll = () => {
                navbar.classList.toggle('scrolled', window.scrollY > 100);
            };
            updateNavbarScroll();
            window.addEventListener('scroll', updateNavbarScroll, { passive: true });

            const toggle = navbar.querySelector('.nav-toggle');
            const navLinks = navbar.querySelector('.nav-links');

            if (toggle && navLinks) {
                const closeMenu = () => {
                    navLinks.classList.remove('open');
                    toggle.setAttribute('aria-expanded', 'false');
                };

                toggle.addEventListener('click', () => {
                    const isOpen = navLinks.classList.toggle('open');
                    toggle.setAttribute('aria-expanded', String(isOpen));
                });

                navLinks.querySelectorAll('a').forEach((link) => {
                    link.addEventListener('click', closeMenu);
                });

                document.addEventListener('click', (event) => {
                    if (navLinks.classList.contains('open') && !navbar.contains(event.target)) {
                        closeMenu();
                    }
                });

                document.addEventListener('keydown', (event) => {
                    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
                        closeMenu();
                        toggle.focus();
                    }
                });

                window.addEventListener(
                    'resize',
                    utils.debounce(() => {
                        if (window.innerWidth > 768) {
                            closeMenu();
                        }
                    }, 150)
                );
            }
        }

        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (!href || href === '#') return;
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }
}

// Preserved export for compatibility; index.html cards navigate via anchor links directly.
class ProjectInteractions {
    constructor() {}
}

const utils = {
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    isInViewport: (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
};

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        new PortfolioApp();
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PortfolioApp, ProjectInteractions, utils };
}
