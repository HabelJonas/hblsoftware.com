// HBL Software: mobile navigation, old #de links and scroll reveal. No cookies, no storage, no tracking.
(function () {
    "use strict";

    // The German texts used to be at #de on the English pages. That id is now on the link to the German page.
    var german = document.querySelector(".lang a#de");
    if (german && location.hash === "#de") {
        location.replace(german.href);
        return;
    }

    var isGerman = document.documentElement.lang === "de";
    var openLabel = isGerman ? "Menü öffnen" : "Open menu";
    var closeLabel = isGerman ? "Menü schließen" : "Close menu";

    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");

    if (header && toggle && nav) {
        var setOpen = function (open) {
            header.classList.toggle("nav-open", open);
            toggle.setAttribute("aria-expanded", String(open));
            toggle.setAttribute("aria-label", open ? closeLabel : openLabel);
        };
        toggle.addEventListener("click", function () {
            setOpen(!header.classList.contains("nav-open"));
        });
        nav.addEventListener("click", function (e) {
            if (e.target.closest("a")) setOpen(false);
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && header.classList.contains("nav-open")) {
                setOpen(false);
                toggle.focus();
            }
        });
        document.addEventListener("click", function (e) {
            if (!header.contains(e.target)) setOpen(false);
        });
        var wide = window.matchMedia("(min-width: 981px)");
        var onWide = function (e) { if (e.matches) setOpen(false); };
        if (wide.addEventListener) wide.addEventListener("change", onWide);
    }

    var items = document.querySelectorAll(".reveal");
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!items.length || reduced || !("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("reveal-ready");
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                io.unobserve(entry.target);
            }
        });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
})();
