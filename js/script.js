// 1. Открытие и закрытие мобильного меню (бургер)
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

if (burger && nav) {
    burger.addEventListener('click', function() {
        nav.classList.toggle('active');
        const isOpen = nav.classList.contains('active');
        burger.setAttribute('aria-expanded', isOpen);
    });

    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            nav.classList.remove('active');
            burger.setAttribute('aria-expanded', 'false');
        });
    });
}

// 2. Фильтрация номеров по категориям
const filterButtons = document.querySelectorAll('.filter-btn');
const catalogList = document.querySelector('#catalog-list');
const priceSort = document.querySelector('#price-sort');

if (catalogList) {
    filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            filterButtons.forEach(function(item) {
                item.classList.remove('active');
            });
            button.classList.add('active');

            const filter = button.dataset.filter;
            const cards = catalogList.querySelectorAll('.catalog-card');

            cards.forEach(function(card) {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 3. Сортировка номеров по цене
    if (priceSort) {
        priceSort.addEventListener('change', function() {
            const cards = Array.from(catalogList.querySelectorAll('.catalog-card'));

            if (priceSort.value === 'low') {
                cards.sort((a, b) => a.dataset.price - b.dataset.price);
            }
            if (priceSort.value === 'high') {
                cards.sort((a, b) => b.dataset.price - a.dataset.price);
            }

            cards.forEach(function(card) {
                catalogList.appendChild(card);
            });
        });
    }
}

// 4. Проверка полей формы бронирования
const bookingForm = document.querySelector('form');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(event) {
        const inputs = bookingForm.querySelectorAll('input');
        let hasEmpty = false;

        inputs.forEach(function(input) {
            if (!input.value.trim()) {
                hasEmpty = true;
                input.style.borderColor = '#e11d48';
            } else {
                input.style.borderColor = '';
            }
        });

        if (hasEmpty) {
            event.preventDefault();
            alert('Пожалуйста, заполните все поля формы.');
        }
    });
}

// 5. Плавная прокрутка по якорным ссылкам (кнопки «Выбрать номер», «Выбрать услугу»)
const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach(function(anchor) {
    anchor.addEventListener('click', function(event) {
        const targetId = anchor.getAttribute('href');
        if (targetId.length > 1) {
            const targetBlock = document.querySelector(targetId);
            if (targetBlock) {
                event.preventDefault();
                targetBlock.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

//Чат бот
const chatToggle = document.getElementById("chatToggle");
const chatWindow = document.getElementById("chatWindow");
const chatClose = document.getElementById("chatClose");
const chatMinimize = document.getElementById("chatMinimize");

if (chatToggle && chatWindow) {
    
    chatToggle.addEventListener("click", () => {
        chatWindow.classList.toggle("active");
    });

    
    if (chatClose) {
        chatClose.addEventListener("click", () => {
            chatWindow.classList.remove("active");
        });
    }

    
    if (chatMinimize) {
        chatMinimize.addEventListener("click", () => {
            chatWindow.classList.remove("active");
        });
    }
}
