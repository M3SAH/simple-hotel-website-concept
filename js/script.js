document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navigation Logic
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    // Sticky Navigation
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navbar.classList.toggle('menu-open'); // Force dark text/bars when menu is open
    });

    // Close mobile menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navbar.classList.remove('menu-open');
        });
    });

    // 2. Smooth Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        for (let i = 0; i < revealElements.length; i++) {
            let windowHeight = window.innerHeight;
            let elementTop = revealElements[i].getBoundingClientRect().top;
            let elementVisible = 100; // Trigger slightly earlier on mobile
            if (elementTop < windowHeight - elementVisible) {
                revealElements[i].classList.add('active');
            }
        }
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once on load

    // 3. Lightbox Gallery
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const closeLightbox = document.querySelector('.close-lightbox');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            lightbox.style.display = 'flex';
            setTimeout(() => {
                lightboxImg.src = item.src;
            }, 50);
        });
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.style.display = 'none';
        lightboxImg.src = '';
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            lightbox.style.display = 'none';
            lightboxImg.src = '';
        }
    });

    // 4. WhatsApp Booking Handler
    const waNumber = "1234567890"; // Replace with real hotel number

    // Handler for room card buttons
    document.querySelectorAll('.btn-book-wa').forEach(button => {
        button.addEventListener('click', (e) => {
            const roomName = e.target.getAttribute('data-room');
            const message = `Hello, I am interested in booking the ${roomName}. Could you please provide more details?`;
            const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        });
    });

    // Handler for main booking form
    const bookingForm = document.getElementById('whatsapp-form');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const checkin = document.getElementById('checkin').value;
        const checkout = document.getElementById('checkout').value;
        const roomType = document.getElementById('room-type').value;

        const fullMessage = `Premium Booking Request:
Name: ${name}
Check-in: ${checkin}
Check-out: ${checkout}
Room Type: ${roomType}`;

        const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(fullMessage)}`;
        window.open(url, '_blank');
    });
});