const app = document.getElementById("app");

if (app) {
    app.innerHTML = `
        <header class="header">
            <a href="index.html" class="logo">LUMI <span>STUDIO</span></a>
            <nav class="navigation">
                <a href="index.html">Главная</a>
                <a href="pages/about.html">О нас</a>
                <a href="pages/gallery.html">Галерея</a>
                <a href="pages/services.html">Услуги</a>
                <a href="pages/studios.html">Залы</a>
                <a href="pages/contacts.html">Контакты</a>
            </nav>
            <a href="pages/order.html" class="header-button">Заказать мероприятие</a>
        </header>

        <main>
            <section class="hero">
                <div class="hero-content">
                    <p class="eyebrow">ФОТОСТУДИЯ • ПРОСТРАНСТВО ВДОХНОВЕНИЯ</p>
                    <h1>Моменты,<br><em>которые остаются</em></h1>
                    <p class="hero-description">
                        Создаём атмосферу, в которой хочется быть собой.
                        Сохраняем ваши самые красивые истории.
                    </p>
                    <a href="pages/order.html" class="primary-button">Забронировать съёмку ↗</a>
                </div>
                <div class="hero-image">
                    <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200" alt="Интерьер фотостудии">
                    <span>01 / 04 — OUR SPACE</span>
                </div>
            </section>

            <section class="intro">
                <p class="eyebrow">WELCOME TO LUMI STUDIO</p>
                <h2>Пространство для<br><em>ваших историй</em></h2>
                <p>Фотостудия, где каждая деталь создана для вдохновения.</p>
            </section>

            <section class="preview">
                <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900" alt="Интерьер студии">
                <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900" alt="Фотографическая камера">
                <img src="https://images.unsplash.com/photo-1531058020387-3be344556be6?w=900" alt="Фотосъёмка">
            </section>

            <section class="bottom-cta">
                <p class="eyebrow">LET'S CREATE SOMETHING BEAUTIFUL</p>
                <h2>Ваша история начинается здесь</h2>
                <a href="pages/order.html" class="primary-button">Оставить заявку ↗</a>
            </section>
        </main>

        <footer class="footer">
            <a href="index.html" class="logo">LUMI <span>STUDIO</span></a>
            <p>© 2026 LUMI STUDIO. Все права защищены.</p>
            <a href="pages/contacts.html">Связаться с нами</a>
        </footer>
    `;
}
