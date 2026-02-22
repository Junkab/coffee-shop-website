// Main Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
        });

        // mobile closer of menu
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
}

// home page newsletter pop up
function initNewsletterModal() {
    const newsletterBtn = document.getElementById('newsletterBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const closeModal = document.getElementById('closeModal');

    if (!newsletterBtn || !modalOverlay) return;

    // pop up for first visits
    if (!localStorage.getItem('visited')) {
        setTimeout(() => {
            modalOverlay.style.display = 'flex';
        }, 2000);
        localStorage.setItem('visited', 'true');
    }

    const closeNewsletterModal = () => {
        modalOverlay.style.display = 'none';
    };

    newsletterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modalOverlay.style.display = 'flex';
    });

    closeModal.addEventListener('click', closeNewsletterModal);

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeNewsletterModal();
        }
    });

    // submission of form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thanks for subscribing! Your 10% discount code will be emailed shortly.');
            closeNewsletterModal();
            newsletterForm.reset();
        });
    }
}

// shopping basket counter
function initCartCounter() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount && !window.location.pathname.includes('cart.html')) {
        const cart = JSON.parse(localStorage.getItem('beanBoutiqueCart')) || [];
        cartCount.textContent = cart.length;
    }
}

document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
    initNewsletterModal();
    initCartCounter();
});

// Slideshow movement
document.addEventListener('DOMContentLoaded', function () {
    const slides = document.getElementById('slides');
    const slideElements = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const slideDots = document.getElementById('slideDots');
    const currentSlideSpan = document.getElementById('currentSlide');
    const totalSlidesSpan = document.getElementById('totalSlides');

    let currentSlideIndex = 0;
    const totalSlides = slideElements.length;
    let slideInterval;

    // slides count
    totalSlidesSpan.textContent = totalSlides;

    // slide dots
    slideElements.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        slideDots.appendChild(dot);
    });

    // slide position update
    function updateSlide() {
        slides.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
        updateDots();
        currentSlideSpan.textContent = currentSlideIndex + 1;
    }

    // dot indicators update
    function updateDots() {
        document.querySelectorAll('.dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlideIndex);
        });
    }

    // slide allocation
    function goToSlide(index) {
        currentSlideIndex = index;
        if (currentSlideIndex < 0) currentSlideIndex = totalSlides - 1;
        if (currentSlideIndex >= totalSlides) currentSlideIndex = 0;
        updateSlide();
        resetInterval();
    }

    // slide changing
    function nextSlide() {
        goToSlide(currentSlideIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentSlideIndex - 1);
    }

    // slideshow automatic play
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000); 
    }

    // user interaction slide movement
    function resetInterval() {
        clearInterval(slideInterval);
        startSlideShow();
    }

    // changing event
    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });

    // hover to stop slide
    slides.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });

    slides.addEventListener('mouseleave', () => {
        startSlideShow();
    });

    // navigation using keyboard
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetInterval();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetInterval();
        }
    });

    // start slideshow 
    updateSlide();
    startSlideShow();

    // Connect CTA to pop ups
    const newsletterCtaBtn = document.getElementById('newsletterCtaBtn');
    if (newsletterCtaBtn) {
        newsletterCtaBtn.addEventListener('click', function (e) {
            e.preventDefault();
            document.getElementById('newsletterBtn').click();
        });
    }
});

// machines page
// setting functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const equipmentCards = document.querySelectorAll('.equipment-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        // Filters section
        equipmentCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Adding to basket
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function () {
        let count = parseInt(document.querySelector('.cart-count').textContent);
        document.querySelector('.cart-count').textContent = count + 1;
        alert('Equipment added to cart!');
    });
});

// pick coffee section
// animated search
const searchInput = document.getElementById('searchInput');
const coffeeCards = document.querySelectorAll('.coffee-card');

searchInput.addEventListener('input', function () {
    const query = this.value.toLowerCase();
    coffeeCards.forEach(card => {
        const text = card.getAttribute('data-name') + ' ' +
            card.getAttribute('data-origin') + ' ' +
            card.getAttribute('data-notes');
        if (text.toLowerCase().includes(query)) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 50);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.9)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
});

// Adding to basket
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function () {
        let count = parseInt(document.querySelector('.cart-count').textContent);
        document.querySelector('.cart-count').textContent = count + 1;
        alert('Coffee added to cart!');
    });
});


// services section
// adding to basket
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function () {
        let count = parseInt(document.querySelector('.cart-count').textContent);
        document.querySelector('.cart-count').textContent = count + 1;
        alert('Added to cart!');
    });
});

// Services buttons
document.querySelectorAll('.plan-card .btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const planName = this.closest('.plan-card').querySelector('h4').textContent;
        alert(`You've selected the ${planName} subscription. In a real implementation, this would redirect to a checkout page with recurring billing setup.`);
    });
});


// activities section
// form management
document.getElementById('eventRegistrationForm').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Thank you! Your registration has been submitted. We\'ll email you confirmation shortly.');
    this.reset();
});

// buttons of registration
document.querySelectorAll('.register-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const eventTitle = this.closest('.event-card').querySelector('h3').textContent;
        document.getElementById('eventSelect').value = eventTitle.toLowerCase().includes('tasting') ? 'tasting' :
            eventTitle.toLowerCase().includes('pour') ? 'pour-over' : 'roaster';
        document.getElementById('eventRegistrationForm').scrollIntoView({ behavior: 'smooth' });
    });
});