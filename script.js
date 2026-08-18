/* =====================================
   SCROLL FADE-IN ANIMATION
===================================== */

const fadeElements =
    document.querySelectorAll(".fade-in");


const observer =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(
                function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                    }

                }
            );

        },

        {
            threshold: 0.15
        }

    );


fadeElements.forEach(
    function (element) {

        observer.observe(element);

    }
);


/* =====================================
   SKILL BAR ANIMATION
===================================== */

const progressBars =
    document.querySelectorAll(".progress");


const skillObserver =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(
                function (entry) {

                    if (entry.isIntersecting) {

                        const bar =
                            entry.target;

                        const width =
                            bar.getAttribute(
                                "data-width"
                            );

                        bar.style.width =
                            width;

                    }

                }
            );

        },

        {
            threshold: 0.5
        }

    );


progressBars.forEach(
    function (bar) {

        skillObserver.observe(bar);

    }
);


/* =====================================
   NAVBAR ACTIVE LINK
===================================== */

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".nav-links a");


window.addEventListener(
    "scroll",
    function () {

        let current = "";

        sections.forEach(
            function (section) {

                const sectionTop =
                    section.offsetTop - 150;

                const sectionHeight =
                    section.clientHeight;

                if (
                    window.scrollY >= sectionTop &&
                    window.scrollY <
                    sectionTop + sectionHeight
                ) {

                    current =
                        section.getAttribute("id");

                }

            }
        );


        navLinks.forEach(
            function (link) {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    "#" + current
                ) {

                    link.classList.add("active");

                }

            }
        );

    }
);


/* =====================================
   SKILL CARD CLICK EFFECT
===================================== */

const skillCards =
    document.querySelectorAll(".skill-card");


skillCards.forEach(
    function (card) {

        card.addEventListener(
            "click",
            function () {

                card.classList.toggle(
                    "selected"
                );

            }
        );

    }
);


/* =====================================
   PAGE LOAD ANIMATION
===================================== */

window.addEventListener(
    "load",
    function () {

        document
            .querySelector(".hero-text")
            .classList.add("show");

        document
            .querySelector(".hero-image")
            .classList.add("show");

    }
);