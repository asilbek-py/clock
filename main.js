// DOM elementlari
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const ampmElement = document.getElementById('ampm');
const dateElement = document.getElementById('date');
const themeToggle = document.getElementById('themeToggle');
const formatToggle = document.getElementById('formatToggle');

// O'zgaruvchilar
let is24HourFormat = false;
let isDarkTheme = true;

// Vaqtni yangilash funksiyasi
function updateTime() {
    const now = new Date();
    
    // Soat, daqiqa, soniya
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    
    // AM/PM format
    let ampm = 'AM';
    
    if (!is24HourFormat) {
        ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
    }
    
    // Nol qo'shish (agar bir xonali bo'lsa)
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    
    // HTML elementlarini yangilash
    hoursElement.textContent = hours;
    minutesElement.textContent = minutes;
    secondsElement.textContent = seconds;
    ampmElement.textContent = is24HourFormat ? '' : ampm;
    
    // Sana
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateElement.textContent = now.toLocaleDateString('uz-UZ', options);
}

// Tema almashish
themeToggle.addEventListener('click', () => {
    isDarkTheme = !isDarkTheme;
    
    if (isDarkTheme) {
        document.body.style.backgroundColor = '#000';
        themeToggle.textContent = 'Oq Fon';
    } else {
        document.body.style.backgroundColor = '#fff';
        themeToggle.textContent = 'Qora Fon';
    }
});

// Format almashish
formatToggle.addEventListener('click', () => {
    is24HourFormat = !is24HourFormat;
    formatToggle.textContent = is24HourFormat ? '12 soatlik format' : '24 soatlik format';
    updateTime();
});

// Har soniyada yangilash
setInterval(updateTime, 1000);

// Dastlabki yangilash
updateTime();

// Qo'shimcha: Vaqt elementlariga bosilganda animatsiya
[hoursElement, minutesElement, secondsElement].forEach(element => {
    element.addEventListener('click', () => {
        element.style.transform = 'scale(1.1)';
        element.style.backgroundColor = 'rgba(255, 0, 0, 0.3)';
        
        setTimeout(() => {
            element.style.transform = 'scale(1)';
            element.style.backgroundColor = 'rgba(20, 20, 20, 0.7)';
        }, 300);
    });
});