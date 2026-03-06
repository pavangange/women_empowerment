// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-in-out'
});

// Navbar Scroll Effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const backToTop = document.getElementById('backToTop');
    
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    if (backToTop) {
        if (window.scrollY > 500) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    }
});

// Smooth Scrolling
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

        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            navbarCollapse.classList.remove('show');
        }
    });
});

// Back to Top
document.getElementById('backToTop')?.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Contact Form
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
});

// Counter Animation
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;

        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.innerText = Math.floor(progress * (end - start) + start) + '%';

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };

    window.requestAnimationFrame(step);
}

// Stats Observer
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const statValues = document.querySelectorAll('.stat-item h2');

            statValues.forEach(stat => {
                const value = parseInt(stat.innerText);
                animateCounter(stat, 0, value, 2000);
            });

            statsObserver.unobserve(entry.target);
        }

    });

}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-container');

if (statsSection) {
    statsObserver.observe(statsSection);
}

// Parallax Effect
window.addEventListener('scroll', () => {

    const heroSection = document.querySelector('.hero-section');

    if(heroSection){
        const scrolled = window.pageYOffset;
        heroSection.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }

});

// Donation Amount Selection
document.querySelectorAll('.amount-btn').forEach(btn => {

    btn.addEventListener('click', function() {

        document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');

    });

});

// Volunteer Form
document.getElementById('volunteerForm')?.addEventListener('submit', function(e) {

    e.preventDefault();

    alert('Thank you for volunteering! We will contact you soon.');

    this.reset();

});

// Donate Now
document.querySelector('.donate-now')?.addEventListener('click', function() {

    const amount =
        document.querySelector('.custom-amount')?.value ||
        document.querySelector('.amount-btn.active')?.innerText ||
        '500';

    alert(`Thank you for your donation of ₹${amount}!`);

});

// Progress Circles
function animateProgressCircles() {

    document.querySelectorAll('.progress-circle').forEach(circle => {

        const progress = circle.dataset.progress;

        circle.style.background =
            `conic-gradient(#FF6B6B ${progress}%, #f0f0f0 0)`;

    });

}


// Testimonial Slider
const track = document.getElementById('testimonialTrack');
const prevBtn = document.getElementById('testiPrev');
const nextBtn = document.getElementById('testiNext');
const dots = document.querySelectorAll('#testiDots .dot');

if (track) {

    const scrollAmount = () => {

        const card = track.querySelector('.testimonial-card');
        return card ? card.offsetWidth + 30 : 300;

    };

    const updateDots = () => {

        const index = Math.round(track.scrollLeft / scrollAmount());

        dots.forEach((dot, i) => {

            dot.classList.toggle('active', i === index);

        });

    };

    const slideNext = () => {

        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {

            track.scrollTo({
                left: 0,
                behavior: 'smooth'
            });

        }

        else {

            track.scrollBy({
                left: scrollAmount(),
                behavior: 'smooth'
            });

        }

    };

    const slidePrev = () => {

        if (track.scrollLeft <= 0) {

            track.scrollTo({
                left: track.scrollWidth,
                behavior: 'smooth'
            });

        }

        else {

            track.scrollBy({
                left: -scrollAmount(),
                behavior: 'smooth'
            });

        }

    };

    let autoSlide = setInterval(slideNext, 4000);

    const resetInterval = () => {

        clearInterval(autoSlide);
        autoSlide = setInterval(slideNext, 4000);

    };

    nextBtn?.addEventListener('click', () => {

        slideNext();
        resetInterval();

    });

    prevBtn?.addEventListener('click', () => {

        slidePrev();
        resetInterval();

    });

    track.addEventListener('scroll', updateDots);

    dots.forEach((dot, index) => {

        dot.addEventListener('click', () => {

            track.scrollTo({
                left: index * scrollAmount(),
                behavior: 'smooth'
            });

            resetInterval();

        });

    });

}


// Dummy function to remove console error
function updateTestimonial() {
    return;
}


// Initialize
document.addEventListener('DOMContentLoaded', function() {

    animateProgressCircles();
    updateTestimonial();

    const yearElement = document.querySelector('.footer .text-center p');

    if (yearElement) {

        const currentYear = new Date().getFullYear();

        yearElement.innerHTML =
            yearElement.innerHTML.replace('2024', currentYear);

    }

});


// Active nav link on scroll
window.addEventListener('scroll', () => {

    let current = '';

    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (pageYOffset >= sectionTop - 200) {

            current = section.getAttribute('id');

        }

    });

    document.querySelectorAll('.nav-link').forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === `#${current}`) {

            link.classList.add('active');

        }

    });

});