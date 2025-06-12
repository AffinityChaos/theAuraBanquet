<header class="shadow-md shadow-gray-100 primary w-full" id="header">
    <div class="flex  lg:mx-25 justify-between gap-x-6 items-center">
        <div class="mx-2">
            <a href="index.php"><img src="assets/THE AURA FL-01.png" alt="" class="w-24"></a>
        </div>
        <div class="block lg:hidden mx-2">
            <button onclick="mobileNav()" class="hamburger-menu flex flex-col justify-center items-center gap-y-1 p-2"
                id="hamburger-btn">
                <!-- <span class="line w-8 h-1 burger rounded transition-transform duration-300"></span>
                    <span class="line w-8 h-1 burger rounded transition-transform duration-300"></span>
                    <span class="line w-8 h-1 burger rounded transition-transform duration-300"></span> -->
                <i class="fa-solid fa-bars text-3xl text-primary"></i>
            </button>

        </div>
        <nav class="absolute lg:static top-24 w-full lg:w-fit primary navbar-show" id="navbar">
            <ul class="px-2 lg:flex gap-x-6 lg:gap-y-0 text-primary nav-list mt-3 lg:mt-0">
                <li class="nav-item border-b lg:border-0 py-2 px-1.5">
                    <a href="index.php" class="w-full text-xl lg:text-lg text-tertiary active font-semibold font-family-primary">Home</a>
                </li>
                <li class="nav-item border-b lg:border-0 py-2 px-1.5">
                    <a href="about.php" class="w-full text-xl lg:text-lg text-tertiary font-semibold font-family-primary">About Us</a>
                </li>
                <li class="nav-item border-b lg:border-0 py-2 px-1.5">
                    <a href="services.php" class="w-full text-xl lg:text-lg text-tertiary font-semibold font-family-primary">Services</a>
                </li>
                <li class="nav-item border-b lg:border-0 py-2 px-1.5">
                    <a href="gallery.php" class="w-full text-xl lg:text-lg text-tertiary font-semibold font-family-primary">Gallery</a>
                </li>
                <li class="nav-item border-b lg:border-0 py-2 px-1.5">
                    <a href="contact.php" class="w-full text-xl lg:text-lg text-tertiary font-semibold font-family-primary">Contact Us</a>
                </li>
            </ul>


            <ul class="flex lg:hidden p-2 text-primary">

                <li class="w-8 h-8  shadow rounded-full my-2 mx-1.2">
                    <a href="www.facebook.com/theaurahotels"
                        class="w-full h-full flex items-center justify-center text-tertiary">
                        <i class="fa-brands fa-facebook text-xl "></i>
                    </a>
                </li>
                <li class="w-8 h-8 shadow rounded-full my-2 mx-1.2">
                    <a href="www.instagram.com/theaura_hotels"
                        class="w-full h-full flex items-center justify-center text-tertiary">
                        <i class="fa-brands fa-instagram text-xl"></i>
                    </a>
                </li>
                <li class="w-8 h-8 shadow rounded-full my-2 mx-1.2">
                    <a href="www.youtube.com/@TheAuraHotels"
                        class="w-full h-full flex items-center justify-center text-tertiary">
                        <i class="fa-brands fa-youtube text-xl"></i>
                    </a>
                </li>
            </ul>

            <ul class="px-4 text-primary lg:hidden py-2 mb-3 lg:mb-0">
                <li>
                    <a href="tel:+1234567890" class="flex items-center gap-1 font-semibold">
                        <i class="fa-solid fa-phone text-hover text-lg"> :</i> +1234567890
                    </a>
                </li>
                <li>
                    <a href="mailto:theaurahotelbanquets@gmail.com" class="flex items-center gap-1 font-semibold">
                        <i class="fa-regular fa-envelope text-hover text-lg"> <strong>:</strong></i>
                        theaurahotelbanquets@gmail.com
                    </a>
                </li>

            </ul>
        </nav>
    </div>
</header>