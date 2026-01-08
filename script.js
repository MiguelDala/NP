// ============================================
// CONFIGURAÇÕES INICIAIS
// ============================================

// Configuração do ano atual no footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// ============================================
// DARK MODE TOGGLE - MELHORADO
// ============================================
(function() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Verificar preferência salva ou preferência do sistema
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Aplicar tema inicial
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    html.setAttribute('data-theme', initialTheme);
    updateThemeIcon(initialTheme);
    
    // Função para atualizar ícone
    function updateThemeIcon(theme) {
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        }
    }
    
    // Toggle do tema com animação
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // Animação de transição suave
            html.style.transition = 'background-color 0.3s ease, color 0.3s ease';
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
            
            // Animação do botão
            themeToggle.style.transform = 'scale(0.9) rotate(180deg)';
            setTimeout(() => {
                themeToggle.style.transform = 'scale(1) rotate(0deg)';
            }, 300);
        });
    }
    
    // Escutar mudanças na preferência do sistema
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            html.setAttribute('data-theme', newTheme);
            updateThemeIcon(newTheme);
        }
    });
})();

// ============================================
// MENU MOBILE
// ============================================
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// ============================================
// SCROLL PROGRESS BAR
// ============================================
(function() {
    const scrollProgress = document.querySelector('.scroll-progress');
    
    if (scrollProgress) {
        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            scrollProgress.style.width = scrolled + '%';
        });
    }
})();

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
(function() {
    const navbar = document.getElementById('navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
})();

// ============================================
// BOTÃO VOLTAR AO TOPO
// ============================================
(function() {
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
})();

// ============================================
// FILTRO DE PUBLICAÇÕES
// ============================================
const filterButtons = document.querySelectorAll('.filter-btn');
const publicationItems = document.querySelectorAll('.publication-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class de todos os botões
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Adiciona active class ao botão clicado
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        
        publicationItems.forEach((item, index) => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                setTimeout(() => {
                    item.style.display = 'flex';
                    item.style.animation = 'fadeInUp 0.5s ease';
                }, index * 50);
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// ============================================
// SCROLL SUAVE PARA LINKS INTERNOS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.querySelector('#navbar').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// INTERSECTION OBSERVER - ANIMAÇÕES AO SCROLL
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.publication-item, .teaching-card, .info-card, .competencia-categoria, .experience-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// MAPA INTERATIVO COM LEAFLET
// ============================================
if (typeof L !== 'undefined') {
    const mapElement = document.getElementById('map');
    if (mapElement) {
        const ubiCoords = [40.277859, -7.508983];
        const map = L.map('map').setView(ubiCoords, 16);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        const marker = L.marker(ubiCoords)
            .addTo(map)
            .bindPopup('UBI - Covilhã')
            .openPopup();
        
        // Adicionar animação ao marker
        marker.on('mouseover', function() {
            this.openPopup();
        });
    }
}

// ============================================
// CARROSSEL AUTOMÁTICO DE DESTAQUES - MELHORADO
// ============================================
(function() {
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    const carouselItems = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.indicator');
    
    if (!carouselWrapper || carouselItems.length === 0) return;
    
    let currentSlide = 0;
    const totalSlides = carouselItems.length;
    const slideInterval = 8000; // 8 segundos entre slides
    let autoSlide;
    
    // Função para atualizar o slide com animação
    function updateSlide(index) {
        // Remove active de todos os slides e indicadores
        carouselItems.forEach(item => {
            item.classList.remove('active');
            item.style.opacity = '0';
        });
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Adiciona active ao slide atual com animação
        carouselItems[index].classList.add('active');
        indicators[index].classList.add('active');
        
        // Animação de fade
        setTimeout(() => {
            carouselItems[index].style.opacity = '1';
        }, 50);
        
        // Move o carrossel
        carouselWrapper.style.transform = `translateX(-${index * 100}%)`;
        
        currentSlide = index;
    }
    
    // Função para próximo slide
    function nextSlide() {
        const next = (currentSlide + 1) % totalSlides;
        updateSlide(next);
    }
    
    // Iniciar carrossel automático
    function startCarousel() {
        autoSlide = setInterval(nextSlide, slideInterval);
    }
    
    startCarousel();
    
    // Adicionar eventos aos indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            clearInterval(autoSlide);
            updateSlide(index);
            startCarousel();
        });
    });
    
    // Pausar carrossel ao passar o rato
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', () => {
            clearInterval(autoSlide);
        });
        
        carouselContainer.addEventListener('mouseleave', () => {
            startCarousel();
        });
    }
    
    // Navegação por teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            const prev = (currentSlide - 1 + totalSlides) % totalSlides;
            clearInterval(autoSlide);
            updateSlide(prev);
            startCarousel();
        } else if (e.key === 'ArrowRight') {
            const next = (currentSlide + 1) % totalSlides;
            clearInterval(autoSlide);
            updateSlide(next);
            startCarousel();
        }
    });
})();

// ============================================
// ANIMAÇÃO DE TEXTO TIPOWRITER (OPCIONAL)
// ============================================
(function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.opacity = '1';
        
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        
        // Iniciar após um pequeno delay
        setTimeout(typeWriter, 500);
    }
})();

// ============================================
// PERFORMANCE: LAZY LOADING DE IMAGENS
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// CONSOLE MESSAGE PROFISSIONAL
// ============================================
console.log('%c👨‍🏫 Nuno Pombo - Página Profissional', 'color: #3498db; font-size: 20px; font-weight: bold;');
console.log('%cDesenvolvido com atenção aos detalhes e foco na experiência do usuário.', 'color: #7f8c8d; font-size: 12px;');
