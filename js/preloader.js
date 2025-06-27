document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    const logo = document.querySelector("#logo circle");
    const dynamicText = document.getElementById("dynamic-text");
    const mainContent = document.querySelector(".main-content");

    const loadingMessages = [
        "Preparing your grand experience...",
        "Setting up the perfect ambiance...",
        "Almost there..."
    ];
    let messageIndex = 0;

    // GSAP Logo Animation (runs for 4 seconds)
    const logoAnimation = gsap.fromTo(
        logo,
        { strokeDasharray: "0 100" },
        { strokeDasharray: "100 0", duration: 2, repeat: 1, ease: "power2.inOut" }
    );

    // Dynamic Text Animation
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
    const textInterval = setInterval(updateLoadingText, 1500);

    // Hide Preloader and Show Main Content
    window.addEventListener("load", () => {
        clearInterval(textInterval); // Stop text updates
        gsap.to(preloader, {
            opacity: 0,
            duration: 1.5, // Reduced animation duration
            onComplete: () => preloader.remove(),
        });

        gsap.to(mainContent, {
            opacity: 1,
            duration: 1.5,
            delay: 1.5, // Sync with preloader hiding
            onStart: () => mainContent.classList.remove("hidden"),
        });
    });
});
