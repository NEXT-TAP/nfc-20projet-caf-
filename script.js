/* =====================================================
   CAFÉ MAISON — JAVASCRIPT
===================================================== */


/* =====================================================
   MENU DATA
===================================================== */

const menuItems = {

    coffee: [

        {
            name: "Espresso",
            price: "15 DH",
            description: "Intense, riche et parfaitement équilibré.",
            image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=700&q=85",
            tag: "CLASSIQUE"
        },

        {
            name: "Cappuccino",
            price: "22 DH",
            description: "Espresso, lait chaud et mousse crémeuse.",
            image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=85",
            tag: "POPULAIRE"
        },

        {
            name: "Americano",
            price: "18 DH",
            description: "Espresso allongé avec une eau chaude.",
            image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=700&q=85",
            tag: ""
        },

        {
            name: "Latte",
            price: "24 DH",
            description: "Espresso doux avec du lait onctueux.",
            image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85",
            tag: "FAVORI"
        },

        {
            name: "Mocha",
            price: "26 DH",
            description: "Espresso, chocolat et lait crémeux.",
            image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=700&q=85",
            tag: ""
        },

        {
            name: "Macchiato",
            price: "20 DH",
            description: "Espresso marqué d'une touche de mousse.",
            image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=700&q=85",
            tag: ""
        }

    ],


    /* =================================================
       COLD DRINKS
    ================================================= */

    cold: [

        {
            name: "Iced Latte",
            price: "25 DH",
            description: "Espresso, lait frais et glaçons.",
            image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=85",
            tag: "FAVORI"
        },

        {
            name: "Iced Coffee",
            price: "23 DH",
            description: "Café froid, glaçons et douceur.",
            image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85",
            tag: ""
        },

        {
            name: "Fresh Orange",
            price: "22 DH",
            description: "Jus d'orange frais pressé à la minute.",
            image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=85",
            tag: "FRESH"
        },

        {
            name: "Mojito",
            price: "25 DH",
            description: "Menthe fraîche, citron vert et soda.",
            image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=85",
            tag: ""
        }

    ],


    /* =================================================
       FOOD
    ================================================= */

    food: [

        {
            name: "Croissant",
            price: "12 DH",
            description: "Croissant pur beurre, croustillant et léger.",
            image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85",
            tag: "MATIN"
        },

        {
            name: "Avocado Toast",
            price: "35 DH",
            description: "Pain grillé, avocat frais et graines.",
            image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=700&q=85",
            tag: "HEALTHY"
        },

        {
            name: "Club Sandwich",
            price: "42 DH",
            description: "Poulet, salade, tomate et sauce maison.",
            image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=85",
            tag: "POPULAIRE"
        },

        {
            name: "Pancakes",
            price: "32 DH",
            description: "Pancakes moelleux avec fruits frais.",
            image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=85",
            tag: ""
        }

    ],


    /* =================================================
       DESSERTS
    ================================================= */

    dessert: [

        {
            name: "Cheesecake",
            price: "28 DH",
            description: "Cheesecake crémeux avec coulis de fruits.",
            image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=85",
            tag: "BEST SELLER"
        },

        {
            name: "Tiramisu",
            price: "30 DH",
            description: "Mascarpone, café et cacao.",
            image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=700&q=85",
            tag: ""
        },

        {
            name: "Chocolate Cake",
            price: "26 DH",
            description: "Gâteau chocolat intense et fondant.",
            image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85",
            tag: ""
        },

        {
            name: "Cookies",
            price: "15 DH",
            description: "Cookies maison aux pépites de chocolat.",
            image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=85",
            tag: "MAISON"
        }

    ]

};


/* =====================================================
   SELECTORS
===================================================== */

const menuGrid = document.getElementById("menuGrid");

const categories = document.querySelectorAll(".category");

const header = document.querySelector(".header");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");

const mobileMenu = document.getElementById("mobileMenu");


/* =====================================================
   RENDER MENU
===================================================== */

function renderMenu(category) {

    if (!menuGrid) return;

    const items = menuItems[category];

    if (!items) return;

    menuGrid.innerHTML = "";


    items.forEach((item, index) => {

        const card = document.createElement("article");

        card.className = "menu-card";


        card.innerHTML = `

            <div class="menu-card-image">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    loading="lazy"
                >

            </div>


            <div class="menu-info">

                <div class="menu-title">

                    <h3>
                        ${item.name}
                    </h3>

                    <span class="menu-price">
                        ${item.price}
                    </span>

                </div>


                <p class="menu-description">
                    ${item.description}
                </p>


                ${
                    item.tag
                    ?
                    `
                    <span class="menu-tag">
                        ${item.tag}
                    </span>
                    `
                    :
                    ""
                }

            </div>

        `;


        menuGrid.appendChild(card);


        /* Animation */

        card.style.opacity = "0";

        card.style.transform = "translateY(15px)";


        setTimeout(() => {

            card.style.transition =
                "opacity .4s ease, transform .4s ease";

            card.style.opacity = "1";

            card.style.transform =
                "translateY(0)";

        }, index * 70);

    });

}


/* =====================================================
   CATEGORY SWITCH
===================================================== */

categories.forEach(category => {

    category.addEventListener("click", () => {

        categories.forEach(item => {

            item.classList.remove("active");

        });


        category.classList.add("active");


        const selectedCategory =
            category.dataset.category;


        renderMenu(selectedCategory);

    });

});


/* =====================================================
   HEADER SCROLL
===================================================== */

function handleHeaderScroll() {

    if (!header) return;


    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}


window.addEventListener(
    "scroll",
    handleHeaderScroll,
    { passive: true }
);


/* =====================================================
   MOBILE MENU
===================================================== */

if (mobileMenuBtn && mobileMenu) {

    mobileMenuBtn.addEventListener("click", () => {

        mobileMenu.classList.toggle("active");

        document.body.classList.toggle(
            "menu-open"
        );

    });

}


/* =====================================================
   CLOSE MOBILE MENU
===================================================== */

document
    .querySelectorAll(".mobile-menu a")
    .forEach(link => {

        link.addEventListener("click", () => {

            if (mobileMenu) {

                mobileMenu.classList.remove(
                    "active"
                );

            }


            document.body.classList.remove(
                "menu-open"
            );

        });

    });


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );


                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    /* Fallback for older browsers */

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* =====================================================
   INITIALIZATION
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderMenu("coffee");

        handleHeaderScroll();

    }
);