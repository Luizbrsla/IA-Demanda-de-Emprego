// ===== EMPREGO+ JAVASCRIPT ===== //

// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Função principal de inicialização
function initializeApp() {
    initMobileNavigation();
    initSearchFunctionality();
    initJobFilters();
    initScrollAnimations();
    initFormValidation();
    initSmoothScrolling();
    initJobCardInteractions();
    initSearchSuggestions();
    
    console.log('🚀 Emprego+ inicializado com sucesso!');
}

// ===== NAVEGAÇÃO MOBILE ===== //
function initMobileNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!navToggle || !navMenu) return;
    
    // Toggle do menu mobile
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('nav-menu-open');
        navToggle.classList.toggle('nav-toggle-active');
        
        // Animação do ícone hambúrguer
        const spans = navToggle.querySelectorAll('span');
        spans.forEach((span, index) => {
            span.style.transform = navToggle.classList.contains('nav-toggle-active') 
                ? getHamburgerTransform(index) 
                : 'none';
        });
    });
    
    // Fecha o menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('nav-menu-open');
            navToggle.classList.remove('nav-toggle-active');
            
            const spans = navToggle.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = 'none';
            });
        });
    });
    
    // Adiciona estilos CSS para navegação mobile
    addMobileNavStyles();
}

function getHamburgerTransform(index) {
    const transforms = [
        'rotate(45deg) translate(5px, 5px)',
        'opacity: 0',
        'rotate(-45deg) translate(7px, -6px)'
    ];
    return transforms[index];
}

function addMobileNavStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 767px) {
            .nav-menu {
                position: fixed;
                top: 100%;
                left: 0;
                width: 100%;
                background-color: var(--bg-secondary);
                border-top: 1px solid var(--border-light);
                box-shadow: var(--shadow-lg);
                transform: translateY(-100%);
                opacity: 0;
                visibility: hidden;
                transition: all var(--transition-normal);
                z-index: 1000;
                padding: var(--space-6);
                flex-direction: column;
                gap: var(--space-4);
            }
            
            .nav-menu-open {
                transform: translateY(0);
                opacity: 1;
                visibility: visible;
            }
            
            .nav-actions {
                display: flex;
                flex-direction: column;
                gap: var(--space-3);
                margin-top: var(--space-4);
                padding-top: var(--space-4);
                border-top: 1px solid var(--border-light);
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== FUNCIONALIDADE DE BUSCA ===== //
function initSearchFunctionality() {
    const searchForm = document.querySelector('.search-form');
    const jobSearchInput = document.getElementById('job-search');
    const locationSearchInput = document.getElementById('location-search');
    
    if (!searchForm) return;
    
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const jobQuery = jobSearchInput.value.trim();
        const locationQuery = locationSearchInput.value.trim();
        
        if (!jobQuery && !locationQuery) {
            showNotification('Por favor, insira pelo menos um termo de busca.', 'warning');
            return;
        }
        
        performSearch(jobQuery, locationQuery);
    });
    
    // Busca em tempo real (debounced)
    let searchTimeout;
    [jobSearchInput, locationSearchInput].forEach(input => {
        if (input) {
            input.addEventListener('input', function() {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => {
                    if (this.value.length >= 3) {
                        showSearchSuggestions(this.value, this);
                    }
                }, 300);
            });
        }
    });
}

function performSearch(jobQuery, locationQuery) {
    // Simula uma busca (em um site real, isso faria uma requisição para o backend)
    showNotification(`Buscando por: "${jobQuery}" em "${locationQuery}"...`, 'info');
    
    // Simula carregamento
    setTimeout(() => {
        const resultsCount = Math.floor(Math.random() * 50) + 10;
        showNotification(`Encontramos ${resultsCount} vagas que combinam com você! ❤️`, 'success');
        
        // Rola para a seção de vagas
        document.getElementById('vagas').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }, 1500);
}

function showSearchSuggestions(query, inputElement) {
    // Simula sugestões de busca
    const suggestions = [
        'Desenvolvedor Frontend',
        'Desenvolvedor Backend',
        'Desenvolvedor Full Stack',
        'Designer UX/UI',
        'Analista de Marketing',
        'Gerente de Projetos',
        'Cientista de Dados',
        'DevOps Engineer'
    ].filter(suggestion => 
        suggestion.toLowerCase().includes(query.toLowerCase())
    );
    
    // Remove sugestões anteriores
    const existingSuggestions = document.querySelector('.search-suggestions-dropdown');
    if (existingSuggestions) {
        existingSuggestions.remove();
    }
    
    if (suggestions.length === 0) return;
    
    // Cria dropdown de sugestões
    const dropdown = document.createElement('div');
    dropdown.className = 'search-suggestions-dropdown';
    dropdown.innerHTML = suggestions.map(suggestion => 
        `<div class="suggestion-item" data-value="${suggestion}">${suggestion}</div>`
    ).join('');
    
    // Posiciona o dropdown
    const rect = inputElement.getBoundingClientRect();
    dropdown.style.cssText = `
        position: absolute;
        top: ${rect.bottom + window.scrollY}px;
        left: ${rect.left + window.scrollX}px;
        width: ${rect.width}px;
        background: var(--bg-secondary);
        border: 1px solid var(--border-light);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        max-height: 200px;
        overflow-y: auto;
    `;
    
    // Adiciona estilos para os itens
    const style = document.createElement('style');
    style.textContent = `
        .suggestion-item {
            padding: var(--space-3) var(--space-4);
            cursor: pointer;
            transition: background-color var(--transition-fast);
        }
        .suggestion-item:hover {
            background-color: var(--primary-50);
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(dropdown);
    
    // Adiciona eventos de clique
    dropdown.addEventListener('click', function(e) {
        if (e.target.classList.contains('suggestion-item')) {
            inputElement.value = e.target.dataset.value;
            dropdown.remove();
        }
    });
    
    // Remove dropdown ao clicar fora
    setTimeout(() => {
        document.addEventListener('click', function(e) {
            if (!dropdown.contains(e.target) && e.target !== inputElement) {
                dropdown.remove();
            }
        }, { once: true });
    }, 100);
}

// ===== FILTROS DE VAGAS ===== //
function initJobFilters() {
    const jobCards = document.querySelectorAll('.job-card');
    
    // Adiciona filtros dinâmicos
    createFilterButtons();
    
    function createFilterButtons() {
        const featuredSection = document.querySelector('.featured-jobs .section-header');
        if (!featuredSection) return;
        
        const filterContainer = document.createElement('div');
        filterContainer.className = 'job-filters';
        filterContainer.innerHTML = `
            <div class="filter-buttons">
                <button class="filter-btn active" data-filter="all">Todas</button>
                <button class="filter-btn" data-filter="remoto">Remoto</button>
                <button class="filter-btn" data-filter="hibrido">Híbrido</button>
                <button class="filter-btn" data-filter="presencial">Presencial</button>
                <button class="filter-btn" data-filter="tech">Tech</button>
                <button class="filter-btn" data-filter="design">Design</button>
                <button class="filter-btn" data-filter="marketing">Marketing</button>
            </div>
        `;
        
        featuredSection.appendChild(filterContainer);
        
        // Adiciona estilos para os filtros
        addFilterStyles();
        
        // Adiciona eventos de clique
        const filterButtons = filterContainer.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove classe active de todos os botões
                filterButtons.forEach(b => b.classList.remove('active'));
                // Adiciona classe active ao botão clicado
                this.classList.add('active');
                
                // Filtra as vagas
                filterJobs(this.dataset.filter);
            });
        });
    }
    
    function filterJobs(filter) {
        jobCards.forEach(card => {
            const shouldShow = filter === 'all' || cardMatchesFilter(card, filter);
            
            if (shouldShow) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
        
        // Atualiza contador de resultados
        const visibleCards = Array.from(jobCards).filter(card => 
            card.style.display !== 'none'
        ).length;
        
        showNotification(`${visibleCards} vagas encontradas`, 'info');
    }
    
    function cardMatchesFilter(card, filter) {
        const cardText = card.textContent.toLowerCase();
        
        switch(filter) {
            case 'remoto':
                return cardText.includes('remoto');
            case 'hibrido':
                return cardText.includes('híbrido');
            case 'presencial':
                return cardText.includes('presencial');
            case 'tech':
                return cardText.includes('desenvolvedor') || cardText.includes('tech');
            case 'design':
                return cardText.includes('designer') || cardText.includes('ux') || cardText.includes('ui');
            case 'marketing':
                return cardText.includes('marketing');
            default:
                return true;
        }
    }
}

function addFilterStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .job-filters {
            margin-top: var(--space-8);
        }
        
        .filter-buttons {
            display: flex;
            flex-wrap: wrap;
            gap: var(--space-2);
            justify-content: center;
        }
        
        .filter-btn {
            padding: var(--space-2) var(--space-4);
            border: 1px solid var(--border-medium);
            background-color: var(--bg-secondary);
            color: var(--text-secondary);
            border-radius: var(--radius-full);
            font-size: var(--font-size-sm);
            font-weight: var(--font-weight-medium);
            cursor: pointer;
            transition: all var(--transition-normal);
        }
        
        .filter-btn:hover {
            border-color: var(--primary-400);
            color: var(--primary-600);
            transform: translateY(-1px);
        }
        
        .filter-btn.active {
            background-color: var(--primary-500);
            color: var(--text-inverse);
            border-color: var(--primary-500);
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== ANIMAÇÕES DE SCROLL ===== //
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observa elementos que devem ser animados
    const animatedElements = document.querySelectorAll(`
        .job-card,
        .benefit-item,
        .section-header,
        .hero-stats .stat-item
    `);
    
    animatedElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
    
    // Adiciona estilos de animação
    addScrollAnimationStyles();
}

function addScrollAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease-out;
        }
        
        .animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .stat-item.animate-on-scroll {
            transform: translateY(20px) scale(0.9);
        }
        
        .stat-item.animate-in {
            transform: translateY(0) scale(1);
        }
    `;
    document.head.appendChild(style);
}

// ===== VALIDAÇÃO DE FORMULÁRIOS ===== //
function initFormValidation() {
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateInput(this);
        });
        
        input.addEventListener('input', function() {
            clearValidationError(this);
        });
    });
}

function validateInput(input) {
    const value = input.value.trim();
    const minLength = 2;
    
    if (value.length > 0 && value.length < minLength) {
        showInputError(input, `Mínimo de ${minLength} caracteres`);
        return false;
    }
    
    clearValidationError(input);
    return true;
}

function showInputError(input, message) {
    clearValidationError(input);
    
    input.style.borderColor = 'var(--error)';
    
    const errorElement = document.createElement('div');
    errorElement.className = 'input-error';
    errorElement.textContent = message;
    errorElement.style.cssText = `
        color: var(--error);
        font-size: var(--font-size-sm);
        margin-top: var(--space-1);
        animation: fadeIn 0.3s ease-out;
    `;
    
    input.parentNode.appendChild(errorElement);
}

function clearValidationError(input) {
    input.style.borderColor = '';
    
    const errorElement = input.parentNode.querySelector('.input-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// ===== SCROLL SUAVE ===== //
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== INTERAÇÕES DOS CARDS DE VAGA ===== //
function initJobCardInteractions() {
    const jobCards = document.querySelectorAll('.job-card');
    
    jobCards.forEach(card => {
        // Adiciona efeito de hover melhorado
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = 'var(--shadow-xl)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-4px)';
            this.style.boxShadow = 'var(--shadow-lg)';
        });
        
        // Adiciona funcionalidade aos botões
        const detailsBtn = card.querySelector('.btn-outline');
        const applyBtn = card.querySelector('.btn-primary');
        
        if (detailsBtn) {
            detailsBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                showJobDetails(card);
            });
        }
        
        if (applyBtn) {
            applyBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                applyToJob(card);
            });
        }
    });
}

function showJobDetails(card) {
    const jobTitle = card.querySelector('.job-title').textContent;
    const companyName = card.querySelector('.company-name').textContent;
    
    showNotification(`Visualizando detalhes da vaga: ${jobTitle} na ${companyName}`, 'info');
    
    // Em um site real, isso abriria um modal ou navegaria para uma página de detalhes
    setTimeout(() => {
        showNotification('Funcionalidade de detalhes será implementada em breve!', 'info');
    }, 1000);
}

function applyToJob(card) {
    const jobTitle = card.querySelector('.job-title').textContent;
    const companyName = card.querySelector('.company-name').textContent;
    
    // Simula processo de candidatura
    const applyBtn = card.querySelector('.btn-primary');
    const originalText = applyBtn.textContent;
    
    applyBtn.textContent = 'Candidatando...';
    applyBtn.disabled = true;
    
    setTimeout(() => {
        applyBtn.textContent = '✓ Candidatado';
        applyBtn.style.backgroundColor = 'var(--success)';
        
        showNotification(`Candidatura enviada para ${jobTitle} na ${companyName}! 🎉`, 'success');
        
        setTimeout(() => {
            applyBtn.textContent = originalText;
            applyBtn.disabled = false;
            applyBtn.style.backgroundColor = '';
        }, 3000);
    }, 2000);
}

// ===== SUGESTÕES DE BUSCA ===== //
function initSearchSuggestions() {
    const suggestionTags = document.querySelectorAll('.suggestion-tag');
    
    suggestionTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const jobSearchInput = document.getElementById('job-search');
            if (jobSearchInput) {
                jobSearchInput.value = this.textContent;
                jobSearchInput.focus();
                
                // Adiciona efeito visual
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }
        });
    });
}

// ===== SISTEMA DE NOTIFICAÇÕES ===== //
function showNotification(message, type = 'info') {
    // Remove notificação anterior se existir
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: var(--space-4) var(--space-6);
        border-radius: var(--radius-lg);
        color: var(--text-inverse);
        font-weight: var(--font-weight-medium);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
        box-shadow: var(--shadow-lg);
    `;
    
    // Cores baseadas no tipo
    const colors = {
        info: 'var(--primary-500)',
        success: 'var(--success)',
        warning: 'var(--warning)',
        error: 'var(--error)'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Remove automaticamente após 4 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 4000);
    
    // Adiciona estilos de animação se não existirem
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== UTILITÁRIOS ===== //

// Debounce function para otimizar performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function para scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== EASTER EGG ===== //
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    showNotification('🎉 Código Konami ativado! Você encontrou o easter egg do Emprego+!', 'success');
    
    // Adiciona efeito especial
    document.body.style.animation = 'rainbow 2s ease-in-out';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            25% { filter: hue-rotate(90deg); }
            50% { filter: hue-rotate(180deg); }
            75% { filter: hue-rotate(270deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 2000);
}

// ===== PERFORMANCE MONITORING ===== //
window.addEventListener('load', function() {
    // Monitora performance da página
    if ('performance' in window) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`⚡ Página carregada em ${loadTime}ms`);
        
        if (loadTime > 3000) {
            console.warn('⚠️ Página demorou mais que 3 segundos para carregar');
        }
    }
});

// ===== ACESSIBILIDADE ===== //
document.addEventListener('keydown', function(e) {
    // Melhora navegação por teclado
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Adiciona estilos para navegação por teclado
const a11yStyle = document.createElement('style');
a11yStyle.textContent = `
    .keyboard-navigation *:focus {
        outline: 2px solid var(--primary-500) !important;
        outline-offset: 2px !important;
    }
`;
document.head.appendChild(a11yStyle);

