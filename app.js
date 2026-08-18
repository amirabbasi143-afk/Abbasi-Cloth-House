document.addEventListener('DOMContentLoaded', () => {
    // 1. Initializing the Slider
    const sliderContainer = document.getElementById('slider-container');
    
    // Inject slides into DOM
    dailySlides.forEach((slide, index) => {
        const slideElement = document.createElement('div');
        slideElement.className = 'slide fade';
        slideElement.style.backgroundImage = `url('${slide.image}')`;
        slideElement.style.display = index === 0 ? 'flex' : 'none';
        
        slideElement.innerHTML = `
            <div class="slide-content">
                <h1>${slide.title}</h1>
                <p>${slide.subtitle}</p>
                <a href="#catalog" class="btn-primary">Shop Now</a>
            </div>
        `;
        sliderContainer.appendChild(slideElement);
    });

    let slideIndex = 1;
    const slides = document.getElementsByClassName("slide");
    
    // Slider controls
    document.getElementById('prev-slide').addEventListener('click', () => plusSlides(-1));
    document.getElementById('next-slide').addEventListener('click', () => plusSlides(1));

    function plusSlides(n) {
        showSlides(slideIndex += n);
    }

    function showSlides(n) {
        if (n > slides.length) {slideIndex = 1}
        if (n < 1) {slideIndex = slides.length}
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        slides[slideIndex-1].style.display = "flex";
    }

    // Auto play slider
    setInterval(() => {
        plusSlides(1);
    }, 5000);


    // 2. Rendering Products Grid
    const productsGrid = document.getElementById('products-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderProducts(category = 'all') {
        productsGrid.innerHTML = ''; // Clear current
        
        const filtered = category === 'all' 
            ? products 
            : products.filter(p => p.category === category);

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            
            // Format WhatsApp Message
            const message = encodeURIComponent(`Hi, I want to order: ${product.name} (${product.price})`);
            const whatsappLink = `https://wa.me/923039787836?text=${message}`;

            card.innerHTML = `
                <div class="image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <div class="product-action">
                        <a href="${whatsappLink}" target="_blank" class="btn-outline">Order via WhatsApp</a>
                    </div>
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">${product.price}</p>
                </div>
            `;
            productsGrid.appendChild(card);
        });
    }

    // Initial render
    renderProducts();

    // Filtering logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderProducts(e.target.dataset.filter);
        });
    });
});
