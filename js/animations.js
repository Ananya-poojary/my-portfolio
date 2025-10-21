// Scroll Animation Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Initialize scroll animations after a short delay to ensure DOM is ready
setTimeout(() => {
    document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.observe(el);
    });
}, 500);
