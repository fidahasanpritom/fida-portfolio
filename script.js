document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const prefersReducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Theme preference
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = themeToggle?.querySelector("i");

    function applyTheme(theme, persist = true) {
        const safeTheme = theme === "light" ? "light" : "dark";

        root.setAttribute("data-theme", safeTheme);

        if (themeIcon) {
            themeIcon.className =
                safeTheme === "dark"
                    ? "fa-solid fa-sun"
                    : "fa-solid fa-moon";
        }

        themeToggle?.setAttribute(
            "aria-label",
            safeTheme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
        );

        if (persist) {
            try {
                localStorage.setItem("portfolio-theme", safeTheme);
            } catch (error) {
                console.warn("Theme preference could not be saved.");
            }
        }
    }

    let savedTheme = "dark";

    try {
        const storedTheme = localStorage.getItem("portfolio-theme");

        if (storedTheme === "light" || storedTheme === "dark") {
            savedTheme = storedTheme;
        }
    } catch (error) {
        console.warn("Theme preference could not be loaded.");
    }

    applyTheme(savedTheme, false);

    themeToggle?.addEventListener("click", () => {
        const currentTheme = root.getAttribute("data-theme");
        applyTheme(currentTheme === "dark" ? "light" : "dark");
    });

    // Profile image fallback
    const profileImage = document.getElementById("profileImage");
    const profilePlaceholder =
        document.getElementById("profilePlaceholder");

    if (profileImage && profilePlaceholder) {
        const showProfileFallback = () => {
            profileImage.style.display = "none";
            profilePlaceholder.style.display = "flex";
        };

        profileImage.addEventListener(
            "error",
            showProfileFallback,
            { once: true }
        );

        if (profileImage.complete && profileImage.naturalWidth === 0) {
            showProfileFallback();
        }
    }

    // Decorative animated code background
    const background = document.querySelector(".code-background");

    const codeLines = [
        "const developer = 'Fida';",
        "function createWebsite() { }",
        "console.log('Hello World');",
        "let creativity = true;",
        "HTML + CSS + JavaScript",
        "if (success) keepLearning();",
        "const future = 'Developer';",
        "document.querySelector('.web');",
        "return innovation;",
        "git commit -m 'New Project';"
    ];

    if (background && !prefersReducedMotion) {
        const lineCount = window.innerWidth < 600 ? 8 : 16;
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < lineCount; i += 1) {
            const line = document.createElement("div");

            line.className = "code-line";
            line.textContent =
                codeLines[Math.floor(Math.random() * codeLines.length)];
            line.style.left = `${Math.random() * 100}%`;
            line.style.animationDuration =
                `${15 + Math.random() * 25}s`;
            line.style.animationDelay =
                `${Math.random() * 20}s`;
            line.style.opacity =
                String(0.3 + Math.random() * 0.7);

            fragment.appendChild(line);
        }

        background.appendChild(fragment);
    }

    // Typing effect
    const typingElement = document.getElementById("typingText");

    const typingWords = [
        "Web Development",
        "UI/UX Design",
        "Programming",
        "Technology"
    ];

    if (typingElement && prefersReducedMotion) {
        typingElement.textContent = typingWords[0];
    } else if (typingElement) {
        let wordIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeEffect() {
            if (!typingElement.isConnected) return;

            const currentWord = typingWords[wordIndex];

            characterIndex += deleting ? -1 : 1;
            typingElement.textContent =
                currentWord.substring(0, characterIndex);

            let delay = deleting ? 55 : 100;

            if (!deleting && characterIndex === currentWord.length) {
                deleting = true;
                delay = 1300;
            } else if (deleting && characterIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % typingWords.length;
                delay = 400;
            }

            window.setTimeout(typeEffect, delay);
        }

        typeEffect();
    }

    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = [...document.querySelectorAll(".nav-link")];

    function closeMenu() {
        navMenu?.classList.remove("open");

        menuToggle?.setAttribute("aria-expanded", "false");
        menuToggle?.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        const icon = menuToggle?.querySelector("i");

        if (icon) {
            icon.className = "fa-solid fa-bars";
        }
    }

    menuToggle?.addEventListener("click", () => {
        const isOpen = navMenu?.classList.toggle("open") ?? false;

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.className = isOpen
                ? "fa-solid fa-xmark"
                : "fa-solid fa-bars";
        }
    });

    navLinks.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });

    // Active navigation link
    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window) {
        const navObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;

                    navLinks.forEach(link => {
                        const isActive =
                            link.getAttribute("href") ===
                            `#${entry.target.id}`;

                        link.classList.toggle("active", isActive);

                        if (isActive) {
                            link.setAttribute("aria-current", "location");
                        } else {
                            link.removeAttribute("aria-current");
                        }
                    });
                });
            },
            { rootMargin: "-35% 0px -55% 0px" }
        );

        sections.forEach(section => navObserver.observe(section));
    }

    // Scroll reveal
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("revealed");
        });
    }

    // Project lightbox
    const galleryItems = [
        ...document.querySelectorAll(".gallery-item")
    ];

    const lightbox = document.getElementById("lightbox");
    const lightboxImage =
        document.getElementById("lightboxImage");
    const lightboxCaption =
        document.getElementById("lightboxCaption");
    const closeButton =
        document.getElementById("lightboxClose");
    const previousButton =
        document.getElementById("lightboxPrev");
    const nextButton =
        document.getElementById("lightboxNext");

    let currentImageIndex = 0;
    let previousFocus = null;

    function showImage(index) {
        if (
            galleryItems.length === 0 ||
            !lightboxImage ||
            !lightboxCaption
        ) {
            return;
        }

        currentImageIndex =
            (index + galleryItems.length) % galleryItems.length;

        const image =
            galleryItems[currentImageIndex].querySelector("img");

        if (!image) return;

        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent =
            galleryItems[currentImageIndex].dataset.caption ||
            image.alt;
    }

    function openLightbox(index) {
        if (!lightbox || galleryItems.length === 0) return;

        previousFocus = document.activeElement;
        showImage(index);

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("lightbox-open");

        closeButton?.focus();
    }

    function closeLightbox() {
        if (!lightbox) return;

        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.classList.remove("lightbox-open");

        if (previousFocus instanceof HTMLElement) {
            previousFocus.focus();
        }
    }

    galleryItems.forEach((item, index) => {
        item.addEventListener("click", () => openLightbox(index));
    });

    closeButton?.addEventListener("click", closeLightbox);

    previousButton?.addEventListener("click", () => {
        showImage(currentImageIndex - 1);
    });

    nextButton?.addEventListener("click", () => {
        showImage(currentImageIndex + 1);
    });

    lightbox?.addEventListener("click", event => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", event => {
        if (!lightbox?.classList.contains("active")) return;

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") showImage(currentImageIndex - 1);
        if (event.key === "ArrowRight") showImage(currentImageIndex + 1);

        if (event.key === "Tab") {
            const focusableButtons = [
                ...lightbox.querySelectorAll("button:not([disabled])")
            ];

            if (focusableButtons.length === 0) return;

            const firstButton = focusableButtons[0];
            const lastButton =
                focusableButtons[focusableButtons.length - 1];

            if (
                event.shiftKey &&
                document.activeElement === firstButton
            ) {
                event.preventDefault();
                lastButton.focus();
            } else if (
                !event.shiftKey &&
                document.activeElement === lastButton
            ) {
                event.preventDefault();
                firstButton.focus();
            }
        }
    });

    // Back to top
    const backToTop = document.getElementById("backToTop");

    function updateBackToTop() {
        backToTop?.classList.toggle("show", window.scrollY > 400);
    }

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    updateBackToTop();

    backToTop?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });
    });

    // Copyright year
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = String(new Date().getFullYear());
    }

    // Contact form validation and duplicate-submit prevention
    const contactForm = document.getElementById("contactForm");
    const submitButton =
        contactForm?.querySelector('button[type="submit"]');

    let isSubmitting = false;

    contactForm?.addEventListener("submit", event => {
        if (!contactForm.checkValidity()) {
            event.preventDefault();
            contactForm.reportValidity();
            return;
        }

        // Stop a second click while the first submission is being sent.
        if (isSubmitting) {
            event.preventDefault();
            return;
        }

        isSubmitting = true;

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.setAttribute("aria-busy", "true");
            submitButton.textContent = "Sending...";
        }
    });
});
