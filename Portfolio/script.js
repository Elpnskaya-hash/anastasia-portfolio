document.addEventListener('DOMContentLoaded', () => {
    // --- Управление основным модальным окном (для услуг/портфолио) ---
    const serviceCards = document.querySelectorAll('.service-card');
    const portfolioModal = document.getElementById('portfolioModal');
    const closeButton = portfolioModal.querySelector('.close-button');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalGallery = document.getElementById('modalGallery');

    // --- Управление лайтбоксом (для увеличения изображений) ---
    const lightboxModal = document.createElement('div');
    lightboxModal.id = 'lightboxModal';
    lightboxModal.classList.add('lightbox-modal');
    lightboxModal.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <img src="" alt="Увеличенное изображение">
        </div>
    `;
    document.body.appendChild(lightboxModal);

    const lightboxImage = lightboxModal.querySelector('img');
    const lightboxClose = lightboxModal.querySelector('.lightbox-close');

    // Данные для модальных окон с твоими изображениями
    const modalContentData = {
        logo: {
            title: 'Примеры работ: Логотипы',
            description: 'Здесь представлены мои работы по разработке логотипов. Кликните на изображение, чтобы увеличить его.', // Обновлено
            images: [
                'images/portfolio/logo_1.jpg',
                'images/portfolio/logo_2.jpg',
                'images/portfolio/logo_3.jpg',
            ]
        },
        brandbook: {
            title: 'Примеры работ: Брендбуки',
            description: 'Примеры разработанных брендбуков и фирменных стилей. Кликните на изображение, чтобы увеличить его.', // Обновлено
            images: [
                'images/portfolio/brandbook_1.jpg',
                'images/portfolio/brandbook_2.jpg',
                'images/portfolio/brandbook_3.jpg',
            ]
        },
        'social-covers': {
            title: 'Примеры работ: Обложки для соцсетей',
            description: 'Разработка привлекательных обложек для различных социальных платформ. Кликните на изображение, чтобы увеличить его.', // Обновлено
            images: [
                'images/portfolio/social_covers_1.jpg',
                'images/portfolio/social_covers_2.jpg',
                'images/portfolio/social_covers_3.jpg',
            ]
        },
        'marketplace-cards': {
            title: 'Примеры работ: Карточки для маркетплейсов',
            description: 'Примеры продающих карточек товаров для Wildberries, Ozon и других. Кликните на изображение, чтобы увеличить его.', // Обновлено
            images: [
                'images/portfolio/marketplace_cards_1.jpg',
                'images/portfolio/marketplace_cards_2.jpg',
                'images/portfolio/marketplace_cards_3.jpg',
            ]
        },
        presentations: {
            title: 'Примеры работ: Презентации',
            description: 'Создание стильных и информативных презентаций для бизнеса и мероприятий. Кликните на изображение, чтобы увеличить его.', // Обновлено
            images: [
                'images/portfolio/presentation_1.jpg',
                'images/portfolio/presentation_2.jpg',
                'images/portfolio/presentation_3.jpg',
            ]
        },
        posters: {
            title: 'Примеры работ: Афиши и постеры',
            description: 'Креативные афиши и постеры, которые привлекут максимальное внимание. Кликните на изображение, чтобы увеличить его.', // Обновлено
            images: [
                'images/portfolio/poster_1.jpg',
                'images/portfolio/poster_2.jpg',
                'images/portfolio/poster_3.jpg',
            ]
        },
        'ai-photoshoot': {
            title: 'Примеры работ: AI-фотосеты',
            description: 'Инновационные фотосеты, сгенерированные с помощью искусственного интеллекта для уникального визуала. Кликните на изображение, чтобы увеличить его.', // Обновлено
            images: [
                'images/portfolio/ai_photoshoot_1.jpg',
                'images/portfolio/ai_photoshoot_2.jpg',
                'images/portfolio/ai_photoshoot_3.jpg',
            ]
        },
        'ai-video': {
            title: 'Примеры работ: AI-видеоролики',
            description: 'Примеры динамичных видеороликов, созданных с использованием искусственного интеллекта. Кликните на изображение, чтобы увеличить его.', // Обновлено
            images: [
                'images/portfolio/ai_video_1.jpg',
                'images/portfolio/ai_video_2.jpg',
                'images/portfolio/ai_video_3.jpg',
            ]
        },
    };

    // Открытие основного модального окна
    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            const modalTarget = card.dataset.modalTarget;
            const content = modalContentData[modalTarget];

            if (content) {
                modalTitle.textContent = content.title;
                modalDescription.textContent = content.description;
                modalGallery.innerHTML = ''; // Очищаем галерею перед заполнением

                content.images.forEach(imgSrc => {
                    const img = document.createElement('img');
                    img.src = imgSrc;
                    img.alt = content.title; // Установим alt
                    img.addEventListener('click', (event) => {
                        event.stopPropagation(); // Предотвращаем закрытие родительского модального окна
                        openLightbox(imgSrc);
                    });
                    modalGallery.appendChild(img);
                });

                portfolioModal.classList.add('active');
            }
        });
    });

    // Закрытие основного модального окна
    closeButton.addEventListener('click', () => {
        portfolioModal.classList.remove('active');
    });

    portfolioModal.addEventListener('click', (event) => {
        if (event.target === portfolioModal) {
            portfolioModal.classList.remove('active');
        }
    });

    // --- Функции для управления лайтбоксом ---
    function openLightbox(imgSrc) {
        lightboxImage.src = imgSrc;
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Запретить прокрутку фона
    }

    function closeLightbox() {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = ''; // Вернуть прокрутку
    }

    // Закрытие лайтбокса по кнопке
    lightboxClose.addEventListener('click', closeLightbox);

    // Закрытие лайтбокса по клику на фон
    lightboxModal.addEventListener('click', (event) => {
        if (event.target === lightboxModal) {
            closeLightbox();
        }
    });

    // Закрытие лайтбокса по Esc
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && lightboxModal.classList.contains('active')) {
            closeLightbox();
        } else if (event.key === 'Escape' && portfolioModal.classList.contains('active')) {
            portfolioModal.classList.remove('active');
        }
    });


    // --- Плавная прокрутка для навигации ---
    document.querySelectorAll('.main-nav a, .sticky-button').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});