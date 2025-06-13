document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    const logo = document.querySelector("#logo circle");
    const dynamicText = document.getElementById("dynamic-text");
    const mainContent = document.querySelector(".main-content");

    // Loading messages
    const loadingMessages = [
        "Preparing your grand experience...",
        "Setting up the perfect ambiance...",
        "Almost there..."
    ];
    let messageIndex = 0;

    // GSAP Logo Reveal Animation
    gsap.fromTo(
        logo,
        { strokeDasharray: "0 100" },
        { strokeDasharray: "100 0", duration: 2, repeat: -1, ease: "power2.inOut" }
    );

    // GSAP Custom Loading Text Animation
    const updateLoadingText = () => {
        gsap.to(dynamicText, {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                dynamicText.innerText = loadingMessages[messageIndex];
                messageIndex = (messageIndex + 1) % loadingMessages.length;
                gsap.to(dynamicText, { opacity: 1, duration: 0.5 });
            }
        });
    };
    setInterval(updateLoadingText, 1000);

    // Hide Preloader and Transition to Main Content
    window.addEventListener("load", () => {
        gsap.to(preloader, {
            opacity: 0,
            duration: 6,
            onComplete: () => preloader.remove(),
        });

        gsap.to(mainContent, {
            opacity: 1,
            duration: 2,
            delay: 5,
            onStart: () => mainContent.classList.remove("hidden"),
        });
    });
});
