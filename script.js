document.addEventListener('DOMContentLoaded', () => {
    const initAOS = () => {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true,
                mirror: false
            });
        }
    };

    try {
        initAOS();
    } catch (e) {
        console.error("Initialization error:", e);
    }

    // Glassmorphism Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Typing Effect
    const typingElement = document.getElementById('typing-effect');
    const texts = ["Healthcare Administration Aspirant", "English Graduate", "Future Healthcare Leader"];
    let count = 0;
    let index = 0;
    let currentText = "";
    let letter = "";

    function type() {
        if (count === texts.length) {
            count = 0;
        }
        currentText = texts[count];
        letter = currentText.slice(0, ++index);

        typingElement.textContent = letter;
        if (letter.length === currentText.length) {
            count++;
            index = 0;
            setTimeout(type, 2000);
        } else {
            setTimeout(type, 100);
        }
    }
    type();

    // Scroll Progress Indicator
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.querySelector('.scroll-progress').style.width = scrolled + "%";
    });

    // Cursor Glow Effect
    const cursorGlow = document.querySelector('.cursor-glow');
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });

    // Particles System (Light Version)
    const hero = document.getElementById('hero');
    if (hero && typeof gsap !== 'undefined') {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles-container';
        hero.appendChild(particlesContainer);

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const size = Math.random() * 10 + 5;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particlesContainer.appendChild(particle);

            gsap.to(particle, {
                y: "-=100",
                x: "+=" + (Math.random() * 50 - 25),
                opacity: 0,
                duration: Math.random() * 3 + 2,
                repeat: -1,
                ease: "power1.out",
                delay: Math.random() * 5
            });
        }
    }

    // Cinematic 3D Tilt Effect (2026 Standard)
    const profileFrame = document.querySelector('.image-frame');
    if (profileFrame && typeof gsap !== 'undefined') {
        profileFrame.addEventListener('mousemove', (e) => {
            const rect = profileFrame.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            gsap.to(profileFrame, {
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.5,
                ease: "power2.out",
                transformPerspective: 1000
            });

            // Move holographic shimmer position
            profileFrame.style.setProperty('--shimmer-x', `${(x / rect.width) * 100}%`);
            profileFrame.style.setProperty('--shimmer-y', `${(y / rect.height) * 100}%`);
        });

        profileFrame.addEventListener('mouseleave', () => {
            gsap.to(profileFrame, {
                rotateX: 0,
                rotateY: 0,
                duration: 1.2,
                ease: "elastic.out(1, 0.3)"
            });
        });
    }

    // Skill Bar Animation on Scroll
    const skillBars = document.querySelectorAll('.skill-progress');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = entry.target.getAttribute('data-width');
                entry.target.style.width = targetWidth;
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => observer.observe(bar));

    // Circular Progress Animation
    const skillCircles = document.querySelectorAll('.skill-circle .prog');
    const circleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const perc = entry.target.getAttribute('data-perc');
                const offset = 283 - (283 * perc) / 100;
                entry.target.style.strokeDashoffset = offset;
            }
        });
    }, { threshold: 0.5 });

    skillCircles.forEach(circle => circleObserver.observe(circle));

    // Counter Animation
    const counters = document.querySelectorAll('.counter');
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                let current = 0;
                const increment = target / 50;
                const updateCount = () => {
                    if (current < target) {
                        current += increment;
                        entry.target.innerText = Math.ceil(current);
                        setTimeout(updateCount, 20);
                    } else {
                        entry.target.innerText = target;
                    }
                };
                updateCount();
                countObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => countObserver.observe(counter));

    // Smooth Scrolling for Nav Links
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({
                behavior: 'smooth'
            });

            // Active Link State
            document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Mobile Menu Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinksContainer = document.querySelector('.nav-links');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });

    // CV Download Tracker
    const downloadBtn = document.querySelector('a[href="#"].btn-primary');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('CV Download initiated');
            alert('CV Download started! (Mock tracking active)');
        });
    }

    // Modal Handling
    window.openModal = function (projectId) {
        document.getElementById(projectId + '-modal').classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeButtons = document.querySelectorAll('.close-modal');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
            document.body.style.overflow = 'auto';
        });
    });

    // Contact Form Logic (Mock)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            setTimeout(() => {
                btn.innerHTML = 'Message Sent! <i class="ph-duotone ph-check-circle"></i>';
                contactForm.reset();
                setTimeout(() => {
                    btn.innerHTML = originalText;
                }, 3000);
            }, 1500);
        });
    }
});
