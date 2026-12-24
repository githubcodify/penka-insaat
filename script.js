
document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    let lastScrollY = window.scrollY;
    let ticking = false;
    let placeholder = null;

    function removeFixedNavbar() {
        navbar.classList.remove("navbar-fixed", "navbar-entering");

        if (placeholder) {
            placeholder.remove();
            placeholder = null;
        }
    }

    function showFixedNavbar() {
        if (navbar.classList.contains("navbar-fixed")) return;

        // Navbar'ın bulunduğu alanı koru.
        placeholder = document.createElement("div");
        placeholder.className = "navbar-placeholder";
        placeholder.style.height = navbar.offsetHeight + "px";

        navbar.parentNode.insertBefore(placeholder, navbar);

        // Navbar'ı sabitle.
        navbar.classList.add("navbar-fixed");

        // Animasyonu yeniden başlat.
        navbar.classList.remove("navbar-entering");
        void navbar.offsetHeight;
        navbar.classList.add("navbar-entering");
    }

    navbar.addEventListener("animationend", function () {
        navbar.classList.remove("navbar-entering");
    });

    function handleNavbar() {
        const currentScrollY = window.scrollY;

        if (currentScrollY <= 150) {
            removeFixedNavbar();
        } else if (currentScrollY > lastScrollY) {
            // Aşağı kaydırırken normal akışa dön.
            showFixedNavbar();
        } else if (currentScrollY < lastScrollY) {
            // Yukarı kaydırırken navbar'ı göster.
            showFixedNavbar();
        }

        lastScrollY = currentScrollY;
        ticking = false;
    }

    window.addEventListener("scroll", function () {
        if (!ticking) {
            requestAnimationFrame(handleNavbar);
            ticking = true;
        }
    }, { passive: true });

    window.addEventListener("resize", handleNavbar);

    // nav-link active state management

    const navLinks = navbar.querySelectorAll('.nav-link[href^="#"]');

    const sections = Array.from(navLinks)
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(section => section !== null);

    function updateActiveLink() {
        const scrollPosition = window.scrollY;
        const offset = 150;
        let currentSection = sections[0];

        sections.forEach(section => {
            if (section.offsetTop <= scrollPosition + offset) {
                currentSection = section;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle(
                "active",
                currentSection &&
                link.getAttribute("href") === "#" + currentSection.id
            );
        });
    }

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateActiveLink();

    // navbar dışına tıklayınca menüyü kapatma (mobil görünüm için)

    const navbarMenu = document.querySelector("#navbarNav");

    if (navbarMenu) {
        document.addEventListener("click", function (event) {
            // Yalnızca mobil görünümde çalışsın.
            if (window.innerWidth >= 992) return;

            // Menü zaten kapalıysa işlem yapma.
            if (!navbarMenu.classList.contains("show")) return;

            // Tıklama navbar'ın içindeyse kapatma.
            if (navbar.contains(event.target)) return;

            // Menü dışına tıklanınca kapat.
            const collapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
            collapse.hide();
        });
    }

    // Menüdeki bağlantılara tıklayınca menüyü kapatma (mobil görünüm için) 

    if (navbarMenu) {
        navbarMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                // Yalnızca mobil görünümde çalışsın.
                if (window.innerWidth >= 992) return;

                // Menü açıksa kapat.
                if (navbarMenu.classList.contains("show")) {
                    const collapse =
                        bootstrap.Collapse.getOrCreateInstance(navbarMenu);

                    collapse.hide();
                }
            });
        });
    }

    const revealElements = document.querySelectorAll("[data-reveal]");

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");

                    // Bir kez animasyon çalışsın.
                    observer.unobserve(entry.target);
                }

            });
        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });

});




