// 2PlayStudio - Script Principal
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas as funcionalidades
    initNavigation();
    initPromoCard();
    initFormValidation();
    initFilters();
    initVideoPlayer();
    initMobileMenu();
});

// ===== NAVEGAÇÃO MÓVEL =====
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Fechar menu ao clicar em um link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// ===== CARD DE PROMOÇÃO =====
function initPromoCard() {
    const promoCard = document.getElementById('promoCard');
    const promoClose = document.getElementById('promoClose');

    if (promoCard && promoClose) {
        // Mostrar card após 5 segundos
        setTimeout(() => {
            promoCard.classList.add('show');
        }, 5000);

        // Fechar card
        promoClose.addEventListener('click', () => {
            promoCard.classList.remove('show');
        });

        // Fechar ao clicar fora do card
        promoCard.addEventListener('click', (e) => {
            if (e.target === promoCard) {
                promoCard.classList.remove('show');
            }
        });

        // Fechar com tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && promoCard.classList.contains('show')) {
                promoCard.classList.remove('show');
            }
        });
    }
}

// ===== VALIDAÇÃO DE FORMULÁRIOS =====
function initFormValidation() {
    // Formulário de Registro
    const registroForm = document.getElementById('registroForm');
    if (registroForm) {
        registroForm.addEventListener('submit', validateRegistroForm);
    }

    // Formulário de Login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', validateLoginForm);
    }

    // Formulário de Reset
    const resetForm = document.getElementById('resetForm');
    if (resetForm) {
        resetForm.addEventListener('submit', validateResetForm);
    }
}

function validateRegistroForm(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;
    const confirmarSenha = document.getElementById('confirmarSenha').value;
    const termos = document.getElementById('termos').checked;

    // Limpar mensagens de erro anteriores
    clearErrors();

    let isValid = true;

    // Validar nome
    if (nome.length < 3) {
        showError('nomeError', 'Nome deve ter pelo menos 3 caracteres');
        isValid = false;
    }

    // Validar email
    if (!isValidEmail(email)) {
        showError('emailError', 'Digite um email válido');
        isValid = false;
    }

    // Validar senha
    if (senha.length < 6) {
        showError('senhaError', 'Senha deve ter pelo menos 6 caracteres');
        isValid = false;
    }

    // Validar confirmação de senha
    if (senha !== confirmarSenha) {
        showError('confirmarSenhaError', 'As senhas não coincidem');
        isValid = false;
    }

    // Validar termos
    if (!termos) {
        showError('termosError', 'Você deve aceitar os termos de uso');
        isValid = false;
    }

    if (isValid) {
        // Simular envio do formulário
        showSuccess('Conta criada com sucesso! Redirecionando...');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    }
}

function validateLoginForm(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;

    clearErrors();

    let isValid = true;

    if (!isValidEmail(email)) {
        showError('emailError', 'Digite um email válido');
        isValid = false;
    }

    if (senha.length < 1) {
        showError('senhaError', 'Digite sua senha');
        isValid = false;
    }

    if (isValid) {
        // Simular login e salvar nome do usuário
        const nomeUsuario = email.split('@')[0]; // Usando parte do email como nome para demo
        localStorage.setItem('nomeUsuario', nomeUsuario);
        showSuccess('Login realizado com sucesso! Redirecionando...');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
}

function validateResetForm(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();

    clearErrors();

    if (!isValidEmail(email)) {
        showError('emailError', 'Digite um email válido');
        return;
    }

    // Simular envio
    showSuccess('Link de reset enviado para seu email!');
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function showSuccess(message) {
    // Criar notificação de sucesso
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #00ff88;
        color: #000;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 3000;
        font-weight: 600;
        box-shadow: 0 4px 20px rgba(0, 255, 136, 0.3);
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });
}

// ===== FILTROS =====
function initFilters() {
    // Filtros da loja
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productsGrid = document.getElementById('productsGrid');

    if (filterButtons.length > 0 && productsGrid) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                
                // Atualizar botão ativo
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Filtrar produtos
                filterProducts(filter);
            });
        });
    }

    // Filtros de vídeos
    const videoFilterButtons = document.querySelectorAll('.video-filters .filter-btn');
    const videosContainer = document.getElementById('videosContainer');

    if (videoFilterButtons.length > 0 && videosContainer) {
        videoFilterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                
                // Atualizar botão ativo
                videoFilterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Filtrar vídeos
                filterVideos(filter);
            });
        });
    }
}

function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        if (category === 'all' || product.getAttribute('data-category') === category) {
            product.style.display = 'block';
            product.style.animation = 'fadeInUp 0.6s ease';
        } else {
            product.style.display = 'none';
        }
    });
}

function filterVideos(category) {
    const videos = document.querySelectorAll('.video-card');
    
    videos.forEach(video => {
        if (category === 'all' || video.getAttribute('data-category') === category) {
            video.style.display = 'block';
            video.style.animation = 'fadeInUp 0.6s ease';
        } else {
            video.style.display = 'none';
        }
    });
}

// ===== REPRODUÇÃO DE VÍDEOS =====
function initVideoPlayer() {
    // Adicionar funcionalidade aos botões de play
    const playButtons = document.querySelectorAll('.btn-play, .btn-play-large');
    
    playButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const videoId = button.closest('.video-card, .featured-video').getAttribute('data-video-id') || 'demo';
            playVideo(videoId);
        });
    });
}

function playVideo(videoId) {
    // Simular reprodução de vídeo
    console.log(`Reproduzindo vídeo: ${videoId}`);
    
    // Aqui você pode integrar com um player real como YouTube ou Vimeo
    // Por enquanto, mostraremos uma mensagem
    showVideoModal(videoId);
}

function showVideoModal(videoId) {
    // Criar modal de vídeo
    const modal = document.createElement('div');
    modal.className = 'video-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        z-index: 3000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    `;

    modal.innerHTML = `
        <div class="video-modal-content" style="
            background: var(--bg-card);
            border-radius: 15px;
            padding: 2rem;
            max-width: 800px;
            width: 100%;
            text-align: center;
            border: 2px solid var(--primary-color);
        ">
            <h3 style="color: var(--primary-color); margin-bottom: 1rem;">Vídeo em Reprodução</h3>
            <p style="margin-bottom: 2rem;">Vídeo ID: ${videoId}</p>
            <p style="margin-bottom: 2rem;">Este é um demo. Em produção, aqui seria exibido o player de vídeo real.</p>
            <button class="btn btn-primary" onclick="this.closest('.video-modal').remove()">Fechar</button>
        </div>
    `;

    document.body.appendChild(modal);

    // Fechar modal ao clicar fora
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // Fechar com tecla ESC
    document.addEventListener('keydown', function closeModal(e) {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', closeModal);
        }
    });
}

// ===== FUNÇÕES DE COMPRA =====
function comprarMod(nome, preco) {
    // Simular processo de compra
    const modal = document.createElement('div');
    modal.className = 'purchase-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        z-index: 3000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    `;

    modal.innerHTML = `
        <div class="purchase-modal-content" style="
            background: var(--bg-card);
            border-radius: 15px;
            padding: 2rem;
            max-width: 500px;
            width: 100%;
            text-align: center;
            border: 2px solid var(--primary-color);
        ">
            <h3 style="color: var(--primary-color); margin-bottom: 1rem;">🛒 Compra Confirmada!</h3>
            <p style="margin-bottom: 1rem;"><strong>${nome}</strong></p>
            <p style="margin-bottom: 1rem;">Preço: <strong style="color: var(--primary-color);">R$ ${preco.toFixed(2)}</strong></p>
            <p style="margin-bottom: 2rem;">Obrigado por escolher a 2PlayStudio!</p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button class="btn btn-primary" onclick="this.closest('.purchase-modal').remove()">Continuar Comprando</button>
                <button class="btn btn-secondary" onclick="window.location.href='video.html'">Ver Vídeos</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Fechar modal ao clicar fora
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// ===== NAVEGAÇÃO =====
function initNavigation() {
    // Adicionar classe ativa ao link da página atual
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });

    // Smooth scroll para links internos
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== ANIMAÇÕES AO SCROLL =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    const animatedElements = document.querySelectorAll('.feature-card, .mod-card, .product-card, .video-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===== FUNÇÕES UTILITÁRIAS =====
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

// ===== INICIALIZAÇÃO ADICIONAL =====
window.addEventListener('load', function() {
    // Inicializar animações ao scroll
    initScrollAnimations();
    
    // Adicionar efeitos de hover aos cards
    const cards = document.querySelectorAll('.feature-card, .mod-card, .product-card, .video-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// ===== FUNÇÕES GLOBAIS =====
window.comprarMod = comprarMod;
window.playVideo = playVideo;

// ===== TRATAMENTO DE ERROS =====
window.addEventListener('error', function(e) {
    console.error('Erro na aplicação:', e.error);
});
function checkLogin() {
    const nomeUsuario = localStorage.getItem('nomeUsuario');
    const loginLink = document.querySelector('a[href="login.html"]');
    const registroLink = document.querySelector('a[href="registro.html"]');
    
    if (nomeUsuario && loginLink && registroLink) {
        loginLink.textContent = nomeUsuario;
        registroLink.textContent = 'Sair';
        registroLink.href = '#';
        registroLink.onclick = function(e) {
            e.preventDefault();
            localStorage.removeItem('nomeUsuario');
            window.location.reload();
        };
    }
}

// Modificar o addEventListener existente
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas as funcionalidades
    initNavigation();
    initPromoCard();
    initFormValidation();
    initFilters();
    initVideoPlayer();
    initMobileMenu();
    checkLogin(); // Adicionar esta linha
});

// ===== PERFORMANCE =====
// Lazy loading para imagens
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
