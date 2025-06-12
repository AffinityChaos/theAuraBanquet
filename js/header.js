const header = document.getElementById('header');

if (header) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 120) {
            header.classList.add('absolute-header');
        } else {
            header.classList.remove('absolute-header');
        }
    });
} else {
    console.error('Header element not found');
}



// nav link active class transition

const tabs = document.querySelectorAll('.nav-item>a');
// console.log(tabs);

if (tabs.length > 0) {
    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            tabs.forEach((tab1, index) => {
                tab1.classList.remove('active');
                tab1.classList.remove('rounded');
            })
            tab.classList.add('active');
            tab.classList.add('rounded');
        })
    })
}

// mobile-Navbar
const navbar = document.getElementById('navbar');
const hamburgerBtn = document.getElementById('hamburger-btn');
const body = document.getElementById('body');
const mobileNav = () => {
    navbar.classList.toggle('navbar-show');
    navbar.classList.toggle('primary');
    const icon = hamburgerBtn.querySelector('i');

    if (icon.classList.contains('fa-bars')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
        body.style.overflow = 'hidden';
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
        body.style.overflow = '';
    }
}

// gallery 
const buttons = document.querySelectorAll('.btn-category');
const imgArray = [
    { "data-category": "rooms", "src": "../assets/img/MUKE0946.JPG" },
    { "data-category": "pool", "src": "../assets/img/MUKE1043.JPG" },
    { "data-category": "indoor", "src": "../assets/img/MUKE1041.JPG" },
    { "data-category": "outdoor", "src": "../assets/img/MUKE1039.JPG" }
];

// Generate gallery items dynamically
const gallery = document.getElementById('gallery-grid');
const generateGallery = () => {
    const array = imgArray.map(el => (
        `<div class="gallery-item" data-category="${el["data-category"]}">
            <img src="${el["src"]}" alt="${generateAltText(el["data-category"])}" class="w-full h-64 object-cover rounded-lg shadow-md hover:opacity-90">
        </div>`
    ));
    gallery.innerHTML = array.join('');
};

// Helper function to generate alt text
const generateAltText = (category) => {
    switch (category) {
        case 'rooms': return 'Room';
        case 'outdoor': return 'Outdoor Event Space';
        case 'indoor': return 'Indoor Event Space';
        case 'pool': return 'Swimming Pool';
        default: return 'Gallery Image';
    }
};

// Call the function to populate the gallery
generateGallery();

// Add filtering functionality
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.getAttribute('data-category');
        const items = document.querySelectorAll('.gallery-item'); // Re-fetch items
        items.forEach(item => {
            if (category === 'all' || item.getAttribute('data-category') === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});


// testimonial 
const testimonialArray = [
    {
        src: "../assets/THE AURA FL-01.jpg",
        review: "The service was outstanding, and the venue was beyond our expectations. Thank you for making our day unforgettable!",
        name: "Emily R.",
        event: "Wedding Reception"
    },
    {
        src: "../assets/THE AURA FL-01.jpg",
        review: "We had an amazing corporate event here. The team was professional and ensured everything ran smoothly.",
        name: "Michael T.",
        event: "Corporate Retreat"
    },
    {
        src: "../assets/THE AURA FL-01.jpg",
        review: "From the stunning decor to the delicious catering, every detail was perfect. A truly exceptional experience.",
        name: "David G.",
        event: "Charity Gala"
    },{
        src: "../assets/THE AURA FL-01.jpg",
        review: "The service was outstanding, and the venue was beyond our expectations. Thank you for making our day unforgettable!",
        name: "Emily R.",
        event: "Wedding Reception"
    },
    {
        src: "../assets/THE AURA FL-01.jpg",
        review: "The venue was beautifully decorated, and the staff was incredibly accommodating. Highly recommended!",
        name: "Sophie L.",
        event: "Anniversary Party"
    },
    {
        src: "../assets/THE AURA FL-01.jpg",
        review: "From the stunning decor to the delicious catering, every detail was perfect. A truly exceptional experience.",
        name: "David G.",
        event: "Charity Gala"
    }
];

const testimonialContainer = document.getElementById('testimonial');

const generateTestimonials = () => {
    const testArray = testimonialArray.map((el) => (
        `<div class="swiper-slide">
            <div class="w-full min-h-[320px] sm:w-[300px] border rounded-lg shadow-md text-sm p-5 bg-white hover:shadow-lg transition-shadow duration-300">
                <div class="flex gap-4 items-center border-b pb-4">
                    <img src="${el.src}" alt="${el.name}'s testimonial" class="w-16 rounded-full shadow-sm">
                    <div>
                        <h4 class="font-bold text-lg text-hover">${el.name}</h4>
                    </div>
                </div>
                <div class="pt-4">
                    <h3 class="text-lg font-semibold text-gray-600 pb-3">${el.event}</h3>
                    <p class="text-gray-700 text-justify text-md">${el.review}</p>
                </div>
            </div>
        </div>`
    ));
    // console.log(testArray.join(''))
    // testimonialContainer.innerHTML = testArray.join('');
    const testimonial = new Swiper('.testimonial', {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
        loop: true, // Continuous looping
        freeMode: false, // Disable freeMode for smoother snapping
        coverflowEffect: {
            rotate: 30, // Adjust rotation for better visibility
            stretch: -10, // Creates a "spread-out" effect
            depth: 180, // Adds more depth to slides
            modifier: 1, // Intensifies the 3D effect
            slideShadows:true,
        },
        scrollbar: {
            el: ".swiper-scrollbar",
            hide: true,
        },
        breakpoints: {
            640: { slidesPerView: 1 }, // 1 slide for smaller screens
            768: { slidesPerView: 2 }, // 2 slides for medium screens
            1024: { slidesPerView: 4 }, // 3 slides for larger screens
        },
        });
};

// Call the function to render testimonials
generateTestimonials();
