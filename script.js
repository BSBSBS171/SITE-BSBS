document.addEventListener('DOMContentLoaded', () => {
    // --- Variáveis de Estado Globais ---
    let cart = [];
    let cartTotal = 0;
    let loggedInUser = null; 

    // --- Elementos Comuns ATUALIZADOS ---
    const menuToggle = document.getElementById('menu-toggle');
    const userToggle = document.getElementById('user-toggle');
    const sidebar = document.getElementById('sidebar');
    const closeBtn = sidebar.querySelector('.close-btn');
    // const cartCountElement = document.getElementById('cart-count'); // REMOVIDO DO HEADER
    const cartCountSidebar = document.getElementById('cart-count-sidebar'); 
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const sliderArrows = document.querySelectorAll('.slider-arrow');
    
    // --- Elementos do Modal de Carrinho/Pagamento ---
    const cartMenuItemSidebar = document.getElementById('cart-menu-item-sidebar'); // NOVO: Ícone do carrinho agora na sidebar
    // OBS: O modal do carrinho não está no HTML fornecido, mas a lógica de clique é mantida.
    const cartModal = document.getElementById('cart-modal');
    
    // --- Carrossel Principal (LÓGICA AUTOMÁTICA E CLICÁVEL) ---
    const mainCarouselSection = document.getElementById('main-carousel');
    const carouselWrapper = mainCarouselSection ? mainCarouselSection.querySelector('.carousel-wrapper') : null;
    const slides = carouselWrapper ? carouselWrapper.querySelectorAll('.carousel-slide') : [];
    let currentSlide = 0;
    
    // Funcionalidade do Carrossel Principal (AUTOMÁTICO)
    if (carouselWrapper && slides.length > 0) {
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            updateCarousel();
        }
        
        function updateCarousel() {
            const offset = -currentSlide * 100;
            carouselWrapper.style.transform = `translateX(${offset}%)`;
        }
        
        // Transição automática a cada 5 segundos
        setInterval(nextSlide, 5000); 
        
        // NOVO: Tornar os slides clicáveis (AGORA REDIRECIONAM PARA PÁGINAS)
        document.querySelectorAll('.clickable-slide').forEach(slide => {
            slide.addEventListener('click', () => {
                const targetUrl = slide.getAttribute('data-target-url'); // iphones.html
                if (targetUrl) {
                    window.location.href = targetUrl; // Redireciona para a URL alvo
                }
            });
        });
    }

    // --- Lógica da Sidebar/Menu (Mantida) ---
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.style.width = '250px';
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            sidebar.style.width = '0';
        });
    }

    // Ocultar a sidebar se clicar fora
    document.addEventListener('click', (event) => {
        if (!sidebar.contains(event.target) && !menuToggle.contains(event.target) && sidebar.style.width === '250px') {
            sidebar.style.width = '0';
        }
    });

    // --- Lógica do Carrinho/Adicionar ao Carrinho (Mantida) ---
    
    // Função para adicionar produto ao carrinho
    function addToCart(productName, productPrice) {
        cart.push({ name: productName, price: productPrice });
        cartTotal += productPrice;
        cartCountSidebar.textContent = cart.length;
        // console.log(`Adicionado: ${productName}. Novo Total: R$ ${cartTotal.toFixed(2)}`);
        alert(`"${productName}" adicionado ao carrinho! Total: R$ ${cartTotal.toFixed(2).replace('.', ',')}`);
    }

    // Adiciona event listeners aos botões "Adicionar ao Carrinho"
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const item = button.closest('.product-item');
            const price = parseFloat(item.getAttribute('data-price'));
            const name = item.getAttribute('data-name');
            
            if (!isNaN(price) && name) {
                addToCart(name, price);
            } else {
                console.error('Erro ao obter dados do produto.');
            }
        });
    });

    // Lógica para abrir o modal de carrinho (se existir)
    if(cartMenuItemSidebar) {
        cartMenuItemSidebar.addEventListener('click', (e) => {
            e.preventDefault();
            // Fecha a sidebar ao clicar no carrinho
            sidebar.style.width = '0'; 
            
            if(cartModal) {
                cartModal.style.display = 'block';
                // Lógica para preencher o modal aqui
            } else {
                alert(`Carrinho: ${cart.length} itens. Total: R$ ${cartTotal.toFixed(2).replace('.', ',')}`);
            }
        });
    }

    // --- Funcionalidade do Slider (Slots de Produto) ---
    sliderArrows.forEach(arrow => {
        arrow.addEventListener('click', () => {
            const category = arrow.getAttribute('data-category');
            const slider = document.querySelector(`.product-slider[data-category="${category}"]`);
            
            // Verifica se o slider existe na página (importante para páginas diferentes)
            if (!slider) return;

            // Pega a largura do primeiro item para garantir rolagem correta
            const firstItem = slider.querySelector('.product-item');
            if (!firstItem) return;
            // Largura do item + 20px de margin (10px de cada lado)
            const itemWidth = firstItem.offsetWidth + 20; 
            
            if (arrow.classList.contains('next-arrow')) {
                // Rola para a direita (próximo item)
                slider.scrollLeft += itemWidth;
            } else {
                // Rola para a esquerda (item anterior)
                slider.scrollLeft -= itemWidth;
            }
        });
    });
});
