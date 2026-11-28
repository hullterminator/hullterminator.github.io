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

    // Circuit background animation using software-backed 2D canvas (avoids GPU Canvas2D path artifacts)
    setupCircuitBackground() {
        const heroBg = document.getElementById('hero-bg');
        if (!heroBg || this.reducedMotion) return;

        const canvas = document.createElement('canvas');
        canvas.setAttribute('aria-hidden', 'true');
        canvas.style.position = 'absolute';
        canvas.style.inset = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.display = 'block';
        canvas.style.pointerEvents = 'none';
        heroBg.replaceChildren(canvas);

        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        let width = Math.max(heroBg.clientWidth || window.innerWidth, 1);
        let height = Math.max(heroBg.clientHeight || window.innerHeight, 1);
        canvas.width = width;
        canvas.height = height;

        const nodes = [];
        const nodeCount = 28;
        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.6,
                vy: (Math.random() - 0.5) * 0.6
            });
        }

        const particles = [];
        for (let i = 0; i < 10; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5),
                vy: (Math.random() - 0.5),
                life: 150 + Math.random() * 105
            });
        }

        const maxDistSq = 180 * 180;
        let rafId = null;
        let stopped = false;

        const drawFrame = () => {
            ctx.clearRect(0, 0, width, height);

            // Subtle circuit connections between nearby nodes
            ctx.strokeStyle = 'rgba(0, 212, 255, 0.14)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    if (dx * dx + dy * dy < maxDistSq) {
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                    }
                }
            }
            ctx.stroke();

            // Circuit nodes
            ctx.fillStyle = 'rgba(0, 212, 255, 0.35)';
            for (const node of nodes) {
                node.x += node.vx;
                node.y += node.vy;

                if (node.x < 24 || node.x > width - 24) node.vx *= -1;
                if (node.y < 24 || node.y > height - 24) node.vy *= -1;

                node.x = Math.max(0, Math.min(width, node.x));
                node.y = Math.max(0, Math.min(height, node.y));
                ctx.fillRect(Math.round(node.x) - 1, Math.round(node.y) - 1, 3, 3);
            }

            // Flowing signal particles
            ctx.fillStyle = 'rgba(255, 107, 53, 0.45)';
            for (const particle of particles) {
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.life -= 0.5;

                if (
                    particle.life <= 0 ||
                    particle.x < 0 ||
                    particle.x > width ||
                    particle.y < 0 ||
                    particle.y > height
                ) {
                    particle.x = Math.random() * width;
                    particle.y = Math.random() * height;
                    particle.vx = Math.random() - 0.5;
                    particle.vy = Math.random() - 0.5;
                    particle.life = 150 + Math.random() * 105;
                }

                ctx.fillRect(Math.round(particle.x) - 1, Math.round(particle.y) - 1, 2, 2);
            }
        };

        const tick = () => {
            if (stopped || document.hidden) return;
            drawFrame();
            rafId = requestAnimationFrame(tick);
        };

        const startLoop = () => {
            if (stopped || rafId !== null) return;
            rafId = requestAnimationFrame(tick);
        };

        const stopLoop = () => {
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        };

        window.addEventListener(
            'resize',
            utils.debounce(() => {
                const nextW = Math.max(heroBg.clientWidth || window.innerWidth, 1);
                const nextH = Math.max(heroBg.clientHeight || window.innerHeight, 1);
                if (nextW === width && nextH === height) return;
                const scaleX = nextW / width;
                const scaleY = nextH / height;
                width = nextW;
                height = nextH;
                canvas.width = width;
                canvas.height = height;
                nodes.forEach((n) => {
                    n.x *= scaleX;
                    n.y *= scaleY;
                });
                drawFrame();
            }, 150)
        );

        document.addEventListener('visibilitychange', () => {
            if (stopped) return;
            if (document.hidden) {
                stopLoop();
            } else {
                startLoop();
            }
        });

        drawFrame();
        startLoop();

        setTimeout(() => {
            stopped = true;
            stopLoop();
            drawFrame();
        }, 30000);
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
