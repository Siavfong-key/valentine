// Address the QR code points to. Leave empty to use this page's own address,
// or put your live website link here, e.g. 'https://yourname.github.io/valentines-card/'
const SHARE_URL = '';

// Countdown Timer
function nextValentines(now) {
    let d = new Date(now.getFullYear(), 1, 14);
    if (now > d) {
        d = new Date(now.getFullYear() + 1, 1, 14);
    }
    return d;
}
function updateCountdown() {
    const now = new Date();
    const valentinesDate = nextValentines(now);
    const diff = valentinesDate - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('countdown').textContent =
        `${days}d ${hours}h ${minutes}m ${seconds}s`;
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Keep the subtitle year in step with the countdown
document.getElementById('subtitle').textContent =
    'February 14, ' + nextValentines(new Date()).getFullYear();

// Floating Hearts
const hearts = ['💕', '💖', '💗', '💓', '💝', '❤️', '💞', '✨'];
const container = document.getElementById('hearts');

if (container) {
    for (let i = 0; i < 40; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heart.style.animationDelay = (Math.random() * 8) + 's';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        container.appendChild(heart);
    }
}

// Gift Modal
function openGift() {
    document.getElementById('giftModal').classList.add('show');
}
function closeGift(event) {
    if (event.target.classList.contains('modal') ||
        event.target.classList.contains('modal-close')) {
        document.getElementById('giftModal').classList.remove('show');
    }
}

// QR Code (people scan it to open this page)
const qrBox = document.getElementById('qrcode');
if (qrBox && typeof QRCode !== 'undefined') {
    new QRCode(qrBox, {
        text: SHARE_URL || window.location.href,
        width: 140,
        height: 140,
        colorDark: '#8b0a50',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
    });
}

// Balloons: float up, sway, click to pop
const balloonColors = ['#ff1493', '#ff69b4', '#ff4d6d', '#c2185b', '#ffb3d9', '#e91e63'];
const balloonBox = document.getElementById('balloons');
function makeBalloon() {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.style.setProperty('--c', balloonColors[Math.floor(Math.random() * balloonColors.length)]);
    b.style.left = (Math.random() * 92) + '%';
    b.style.animationDuration = (Math.random() * 8 + 10) + 's, ' + (Math.random() * 2 + 2.5) + 's';
    b.style.animationDelay = (-Math.random() * 14) + 's, 0s';
    b.addEventListener('click', () => {
        b.classList.add('pop');
        setTimeout(() => { b.remove(); makeBalloon(); }, 260);
    });
    balloonBox.appendChild(b);
}
if (balloonBox) {
    for (let i = 0; i < 9; i++) makeBalloon();
}