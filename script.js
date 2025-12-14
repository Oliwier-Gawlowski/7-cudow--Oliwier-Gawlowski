let currentSlideIndex = 0;
let currentMapIndex = 0;
const slides = document.querySelectorAll('.slide');
const mapSlides = document.querySelectorAll('.map-item');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    const dots = document.querySelectorAll('.dot');
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlideIndex = (index + slides.length) % slides.length;
    
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
    
    const track = document.querySelector('.slider-track');
    track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
}

function changeSlide(direction) {
    showSlide(currentSlideIndex + direction);
}

function goToSlide(index) {
    showSlide(index);
}

function showMap(index) {
    mapSlides.forEach(slide => slide.classList.remove('active'));
    
    currentMapIndex = (index + mapSlides.length) % mapSlides.length;
    
    mapSlides[currentMapIndex].classList.add('active');
    
    const track = document.querySelector('.maps-slider');
    track.style.transform = `translateX(-${currentMapIndex * 100}%)`;
}

function changeMap(direction) {
    showMap(currentMapIndex + direction);
}

setInterval(() => {
    changeSlide(1);
}, 7000);

setInterval(() => {
    changeMap(1);
}, 10000);

const form = document.querySelector('.survey-form');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nameInput = document.getElementById('user-name');
    const favoriteSelected = document.querySelector('input[name="favorite"]:checked');
    
    if (!favoriteSelected) {
        alert('Wybierz najciekawszy cud!');
        return;
    }
    
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Wysłano!';
    submitBtn.style.background = 'linear-gradient(45deg, #4CAF50, #2E7D32)';
    
    setTimeout(() => {
        alert(`Dziękujemy za wypełnienie ankiety${nameInput.value ? ', ' + nameInput.value : ''}!`);
        submitBtn.textContent = originalText;
        submitBtn.style.background = 'linear-gradient(45deg, var(--lime), var(--lime-dark))';
    }, 1000);
});

document.querySelector('.reset-btn').addEventListener('click', function() {
    setTimeout(() => {
        alert('Formularz został wyczyszczony');
    }, 100);
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        if(this.getAttribute('href') === '#') return;
        
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    showSlide(0);
    showMap(0);
});