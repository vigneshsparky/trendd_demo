# 🌸 VTrendd Family Salon — Website

## 📁 Folder Structure

```
vtrendd/
├── index.html          → Main website (all sections)
├── css/
│   └── style.css       → All styles (dark luxury rose gold theme)
├── js/
│   └── main.js         → All JavaScript + WhatsApp logic
├── images/             → Add your own images here
│   ├── logo.png        → Your salon logo
│   ├── hero.jpg        → Hero section photo
│   ├── about-1.jpg     → About section main photo
│   ├── about-2.jpg     → About section secondary photo
│   └── gallery/        → Gallery before/after photos
└── README.md           → This file
```

---

## ⚡ Quick Setup

### 1. Update WhatsApp Number
Open `js/main.js` and change line 4:
```js
const WHATSAPP_NUMBER = "919876543210"; // ← Replace with your number (91 + 10 digits, no spaces)
```
Example: For +91 98765 43210 → use `"919876543210"`

---

### 2. Replace Images
Replace Unsplash links in `index.html` with your own photos:
```html
<img src="images/hero.jpg" ...>       ← Hero section
<img src="images/about-1.jpg" ...>    ← About section
<img src="images/gallery/1.jpg" ...>  ← Gallery
```

---

### 3. Update Contact Info
In `index.html`, search and replace:
- `+91 98765 43210` → Your actual phone number
- `919876543210` in all `href="https://wa.me/..."` links

---

## 🎯 WhatsApp Message Formats

All forms send pre-formatted WhatsApp messages:

### Booking Message:
```
Hello VTrendd Family Salon! 👋

*Appointment Request*

👤 Name: [Customer Name]
💇 Service: [Selected Service]
📅 Date: [Selected Date]
🕐 Time: [Selected Time]

Please confirm my booking. Thank you! ✨
📱 Contact: [Phone Number]
```

### Academy Enrollment:
```
Hello VTrendd Family Salon! 👋

*Academy Enrollment Request*

👤 Name: [Student Name]
📞 Phone: [Phone]
🎓 Course Interest: [Course]

I'm interested in enrolling. Please guide me further. Thank you! 🌟
```

### Service Enquiry:
```
Hello VTrendd Family Salon! 👋

I'm interested in [Service Name] service.
Could you please share more details about pricing and availability? 😊
```

---

## 🌟 Features Included

- ✅ Preloader animation
- ✅ Scrolling offer ticker banner
- ✅ Auto popup offer (3 sec delay, once per session)
- ✅ Sticky navbar with scroll effect
- ✅ Mobile hamburger menu
- ✅ Service filter buttons (Hair, Skin, Nails, Makeup, Laser)
- ✅ Booking form → WhatsApp with pre-filled message
- ✅ Academy enrollment form → WhatsApp
- ✅ All service "Book" buttons → WhatsApp
- ✅ Floating WhatsApp button (bottom right)
- ✅ Google Maps embed
- ✅ Scroll-reveal animations
- ✅ Toast notifications
- ✅ Fully responsive (mobile + tablet + desktop)
- ✅ Dark luxury rose-gold premium theme
- ✅ Cormorant Garamond + Playfair Display + Montserrat fonts

---

## 📱 How to Test

1. Open `index.html` in any browser
2. All WhatsApp buttons will open wa.me with pre-filled text
3. Test on mobile — fully responsive

---

## 🔧 To Customize Colors

Edit CSS variables at the top of `css/style.css`:
```css
--rose-gold: #C9956A;   /* Main brand color */
--dark: #0F0A07;        /* Background */
--cream: #FAF5EF;       /* Light accents */
```