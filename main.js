// Main JavaScript for Portfolio
class PortfolioApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupTypewriterEffect();
        this.setupCounterAnimations();
        this.setupSkillsChart();
        this.setupCircuitBackground();
        this.setupSkillBars();
        this.setupNavigation();
    }

    // Scroll-triggered animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe all animation elements
        document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
            observer.observe(el);
        });
    }

    // Typewriter effect for hero section
    setupTypewriterEffect() {
        const heroTitle = document.getElementById('hero-title');
        const heroSubtitle = document.getElementById('hero-subtitle');
        
        if (heroTitle && heroSubtitle) {
            // IMPORTANT: Clear existing text first to prevent jittering
            heroTitle.textContent = '';
            heroSubtitle.textContent = '';
            
            // Animate title first
            new Typed('#hero-title', {
                strings: ['Rama Kant Kumar'],
                typeSpeed: 50,
                startDelay: 300,
                showCursor: false,
                loop: false,
                onComplete: () => {
                    // Then animate subtitle
                    setTimeout(() => {
                        new Typed('#hero-subtitle', {
                            strings: ['Electronics Hardware Design Engineer'],
                            typeSpeed: 40,
                            showCursor: false,
                            loop: false
                        });
                    }, 200);
                }
            });
        }
    }




    // Animated counters for stats
    setupCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number');
        
        const animateCounter = (counter) => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        };

        // Trigger counter animation when stats section is visible
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counters = entry.target.querySelectorAll('.stat-number');
                    counters.forEach(counter => animateCounter(counter));
                    statsObserver.unobserve(entry.target);
                }
            });
        });

        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            statsObserver.observe(statsSection);
        }
    }

    // Skills radar chart
    setupSkillsChart() {
        const chartContainer = document.getElementById('skills-radar');
        if (!chartContainer) return;

        const chart = echarts.init(chartContainer);
        
        const option = {
            backgroundColor: 'transparent',
            radar: {
                indicator: [
                    { name: 'PCB Design', max: 100 },
                    { name: 'Embedded Systems', max: 100 },
                    { name: 'IoT Development', max: 100 },
                    { name: 'BMS Systems', max: 100 },
                    { name: 'Test Automation', max: 100 },
                    { name: 'Team Leadership', max: 100 }
                ],
                shape: 'polygon',
                splitNumber: 4,
                axisName: {
                    color: '#00d4ff',
                    fontSize: 14,
                    fontWeight: 500
                },
                splitLine: {
                    lineStyle: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                splitArea: {
                    show: false
                },
                axisLine: {
                    lineStyle: {
                        color: 'rgba(255, 255, 255, 0.2)'
                    }
                }
            },
            series: [{
                name: 'Skills',
                type: 'radar',
                data: [{
                    value: [95, 90, 85, 88, 82, 75],
                    name: 'Technical Skills',
                    areaStyle: {
                        color: 'rgba(0, 212, 255, 0.2)'
                    },
                    lineStyle: {
                        color: '#00d4ff',
                        width: 2
                    },
                    itemStyle: {
                        color: '#ff6b35'
                    }
                }],
                animationDuration: 2000,
                animationEasing: 'cubicOut'
            }]
        };

        chart.setOption(option);
        
        // Responsive chart
        window.addEventListener('resize', () => {
            chart.resize();
        });
    }

    // Animated skill bars
    setupSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        const animateSkillBars = () => {
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                setTimeout(() => {
                    bar.style.width = width + '%';
                }, 500);
            });
        };

        // Trigger animation when skills section is visible
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillBars();
                    skillsObserver.unobserve(entry.target);
                }
            });
        });

        const skillsSection = document.querySelector('.skills-section');
        if (skillsSection) {
            skillsObserver.observe(skillsSection);
        }
    }

    // Circuit background animation with p5.js - Optimized version
    setupCircuitBackground() {
        const heroBg = document.getElementById('hero-bg');
        if (!heroBg) return;

        new p5((p) => {
            let nodes = [];
            let connections = [];
            let particles = [];
            let animationEnabled = true;
            
            p.setup = () => {
                // Use a fixed size canvas to prevent shaking
                const canvas = p.createCanvas(1920, 1080);
                canvas.parent('hero-bg');
                canvas.style('position', 'absolute');
                canvas.style('top', '0');
                canvas.style('left', '0');
                canvas.style('width', '100%');
                canvas.style('height', '100%');
                canvas.style('object-fit', 'cover');
                
                // Create fewer nodes for better performance
                for (let i = 0; i < 30; i++) {
                    nodes.push({
                        x: p.random(p.width),
                        y: p.random(p.height),
                        vx: p.random(-0.3, 0.3),
                        vy: p.random(-0.3, 0.3)
                    });
                }
                
                // Create connections between nearby nodes
                for (let i = 0; i < nodes.length; i++) {
                    for (let j = i + 1; j < nodes.length; j++) {
                        const dist = p.dist(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
                        if (dist < 200) {
                            connections.push({
                                from: i,
                                to: j,
                                strength: p.random(0.3, 1)
                            });
                        }
                    }
                }
                
                // Create fewer particles for better performance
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
                if (!animationEnabled) return;
                
                p.clear();
                
                // Update and draw nodes
                p.stroke(0, 212, 255, 80);
                p.strokeWeight(1);
                p.noFill();
                
                for (let node of nodes) {
                    node.x += node.vx;
                    node.y += node.vy;
                    
                    // Gentle boundary constraints instead of bouncing
                    if (node.x < 50 || node.x > p.width - 50) node.vx *= -0.5;
                    if (node.y < 50 || node.y > p.height - 50) node.vy *= -0.5;
                    
                    // Keep nodes within bounds
                    node.x = p.constrain(node.x, 0, p.width);
                    node.y = p.constrain(node.y, 0, p.height);
                    
                    // Draw node
                    p.circle(node.x, node.y, 3);
                }
                
                // Draw connections
                p.stroke(0, 212, 255, 30);
                p.strokeWeight(0.5);
                
                for (let conn of connections) {
                    const from = nodes[conn.from];
                    const to = nodes[conn.to];
                    p.line(from.x, from.y, to.x, to.y);
                }
                
                // Update and draw particles
                p.fill(255, 107, 53, 100);
                p.noStroke();
                
                for (let particle of particles) {
                    particle.x += particle.vx;
                    particle.y += particle.vy;
                    particle.life -= 0.5;
                    
                    if (particle.life <= 0 || particle.x < 0 || particle.x > p.width || 
                        particle.y < 0 || particle.y > p.height) {
                        particle.x = p.random(p.width);
                        particle.y = p.random(p.height);
                        particle.vx = p.random(-0.5, 0.5);
                        particle.vy = p.random(-0.5, 0.5);
                        particle.life = p.random(150, 255);
                    }
                    
                    p.circle(particle.x, particle.y, 2);
                }
            };
            
            // Disable animation when not needed to save resources
            p.windowResized = () => {
                // Don't resize canvas to prevent shaking
                // Keep fixed size and scale with CSS
            };
            
            // Pause animation when page is not visible
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) {
                    animationEnabled = false;
                } else {
                    animationEnabled = true;
                }
            });
            
            // Pause animation after a while to save resources
            setTimeout(() => {
                animationEnabled = false;
            }, 30000); // Stop animation after 30 seconds
        });
    }

    // Navigation functionality
    setupNavigation() {
        const navbar = document.querySelector('.navbar');
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                navbar.style.background = 'rgba(26, 26, 46, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.background = 'rgba(26, 26, 46, 0.95)';
                navbar.style.boxShadow = 'none';
            }
            
            lastScrollY = currentScrollY;
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Project card interactions
class ProjectInteractions {
    constructor() {
        this.setupHoverEffects();
        this.setupModalSystem();
    }
    
    setupHoverEffects() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                anime({
                    targets: card,
                    scale: 1.05,
                    rotateY: 5,
                    duration: 300,
                    easing: 'easeOutCubic'
                });
            });
            
            card.addEventListener('mouseleave', () => {
                anime({
                    targets: card,
                    scale: 1,
                    rotateY: 0,
                    duration: 300,
                    easing: 'easeOutCubic'
                });
            });
        });
    }
    
    setupModalSystem() {
        // This would be expanded for project detail modals
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.tagName !== 'A') {
                    // Prevent navigation if clicking on links
                    e.preventDefault();
                    this.showProjectModal(card);
                }
            });
        });
    }
    
    showProjectModal(card) {
        // Placeholder for modal functionality
        console.log('Show project modal for:', card.querySelector('.project-title').textContent);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
    new ProjectInteractions();
    
    // Add loading animation
    const loader = document.createElement('div');
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #1a1a2e;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    
    loader.innerHTML = `
        <div style="text-align: center; color: #00d4ff;">
            <div style="font-size: 2rem; margin-bottom: 1rem;">⚡</div>
            <div style="font-size: 1.2rem;">Loading Portfolio...</div>
        </div>
    `;
    
    document.body.appendChild(loader);
    
    // Remove loader after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
            }, 500);
        }, 1000);
    });
});

// Utility functions
const utils = {
    // Debounce function for performance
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
    
    // Check if element is in viewport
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

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PortfolioApp, ProjectInteractions, utils };
}