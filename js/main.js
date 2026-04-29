/* ============================================
   VTRENDD FAMILY SALON — Main JavaScript
============================================ */

// ===== CONFIG =====
const WHATSAPP_NUMBER = "917477414777"; // Replace with actual number e.g. 919876543210
const SALON_NAME = "VTrendd Family Salon";

// ===== WHATSAPP MESSAGE BUILDERS =====
const WA = {
    booking: (name, service, date, time) =>
        `Hello ${SALON_NAME}! 👋\n\n*Appointment Request*\n\n` +
        `👤 *Name:* ${name}\n` +
        `💇 *Service:* ${service}\n` +
        `📅 *Date:* ${date}\n` +
        `🕐 *Time:* ${time}\n\n` +
        `Please confirm my booking. Thank you! ✨`,

    service: (serviceName) =>
        `Hello ${SALON_NAME}! 👋\n\n` +
        `I'm interested in *${serviceName}* service.\n\n` +
        `Could you please share more details about pricing and availability? 😊`,

    academy: (name, phone, course) =>
        `Hello ${SALON_NAME}! 👋\n\n*Academy Enrollment Request*\n\n` +
        `👤 *Name:* ${name}\n` +
        `📞 *Phone:* ${phone}\n` +
        `🎓 *Course Interest:* ${course}\n\n` +
        `I'm interested in enrolling. Please guide me further. Thank you! 🌟`,

    general: () =>
        `Hello ${SALON_NAME}! 👋\n\n` +
        `I'd like to know more about your services and availability.\n\n` +
        `Could you please help me? Thank you! 💫`,

    offer: () =>
        `Hello ${SALON_NAME}! 👋\n\n` +
        `I saw your *50% OFF* offers!\n\n` +
        `Could you please share more details about the ongoing discounts? 🎉`,
};

const openWA = (msg) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
};

// ===== PRELOADER =====
window.addEventListener('load', () => {
    setTimeout(() => {
        const pre = document.getElementById('preloader');
        if (pre) pre.classList.add('hidden');
    }, 2000);
});

// ===== NAVBAR =====
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
});

hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== OFFER POPUP (shows after 3 seconds) =====
setTimeout(() => {
    const popup = document.getElementById('offerPopup');
    if (popup && !sessionStorage.getItem('popup_seen')) {
        popup.classList.add('active');
        sessionStorage.setItem('popup_seen', '1');
    }
}, 3000);

document.getElementById('popupClose')?.addEventListener('click', () => {
    document.getElementById('offerPopup')?.classList.remove('active');
});
document.getElementById('offerPopup')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove('active');
});
document.getElementById('popupClaimBtn')?.addEventListener('click', () => {
    document.getElementById('offerPopup')?.classList.remove('active');
    openWA(WA.offer());
});

// ===== BOOKING FORM =====
document.getElementById('bookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const name = f.querySelector('[name="name"]').value.trim();
    const phone = f.querySelector('[name="phone"]').value.trim();
    const service = f.querySelector('[name="service"]').value;
    const date = f.querySelector('[name="date"]').value;
    const time = f.querySelector('[name="time"]').value;
    const notes = f.querySelector('[name="notes"]').value.trim();

    if (!name || !phone || !service || !date || !time) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    let msg = WA.booking(name, service, date, time);
    if (notes) msg += `\n\n📝 *Additional Notes:* ${notes}`;
    msg += `\n\n📱 *Contact:* ${phone}`;

    openWA(msg);
    showToast('Redirecting to WhatsApp...', 'success');
    f.reset();
});

// ===== ACADEMY FORM =====
document.getElementById('academyForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const name = f.querySelector('[name="student_name"]').value.trim();
    const phone = f.querySelector('[name="student_phone"]').value.trim();
    const course = f.querySelector('[name="course"]').value;
    const exp = f.querySelector('[name="experience"]').value;

    if (!name || !phone || !course) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    let msg = WA.academy(name, phone, course);
    if (exp) msg += `\n📊 *Experience Level:* ${exp}`;

    openWA(msg);
    showToast('Redirecting to WhatsApp...', 'success');
    f.reset();
});

// ===== SERVICE BOOK BUTTONS =====
document.querySelectorAll('[data-service-book]').forEach(btn => {
    btn.addEventListener('click', () => {
        const service = btn.getAttribute('data-service-book');
        openWA(WA.service(service));
    });
});

// ===== GENERAL WHATSAPP BUTTON =====
document.getElementById('whatsappBtn')?.addEventListener('click', () => {
    openWA(WA.general());
});

// ===== SERVICES FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const serviceCards = document.querySelectorAll('.service-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-filter');

        serviceCards.forEach(card => {
            const cardCat = card.getAttribute('data-category');
            if (cat === 'all' || cardCat === cat) {
                card.style.display = '';
                card.style.animation = 'fade-up 0.4s ease both';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ===== TOAST NOTIFICATIONS =====
function showToast(msg, type = 'info') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span> ${msg}`;

    Object.assign(toast.style, {
        position: 'fixed', bottom: '100px', right: '28px', zIndex: '9997',
        background: type === 'success' ? 'rgba(37,211,102,0.15)' : type === 'error' ? 'rgba(239,68,68,0.15)' : 'rgba(201,149,106,0.15)',
        border: `1px solid ${type === 'success' ? 'rgba(37,211,102,0.4)' : type === 'error' ? 'rgba(239,68,68,0.4)' : 'rgba(201,149,106,0.4)'}`,
        color: 'var(--text-main)', padding: '12px 20px', borderRadius: '50px',
        fontSize: '0.8rem', fontWeight: '500', backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', gap: '10px',
        animation: 'fade-up 0.3s ease both',
        transition: 'opacity 0.3s ease',
    });

    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
}

// ===== DATE MIN =====
const dateInput = document.querySelector('[name="date"]');
if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
}

// ===== SMOOTH ANCHOR SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const top = target.getBoundingClientRect().top + window.scrollY - 90;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let curr = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) curr = s.id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.toggle('active-link', a.getAttribute('href') === `#${curr}`);
    });
});