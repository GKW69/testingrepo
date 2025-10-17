function navigateToPage(page: string): void {
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.classList.remove('active'));
    if (page === 'home') {
        document.getElementById('home-page')?.classList.add('active');
        document.body.classList.remove('pricing-page');
    } else if (page === 'pricing') {
        document.getElementById('pricing-page')?.classList.add('active');
        document.body.classList.add('pricing-page');
    }
    document.getElementById('sidebar')?.classList.remove('active');
    document.getElementById('hamburger')?.classList.remove('active');
    window.scrollTo(0, 0);
}

const heroTextEl = document.getElementById('heroText');
const sequences = [
    { text: 'Welcome to Vyse', once: true },
    { text: 'Improve Your Experience With Vyse', duration: 3000 },
    { text: 'The Ultimate Future of Services', loop: true },
    { text: 'The Ultimate Alt Gen Services', loop: true },
    { text: 'The Ultimate Members Services', loop: true },
    { text: 'The Ultimate Followers Services', loop: true },
    { text: 'Improve Your Experience With Vyse', stable: true }
];
let currentSequence = 0;
let currentText = '';
let targetText = '';
let charIndex = 0;
let isDeleting = false;
let showCursor = true;

function highlightWords(text: string): string {
    const keywords = ['Vyse', 'Future', 'Alt Gen', 'Members', 'Followers'];
    let result = text;
    keywords.forEach(keyword => {
        if (result.includes(keyword)) {
            result = result.replace(new RegExp(keyword, "g"), `<span class="shiny-text">${keyword}</span>`);
        }
    });
    return result;
}

function typeText(): void {
    const sequence = sequences[currentSequence];
    targetText = sequence.text;
    if (!isDeleting && charIndex <= targetText.length) {
        currentText = targetText.substring(0, charIndex);
        charIndex++;
    } else if (isDeleting && charIndex >= 0) {
        currentText = targetText.substring(0, charIndex);
        charIndex--;
    }
    if (heroTextEl) {
       heroTextEl.innerHTML = highlightWords(currentText) + (showCursor ? '<span class="typing-cursor"></span>' : '');
    }
    
    let speed = isDeleting ? 30 : 75;
    if (!isDeleting && charIndex > targetText.length) {
        if (sequence.stable) {
            if (heroTextEl) heroTextEl.innerHTML = highlightWords(currentText);
            return;
        }
        speed = sequence.duration || 2000;
        setTimeout(() => {
            isDeleting = true;
            typeText();
        }, speed);
        return;
    }
    if (isDeleting && charIndex < 0) {
        isDeleting = false;
        currentSequence++;
        if (currentSequence >= sequences.length) {
            currentSequence = sequences.findIndex(s => s.stable) || 1;
        }
        charIndex = 0;
        setTimeout(typeText, 500);
        return;
    }
    setTimeout(typeText, speed);
}

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    if (hamburger && sidebar) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            sidebar.classList.toggle('active');
        });
    }

    document.querySelectorAll('[data-page]').forEach(el => {
        el.addEventListener('click', () => {
            if (el instanceof HTMLElement && el.dataset.page) {
                navigateToPage(el.dataset.page);
            }
        });
    });
    
    setTimeout(typeText, 500);

    const features = document.getElementById('features');
    if (features) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    features.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });
        observer.observe(features);
    }
    
    const featureCards = document.querySelectorAll<HTMLElement>('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mousemove', (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            if (item) item.classList.toggle('active');
        });
    });
});
