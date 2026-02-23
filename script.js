const slidesData = [
    {
        city1: 'Rostov-on-Don',
        city2: 'LCD Admiral',
        area: '81 m2',
        time: '3.5 months',
        cost: 'Upon request'
    },
    {
        city1: 'Sochi',
        city2: 'Thieves',
        area: '105 m2',
        time: '4 months',
        cost: 'Upon request'
    },
    {
        city1: 'Rostov-on-Don',
        city2: 'Patriotic',
        area: '93 m2',
        time: '3 months',
        cost: 'Upon request'
    }
];

class ProjectsSlider {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.slide');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.prevBtn = document.querySelector('.control-prev');
        this.nextBtn = document.querySelector('.control-next');
        this.dotsContainer = document.querySelector('.slider-dots');

        this.init();
    }

    init() {
        this.createDots();
        this.dots = document.querySelectorAll('.dot');
        this.bindEvents();
        this.updateSlider();
    }

    createDots() {
        this.dotsContainer.innerHTML = '';
        for (let i = 0; i < this.slides.length; i++) {
            const dot = document.createElement('button');
            dot.className = 'dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('data-slide', i);
            dot.setAttribute('aria-label', `Слайд ${i + 1}`);
            this.dotsContainer.appendChild(dot);
        }
    }

    bindEvents() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const index = parseInt(e.currentTarget.dataset.slide, 10);
                this.goToSlide(index);
            });
        });

        this.prevBtn?.addEventListener('click', () => this.next());
        this.nextBtn?.addEventListener('click', () => this.prev());

        this.dotsContainer?.addEventListener('click', (e) => {
            const dot = e.target.closest('.dot');
            if (dot) {
                const index = parseInt(dot.dataset.slide, 10);
                this.goToSlide(index);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });

        this.initSwipe();
    }

    initSwipe() {
        let touchStartX = 0;
        let touchEndX = 0;

        const gallery = document.querySelector('.slider-gallery');
        if (!gallery) return;

        gallery.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        gallery.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                diff > 0 ? this.next() : this.prev();
            }
        }, { passive: true });
    }

    goToSlide(index) {
        this.currentSlide = (index + this.slides.length) % this.slides.length;
        this.updateSlider();
    }

    prev() {
        this.goToSlide(this.currentSlide - 1);
    }

    next() {
        this.goToSlide(this.currentSlide + 1);
    }

    updateSlider() {
        this.slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === this.currentSlide);
        });

        this.navLinks.forEach((link, i) => {
            link.classList.toggle('active', i === this.currentSlide);
        });

        this.dots?.forEach((dot, i) => {
            dot.classList.toggle('active', i === this.currentSlide);
        });

        this.updateProjectInfo();
    }

    updateProjectInfo() {
        const data = slidesData[this.currentSlide];
        if (!data) return;

        document.querySelector('[data-field="city1"]').textContent = data.city1;
        document.querySelector('[data-field="city2"]').textContent = data.city2;
        document.querySelector('[data-field="area"]').textContent = data.area;
        document.querySelector('[data-field="time"]').textContent = data.time;
        document.querySelector('[data-field="cost"]').textContent = data.cost;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ProjectsSlider();
});
