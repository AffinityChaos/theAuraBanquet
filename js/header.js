const header = document.getElementById("header");

if (header) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 120) {
      header.classList.add("absolute-header");
    } else {
      header.classList.remove("absolute-header");
    }
  });
} else {
  console.error("Header element not found");
}

// nav link active class transition

const tabs = document.querySelectorAll(".nav-item>a");
// console.log(tabs);

if (tabs.length > 0) {
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((tab1, index) => {
        tab1.classList.remove("active");
        tab1.classList.remove("rounded");
      });
      tab.classList.add("active");
      tab.classList.add("rounded");
    });
  });
}

// mobile-Navbar
const navbar = document.getElementById("navbar");
const hamburgerBtn = document.getElementById("hamburger-btn");
const body = document.getElementById("body");
const mobileNav = () => {
  navbar.classList.toggle("navbar-show");
  navbar.classList.toggle("primary");
  const icon = hamburgerBtn.querySelector("i");

  if (icon.classList.contains("fa-bars")) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
    body.style.overflow = "hidden";
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
    body.style.overflow = "";
  }
};
// Hover rotate with clicks in phone and tablet

const rotateElements = document.querySelectorAll(".rotate-on-click");
rotateElements.forEach((element) => {
  element.addEventListener("click", () => {
    element.classList.toggle("group-hover:rotate-y-180");
    element.classList.toggle("rotate-y-180");
  });
});

// gallery
const buttons = document.querySelectorAll(".btn-category");
const imgArray = [
  {
    "data-category": "rooms",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749798373/THE_AURA_FL-01_y623r5.png",
  },
  { "data-category": "pool", src: "" },
  {
    "data-category": "indoor",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749799224/MUKE1007_tpshkp.jpg",
  },
  {
    "data-category": "outdoor",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749797935/wmk3nqs3ftvejwhewg5v.jpg",
  },

  {
    "data-category": "rooms",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749799051/MUKE0988_epaxmf.jpg",
  },
  { "data-category": "pool", src: "" },
  {
    "data-category": "indoor",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749799646/MUKE1043_hglb0r.jpg",
  },
  {
    "data-category": "outdoor",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749799041/MUKE0962_hemd16.jpg",
  },

  {
    "data-category": "rooms",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749799051/MUKE0983_qgexhb.jpg",
  },
  { "data-category": "pool", src: "" },
  {
    "data-category": "indoor",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749799319/MUKE1013_bouhlx.jpg",
  },
  {
    "data-category": "outdoor",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749799043/MUKE0973_q5cfoe.jpg",
  },

  {
    "data-category": "rooms",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749799256/MUKE1032_u7tchl.jpg",
  },
  { "data-category": "pool", src: "" },
  {
    "data-category": "indoor",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749799293/MUKE1041_pnjxxy.jpg",
  },
  {
    "data-category": "outdoor",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749799046/MUKE0975_wrlljz.jpg",
  },

  {
    "data-category": "rooms",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749799054/MUKE0996_jpdh3w.jpg",
  },
  { "data-category": "pool", src: "" },
  {
    "data-category": "indoor",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749799177/MUKE1005_vbzm8n.jpg",
  },
  {
    "data-category": "outdoor",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749798932/1_dvgqwn.jpg",
  },

  {
    "data-category": "indoor",
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749797853/rtacweylzids6l3hkmhg.jpg",
  },
];

// Generate gallery items dynamically
const gallery = document.getElementById("gallery-grid");
const generateGallery = () => {
  const array = imgArray.map(
    (el) =>
      `<div class="gallery-item" data-category="${el["data-category"]}">
            <img src="${el["src"]}" alt="${generateAltText(
        el["data-category"]
      )}" class="w-full h-64 object-cover rounded-lg shadow-md hover:opacity-90">
        </div>`
  );
  console.log(array.join(""));
  // gallery.innerHTML = array.join('');
};

// Helper function to generate alt text
const generateAltText = (category) => {
  switch (category) {
    case "rooms":
      return "Room";
    case "outdoor":
      return "Outdoor Event Space";
    case "indoor":
      return "Indoor Event Space";
    case "pool":
      return "Swimming Pool";
    default:
      return "Gallery Image";
  }
};

// Call the function to populate the gallery
generateGallery();

// Add filtering functionality
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => {
      btn.classList.remove("clicked");
    });
    button.classList.add("clicked");
    const category = button.getAttribute("data-category");
    const items = document.querySelectorAll(".gallery-item"); // Re-fetch items
    items.forEach((item) => {
      if (
        category === "all" ||
        item.getAttribute("data-category") === category
      ) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// testimonial
const testimonialArray = [
  {
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749798372/THE_AURA_FL-01_czgosu.jpg",
    review:
      "The service was outstanding, and the venue was beyond our expectations. Thank you for making our day unforgettable!",
    name: "Emily R.",
    event: "Wedding Reception",
  },
  {
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749798372/THE_AURA_FL-01_czgosu.jpg",
    review:
      "We had an amazing corporate event here. The team was professional and ensured everything ran smoothly.",
    name: "Michael T.",
    event: "Corporate Retreat",
  },
  {
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749798372/THE_AURA_FL-01_czgosu.jpg",
    review:
      "From the stunning decor to the delicious catering, every detail was perfect. A truly exceptional experience.",
    name: "David G.",
    event: "Charity Gala",
  },
  {
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749798372/THE_AURA_FL-01_czgosu.jpg",
    review:
      "The service was outstanding, and the venue was beyond our expectations. Thank you for making our day unforgettable!",
    name: "Emily R.",
    event: "Wedding Reception",
  },
  {
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749798372/THE_AURA_FL-01_czgosu.jpg",
    review:
      "The venue was beautifully decorated, and the staff was incredibly accommodating. Highly recommended!",
    name: "Sophie L.",
    event: "Anniversary Party",
  },
  {
    src: "https://res.cloudinary.com/di2oizyaa/image/upload/v1749798372/THE_AURA_FL-01_czgosu.jpg",
    review:
      "From the stunning decor to the delicious catering, every detail was perfect. A truly exceptional experience.",
    name: "David G.",
    event: "Charity Gala",
  },
];

const testimonialContainer = document.getElementById("testimonial");

const generateTestimonials = () => {
  const testArray = testimonialArray.map(
    (el) =>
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
  );
  // console.log(testArray.join(''))
  // testimonialContainer.innerHTML = testArray.join('');
};

// Call the function to render testimonials
generateTestimonials();
