
        // Mobile menu toggle
        const menuBtn = document.getElementById('menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (!mobileMenu.classList.contains('hidden')) {
                        mobileMenu.classList.add('hidden');
                    }
                }
            });
        });
        
        // Add fade-in animation when elements come into view
        const fadeElements = document.querySelectorAll('.car-card, .testimonial-card');
        
        const fadeInObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    fadeInObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
        
        fadeElements.forEach(element => {
            fadeInObserver.observe(element);
        });


    let slides = document.querySelectorAll(".slide");
let current = 0;

// show first slide
slides[current].classList.add("active");

setInterval(() => {
    slides[current].classList.remove("active");

    current = (current + 1) % slides.length;

    slides[current].classList.add("active");
}, 3000);

const cars = [
  {
    id: 1,
    name: "Honda Accord 2020",
    price: "₦27,000,000",

    images: [
        "images/honda-2020.jpeg",
        "images/honda-2020.jpeg",
        "images/honda-2020.jpeg"
    ],

    type: "Sedan",
    fuel: "Gasoline",
    condition: "Foreign Used",

    year: "2020",
    engine: "2.0L",
    cylinders: "4",
    interior: "Black",
    status: "Registered"
},
  {
    id: 2,
    name: "Toyota Camry 2011",
    price: "₦10,000,000",
    images: [
    "images/camry-2011.jpeg"
],
    type: "Sedan",
    fuel: "Gasoline",
    condition: "Foreign Used"
  },
  {
    id: 3,
    name: "Toyota Camry 2013 Sport",
    price: "₦14,000,000",
    images: [
         "images/camry-2013.jpeg"
    ],
    type: "Sedan",
    fuel: "Gasoline",
    condition: "Foreign Used"
  },
  {
    id: 4,
    name: "Toyota Highlander 2012 Limited Edition",
    price: "₦20,500,000",
    images: [
        "images/highlander-2012.jpeg"
    ],
    type: "SUV",
    fuel: "Gasoline",
    condition: "Foreign Used"
  },
  {
    id: 5,
    name: "Toyota Highlander 2015 LE",
    price: "₦28,500,000",
    images: [
        "images/highlander-2015.jpeg"
    ],
    type: "SUV",
    fuel: "Gasoline",
    condition: "Foreign Used"
  },
  {
    id: 6,
    name: "Jeep Wrangler 2020",
    price: "₦55,000,000",
    images: [
        "images/jeep-2020.jpeg"
    ],
    type: "SUV",
    fuel: "Gasoline",
    condition: "Foreign Used"
  },
  {
    id: 7,
    name: "Lexus ES350 2008",
    price: "₦12,000,000",
    images: [
        "images/lexus-2008.jpeg"
    ],
    type: "Sedan",
    fuel: "Gasoline",
    condition: "Foreign Used"
  },
  {
    id: 8,
    name: "Lexus RX350 2017",
    price: "₦46,000,000",
    images: [
        "images/lexus-2017.jpeg"
    ],
    type: "SUV",
    fuel: "Gasoline",
    condition: "Foreign Used"
  },
  {
    id: 9,
    name: "Toyota Sienna 2015 XLE",
    price: "₦17,000,000",
    images: [
        "images/sienna-2015.jpeg"
    ],
    type: "Van",
    fuel: "Gasoline",
    condition: "Foreign Used"
  },
  {
    id: 10,
    name: "Toyota Solara 2003",
    price: "₦8,800,000",
    images: [
        "images/toyota-2003.jpeg"
    ],
    type: "Coupe",
    fuel: "Gasoline",
    condition: "Foreign Used"
  },
  {
    id: 11,
    name: "Toyota Corolla 2004",
    price: "₦8,400,000",
    images: [
        "images/toyota-2004.jpeg"
    ],
    type: "Sedan",
    fuel: "Gasoline",
    condition: "Foreign Used"
  },
  {
    id: 12,
    name: "Toyota Highlander 2010 Basic",
    price: "₦17,300,000",
    images: [
        "images/toyota-2010.jpeg"
    ],
    type: "SUV",
    fuel: "Gasoline",
    condition: "Foreign Used"
  },
  {
    id: 13,
    name: "Toyota Highlander 2016 LE",
    price: "₦28,500,000",
    images: [
        "images/toyota-2016.jpeg"
    ],
    type: "SUV",
    fuel: "Gasoline",
    condition: "Foreign Used"

  },
  {
    id: 14,
    name: "Toyota Corolla 2015",
    price: "₦14,000,000",
    images: [
        "images/toyota-2015.jpeg"
    ],
    type: "Sedan",
    fuel: "Gasoline",
    condition: "Foreign Used"
  }
];

const container = document.getElementById("car-list");

function getCondition() {
    const conditions = ["Foreign Used", "Clean", "Registered", "First Body", "Excellent Condition"];
    return conditions[Math.floor(Math.random() * conditions.length)];
}

function renderCars() {
    container.innerHTML = "";

    cars.forEach(car => {

        const card = document.createElement("div");

        card.className = "car-card bg-white rounded-lg overflow-hidden shadow-md transition duration-300";

       card.innerHTML = `
    <!-- IMAGE -->
    <div class="relative">
        <img src="${car.images[0]}" class="w-full h-64 object-cover">

        <!-- STATUS BADGE -->
        <div class="absolute top-3 left-3 bg-black/70 text-white text-xs px-3 py-1 rounded">
            ${car.condition || "Foreign Used"}
        </div>

        <!-- PRICE BADGE -->
        <div class="absolute bottom-3 right-3 bg-blue-600 text-white text-sm px-3 py-1 rounded font-semibold">
            ${car.price}
        </div>
    </div>

    <!-- CONTENT -->
    <div class="p-5">

        <!-- TITLE -->
        <h3 class="text-lg font-bold text-gray-800 mb-1">
            ${car.name}
        </h3>

        <!-- QUICK DETAILS -->
        <p class="text-sm text-gray-600 mb-3">
            ${car.type} • ${car.fuel}
        </p>

        <!-- BUTTONS -->
        <div class="grid grid-cols-2 gap-2">

            <!-- DETAILS -->
            <button onclick="viewDetails(${car.id})"
                class="bg-gray-800 hover:bg-black text-white py-2 rounded text-sm">
                Details
            </button>

            <!-- SAVE -->
            <button onclick="addToCart(${car.id})"
                class="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm">
                Save
            </button>

            <!-- WHATSAPP -->
            <a target="_blank"
               href="https://wa.me/2349013757400?text=Hi I want ${encodeURIComponent(car.name)}"
               class="col-span-2 bg-green-600 hover:bg-green-700 text-white py-2 rounded text-center text-sm">
                Chat on WhatsApp
            </a>

        </div>
    </div>
`;

        container.appendChild(card);
    });
}

renderCars(cars);

function renderCars(carsToRender) {

    container.innerHTML = "";

    carsToRender.forEach(car => {

        const card = document.createElement("div");

        card.className =
            "car-card bg-white rounded-lg overflow-hidden shadow-md transition duration-300";

        card.innerHTML = `
        <div class="relative">
            <img src="${car.images[0]}" class="w-full h-64 object-cover">

            <div class="absolute top-3 left-3 bg-black/70 text-white text-xs px-3 py-1 rounded">
                ${car.condition || "Foreign Used"}
            </div>

            <div class="absolute bottom-3 right-3 bg-blue-600 text-white text-sm px-3 py-1 rounded font-semibold">
                ${car.price}
            </div>
        </div>

        <div class="p-5">

            <h3 class="text-lg font-bold text-gray-800 mb-1">
                ${car.name}
            </h3>

            <p class="text-sm text-gray-600 mb-3">
                ${car.type} • ${car.fuel}
            </p>

            <div class="grid grid-cols-2 gap-2">

                <button onclick="viewDetails(${car.id})"
                    class="bg-gray-800 hover:bg-black text-white py-2 rounded text-sm">
                    Details
                </button>

                <button onclick="addToCart(${car.id})"
                    class="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm">
                    Save
                </button>

                <a target="_blank"
                   href="https://wa.me/2349013757400?text=Hi I want ${encodeURIComponent(car.name)}"
                   class="col-span-2 bg-green-600 hover:bg-green-700 text-white py-2 rounded text-center text-sm">
                    Chat on WhatsApp
                </a>

            </div>
        </div>
        `;

        container.appendChild(card);
    });
}

document.getElementById("search-button")
.addEventListener("click", function () {

    const makeValue =
        document.getElementById("make-filter").value;

    const modelValue =
        document.getElementById("model-filter").value;

    const priceValue =
        document.getElementById("price-filter").value;

    const filteredCars = cars.filter(car => {

        const carPrice =
            parseInt(car.price.replace(/[^0-9]/g, ""));

        const matchMake =
            makeValue === "all" ||
            car.name.includes(makeValue);

        const matchModel =
            modelValue === "all" ||
            car.name.includes(modelValue);

        const matchPrice =
            priceValue === "all" ||
            carPrice <= parseInt(priceValue);

        return matchMake && matchModel && matchPrice;
    });

    renderCars(filteredCars);
});

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function showToast(message) {
    const toast = document.createElement("div");

    toast.textContent = message;

    toast.className = `
        fixed bottom-6 left-1/2 -translate-x-1/2
        bg-black text-white px-4 py-3 rounded-lg shadow-lg z-[9999]
        text-sm
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 2000);
}

function addToCart(id) {
    const car = cars.find(c => c.id === id);
   

    const existing = cart.find(item => item.id === id);

if (existing) {
    existing.qty = (existing.qty || 1) + 1;
} else {
    cart.push({ ...car, qty: 1 });
}

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    renderCartItems(); // 🔥 ADD THIS LINE

    showToast(car.name + " added to cart");
}

function updateCartCount() {
    const countElement = document.getElementById("cart-count");

    const totalItems = cart.reduce((sum, item) => {
        return sum + (item.qty || 1);
    }, 0);

    countElement.textContent = totalItems;
}
console.log("Total cars loaded:", cars.length);

// initialize count on page load
updateCartCount();

window.viewDetails = function(id) {
    const car = cars.find(c => c.id === id);
    const thumbnailsContainer =
    document.getElementById("modal-thumbnails");

thumbnailsContainer.innerHTML = "";

    document.getElementById("modal-image").src =
    car.images[0];
    if (car.images) {

    car.images.forEach(img => {

        const thumb = document.createElement("img");

        thumb.src = img;

        thumb.className =
            "w-20 h-16 object-cover rounded cursor-pointer border-2 border-gray-300 hover:border-blue-600 transition";

        thumb.onclick = () => {
            document.getElementById("modal-image").src = img;
        };

        thumbnailsContainer.appendChild(thumb);
    });

}
    document.getElementById("modal-title").textContent = car.name;
    document.getElementById("modal-price").textContent = car.price;

    document.getElementById("modal-condition").textContent = getCondition();
    document.getElementById("modal-type").textContent = car.type;
    document.getElementById("modal-fuel").textContent = car.fuel;

    document.getElementById("modal-year").textContent = car.name.match(/\d{4}/);
    document.getElementById("modal-engine").textContent = "2.5L Engine";
    document.getElementById("modal-cylinder").textContent = "4 Cylinders";
    document.getElementById("modal-interior").textContent = "Black Interior";
    document.getElementById("modal-status").textContent = "Available";

    document.getElementById("modal-whatsapp").href =
        `https://wa.me/2349013757400?text=Hi I am interested in ${encodeURIComponent(car.name)}`;

    const modal = document.getElementById("car-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
};

function closeModal() {
    const modal = document.getElementById("car-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
}

window.addEventListener("click", (e) => {
    const modal = document.getElementById("car-modal");
    if (e.target === modal) {
        closeModal();
    }
});

window.toggleCart = function() {
    const panel = document.getElementById("cart-panel");
    panel.classList.toggle("translate-x-full");
};

const cartPanel = document.getElementById("cart-panel");

function openCart() {
    const panel = document.getElementById("cart-panel");
    panel.classList.remove("translate-x-full");

    renderCart(); // 🔥 THIS is what you were missing
}

function closeCart() {
    document.getElementById("cart-panel")
        .classList.add("translate-x-full");
}

function renderCartItems() {
    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");
    const checkoutBtn = document.getElementById("checkout-btn");

    if (!container) return;

    container.innerHTML = "";

    

    if (cart.length === 0) {
        container.innerHTML = "<p class='text-gray-500'>Your cart is empty</p>";
        totalElement.textContent = "₦0";
        checkoutBtn.href = "#";
        return;
    }

    let total = 0;
    let message = "Hello, I'm interested in these cars:%0A%0A";

    cart.forEach((car, index) => {

        const priceNumber = parseInt(car.price.replace(/[^0-9]/g, ""));
        total += priceNumber;

        message += `${index + 1}. ${car.name} - ${car.price}%0A`;

        const item = document.createElement("div");

        item.className = "flex items-center justify-between border-b pb-2";

       item.innerHTML = `
    <div class="flex items-center space-x-3">
        <img src="${car.images[0]}"
         class="w-16 h-16 object-cover rounded">

        <div>
            <h4 class="text-sm font-bold">${car.name}</h4>
            <p class="text-blue-600 text-sm">${car.price}</p>
        </div>
    </div>

    <button onclick="removeFromCart(${index})"
    class="w-6 h-6 flex items-center justify-center rounded-full hover:bg-red-100 text-red-500 text-lg font-bold">
    ×
</button>
`;

        container.appendChild(item);
    });

    totalElement.textContent = "₦" + total.toLocaleString();

    message += `%0A*Total:* ₦${total.toLocaleString()}`;

    checkoutBtn.href =
        `https://wa.me/2349013757400?text=${encodeURIComponent(message)}`;

        localStorage.setItem("cart", JSON.stringify(cart));
}

function removeFromCart(index) {
    const removed = cart[index];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    renderCartItems();

    showToast(removed.name + " removed");
}

renderCartItems();

const searchBtn = document.getElementById("search-btn");

searchBtn.addEventListener("click", () => {

    console.log("search clicked");

    const makeValue =
        document.getElementById("make-filter").value;

    const modelValue =
        document.getElementById("model-filter").value;

    const priceValue =
        document.getElementById("price-filter").value;

    let filteredCars = cars.filter(car => {

        // MAKE FILTER
        const makeMatch =
            makeValue === "all" ||
            car.name.toLowerCase().includes(makeValue.toLowerCase());

        // MODEL FILTER
        const modelMatch =
            modelValue === "all" ||
            car.name.toLowerCase().includes(modelValue.toLowerCase());

        // PRICE FILTER
        const carPrice =
            parseInt(car.price.replace(/[^0-9]/g, ""));

        const priceMatch =
            priceValue === "all" ||
            carPrice <= parseInt(priceValue);

        return makeMatch && modelMatch && priceMatch;
    });

    renderFilteredCars(filteredCars);
});


function renderFilteredCars(filteredCars) {

    container.innerHTML = "";

    if (filteredCars.length === 0) {

        container.innerHTML = `
            <p class="text-center text-gray-500 col-span-full">
                No cars found
            </p>
        `;

        return;
    }

    filteredCars.forEach(car => {

        const card = document.createElement("div");

        card.className =
            "car-card bg-white rounded-lg overflow-hidden shadow-md transition duration-300";

        card.innerHTML = `
            <div class="relative">
                <img src="${car.images[0]}"
                     class="w-full h-64 object-cover">

                <div class="absolute top-3 left-3 bg-black/70 text-white text-xs px-3 py-1 rounded">
                    ${car.condition}
                </div>

                <div class="absolute bottom-3 right-3 bg-blue-600 text-white text-sm px-3 py-1 rounded font-semibold">
                    ${car.price}
                </div>
            </div>

            <div class="p-5">

                <h3 class="text-lg font-bold text-gray-800 mb-1">
                    ${car.name}
                </h3>

                <p class="text-sm text-gray-600 mb-3">
                    ${car.type} • ${car.fuel}
                </p>

                <div class="grid grid-cols-2 gap-2">

                    <button onclick="viewDetails(${car.id})"
                        class="bg-gray-800 hover:bg-black text-white py-2 rounded text-sm">
                        Details
                    </button>

                    <button onclick="addToCart(${car.id})"
                        class="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm">
                        Save
                    </button>

                    <a target="_blank"
                       href="https://wa.me/2349013757400?text=Hi I want ${encodeURIComponent(car.name)}"
                       class="col-span-2 bg-green-600 hover:bg-green-700 text-white py-2 rounded text-center text-sm">
                        Chat on WhatsApp
                    </a>

                </div>
            </div>
        `;

        container.appendChild(card);
    });
}

function openCart() {
    document.getElementById("cart-panel")
        .classList.remove("translate-x-full");

    renderCartItems();
}