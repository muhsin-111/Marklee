/* ==========================================
   1. LOADING ANIMATION
   ========================================== */
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => {
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }, 800); // Small delay to ensure smooth transition
});

/* ==========================================
   2. STICKY HEADER & MOBILE MENU
   ========================================== */
window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    header.classList.toggle("sticky", window.scrollY > 0);
});

const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");

mobileMenu.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

/* ==========================================
   3. HERO SLIDER LOGIC
   ========================================== */
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function showSlides() {
    slides.forEach(slide => slide.classList.remove("active"));
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 }
    slides[slideIndex - 1].classList.add("active");
}
// Auto slide every 4 seconds
let sliderInterval = setInterval(showSlides, 4000);

// Manual Navigation
function changeSlide(n) {
    clearInterval(sliderInterval); // Reset timer on manual click
    slides.forEach(slide => slide.classList.remove("active"));
    slideIndex += n;
    if (slideIndex > slides.length) { slideIndex = 1 }
    if (slideIndex < 1) { slideIndex = slides.length }
    slides[slideIndex - 1].classList.add("active");
    sliderInterval = setInterval(showSlides, 4000);
}

/* ==========================================
   4. DYNAMIC PRODUCTS GENERATION
   ========================================== */
const productsData = [
    {
        name: "Premium Shoe Rack",
        code: "ML-SR-101",
        price: 1999,
        desc: "High-quality engineered wood shoe rack with 4 tiers. Perfect for organizing entryways.",
        img: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Foldable Iron Table",
        code: "ML-FIT-205",
        price: 2499,
        desc: "Heavy-duty space-saving ironing board with heat resistant cover and iron rest.",
        img: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Stainless Steel Cooker",
        code: "ML-CK-301",
        price: 1799,
        desc: "5L induction base pressure cooker. Durable, safe, and energy efficient.",
        img: "https://images.unsplash.com/photo-1584990347449-a6fb73658eb6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Cleaning Combo Kit",
        code: "ML-CL-401",
        price: 999,
        desc: "Complete home cleaning solution including spin mop, brushes, and microfiber cloths.",
        img: "https://images.unsplash.com/photo-1585421514738-01798e348b17?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Kitchen Organizer",
        code: "ML-KI-501",
        price: 1299,
        desc: "Multi-purpose modular storage racks for spices, jars, and kitchen tools.",
        img: "https://images.unsplash.com/photo-1556910103-1c02745a872e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        name: "Wall Mounted Rack",
        code: "ML-WR-601",
        price: 1599,
        desc: "Elegant floating shelves for living room decor or kitchen utility.",
        img: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

const productContainer = document.getElementById("product-container");

function renderProducts() {
    productsData.forEach((product) => {
        const card = document.createElement("div");
        card.className = "product-card";
        
        // Use JSON.stringify to pass the object to the inline onclick handler safely
        const productString = JSON.stringify(product).replace(/"/g, '&quot;');
        
        card.innerHTML = `
            <div class="product-img-wrapper">
                <img src="${product.img}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-code">Code: ${product.code}</p>
                <p class="product-desc">${product.desc}</p>
            </div>
            <div class="product-bottom">
                <span class="price">₹${product.price}</span>
                <button class="btn" onclick="openModal(${productString})">Order Now</button>
            </div>
        `;
        productContainer.appendChild(card);
    });
}

// Call render function on load
renderProducts();

/* ==========================================
   5. MODAL & WHATSAPP ORDER LOGIC
   ========================================== */
const modal = document.getElementById("order-modal");

// Replace this with your actual business WhatsApp number (Include Country Code, e.g., 91 for India)
const whatsappNumber = "91XXXXXXXXXX"; 

function openModal(product) {
    // Auto fill form fields
    document.getElementById("modal-product-name").value = product.name;
    document.getElementById("modal-product-code").value = product.code;
    document.getElementById("modal-product-price").value = product.price;
    
    // Reset user inputs
    document.getElementById("customer-name").value = "";
    document.getElementById("customer-phone").value = "";
    document.getElementById("customer-address").value = "";
    document.getElementById("order-quantity").value = "1";
    
    // Show modal
    modal.style.display = "flex";
}

function closeModal() {
    modal.style.display = "none";
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

function submitOrder(event) {
    event.preventDefault(); // Prevent form from refreshing the page

    // Get Form Data
    const pName = document.getElementById("modal-product-name").value;
    const pCode = document.getElementById("modal-product-code").value;
    const pPrice = document.getElementById("modal-product-price").value;
    const cName = document.getElementById("customer-name").value;
    const cPhone = document.getElementById("customer-phone").value;
    const cAddress = document.getElementById("customer-address").value;
    const qty = document.getElementById("order-quantity").value;

    // Format WhatsApp Message exactly as requested
    const message = `Hello MARK LEE Office,
New Order Details:
Product Name: ${pName}
Product Code: ${pCode}
Price: ₹${pPrice}
Quantity: ${qty}
Customer Name: ${cName}
Phone: ${cPhone}
Address: ${cAddress}

Please confirm this order.`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Redirect to WhatsApp
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappLink, "_blank");
    
    // Close modal after ordering
    closeModal();
}

/* ==========================================
   6. SCROLL REVEAL ANIMATION
   ========================================== */
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100; // Trigger point

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// Check on scroll
window.addEventListener("scroll", reveal);
// Trigger once on load
reveal();