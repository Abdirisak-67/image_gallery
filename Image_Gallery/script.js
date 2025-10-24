const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

function setTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    themeIcon.textContent = isDark ? '🌙' : '☀️';
}

// Load theme from localStorage
const savedTheme = localStorage.getItem('theme');
const isDark = savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
setTheme(isDark);

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    const currentlyDark = document.body.classList.contains('dark-mode');
    setTheme(!currentlyDark);
    localStorage.setItem('theme', !currentlyDark ? 'dark' : 'light');
});

// Image Gallery Modal Functionality (only on Home page)
const gallery = document.getElementById('gallery');
if (gallery) {
    const images = Array.from(gallery.querySelectorAll('img'));
    const fullImgBox = document.getElementById('fullImgBox');
    const fullImg = document.getElementById('fullImg');
    const closeBtn = document.getElementById('closeFullImg');
    const prevBtn = document.getElementById('prevImg');
    const nextBtn = document.getElementById('nextImg');
    let currentIndex = 0;

    function openFullImg(index) {
        currentIndex = index;
        fullImgBox.style.display = 'flex';
        fullImg.src = images[currentIndex].src;
    }

    function closeFullImg() {
        fullImgBox.style.display = 'none';
    }

    function showNextImg() {
        currentIndex = (currentIndex + 1) % images.length;
        fullImg.src = images[currentIndex].src;
    }

    function showPrevImg() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        fullImg.src = images[currentIndex].src;
    }

    images.forEach((img, idx) => {
        img.addEventListener('click', () => openFullImg(idx));
    });
    closeBtn.addEventListener('click', closeFullImg);
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showNextImg(); });
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showPrevImg(); });

    // Close when clicking outside the image
    fullImgBox.addEventListener('click', function(e) {
        if (e.target === fullImgBox) {
            closeFullImg();
        }
    });
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (fullImgBox.style.display === 'flex') {
            if (e.key === 'ArrowRight') showNextImg();
            if (e.key === 'ArrowLeft') showPrevImg();
            if (e.key === 'Escape') closeFullImg();
        }
    });
}

// Responsive Menu Toggle (for mobile)
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('open');
        // Change icon for open/close
        const menuIcon = document.getElementById('menu-icon');
        if (mainNav.classList.contains('open')) {
            menuIcon.textContent = '✖';
        } else {
            menuIcon.textContent = '☰';
        }
    });
    // Optional: close menu when a link is clicked (mobile UX)
    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('open')) {
                mainNav.classList.remove('open');
                document.getElementById('menu-icon').textContent = '☰';
            }
        });
    });
}