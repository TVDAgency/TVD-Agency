/* ============================================
   TVD Agency — Interactions & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    /* --- Nav scroll state --- */
    var nav = document.getElementById('nav');

    function onScroll() {
        var scrollY = window.scrollY || window.pageYOffset;
        if (scrollY > 40) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* --- Mobile menu --- */
    var hamburger = document.getElementById('nav-hamburger');
    var mobileMenu = document.getElementById('mobile-menu');
    var mobileLinks = mobileMenu.querySelectorAll('a');

    function toggleMenu() {
        var isOpen = mobileMenu.classList.contains('open');
        if (isOpen) {
            mobileMenu.classList.remove('open');
            hamburger.classList.remove('open');
            document.body.style.overflow = '';
        } else {
            mobileMenu.classList.add('open');
            hamburger.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    }

    hamburger.addEventListener('click', toggleMenu);

    mobileLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            mobileMenu.classList.remove('open');
            hamburger.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    /* --- Smooth scroll with offset --- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            var target = document.querySelector(targetId);
            if (!target) return;
            e.preventDefault();
            var navHeight = nav.offsetHeight;
            var targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 24;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });

    /* --- Fade-in on scroll (IntersectionObserver) --- */
    var fadeElements = document.querySelectorAll('.fade-in');

    if ('IntersectionObserver' in window) {
        var fadeObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -60px 0px'
        });

        fadeElements.forEach(function (el) {
            fadeObserver.observe(el);
        });
    } else {
        fadeElements.forEach(function (el) {
            el.classList.add('visible');
        });
    }

    /* --- Active nav link on scroll --- */
    var sections = document.querySelectorAll('section[id], footer[id]');
    var navLinks = document.querySelectorAll('.nav-link');

    if ('IntersectionObserver' in window) {
        var sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var id = entry.target.getAttribute('id');
                    navLinks.forEach(function (link) {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === '#' + id) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '-20% 0px -60% 0px'
        });

        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });
    }

    /* --- Counter animation for -90% metric --- */
    var counterEl = document.querySelector('[data-target]');
    if (counterEl) {
        var counterDone = false;

        function animateCounter() {
            if (counterDone) return;
            counterDone = true;

            var target = parseInt(counterEl.getAttribute('data-target'), 10);
            var prefix = counterEl.getAttribute('data-prefix') || '';
            var suffix = counterEl.getAttribute('data-suffix') || '';
            var duration = 2000;
            var start = performance.now();

            function step(now) {
                var elapsed = now - start;
                var progress = Math.min(elapsed / duration, 1);
                var eased = 1 - Math.pow(1 - progress, 4);
                var current = Math.round(eased * target);
                counterEl.textContent = prefix + current + suffix;
                if (progress < 1) {
                    requestAnimationFrame(step);
                }
            }

            requestAnimationFrame(step);
        }

        if ('IntersectionObserver' in window) {
            var counterObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        animateCounter();
                        counterObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.4 });

            counterObserver.observe(counterEl);
        } else {
            animateCounter();
        }
    }

    /* --- Booking Modal --- */
    var modalOverlay = document.getElementById('booking-modal');
    var modalCloseBtn = document.getElementById('modal-close');
    var modalBackdrop = document.getElementById('modal-backdrop');
    var bookingForm = document.getElementById('booking-form');
    var modalSuccess = document.getElementById('modal-success');
    var successCloseBtn = document.getElementById('modal-success-close');
    var submitText = document.getElementById('submit-text');
    var submitLoading = document.getElementById('submit-loading');
    var submitBtn = document.getElementById('booking-submit');
    var currentOffer = 'standard';

    function openModal(offer) {
        currentOffer = offer || 'standard';
        modalOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        var firstInput = bookingForm.querySelector('input');
        if (firstInput) {
            setTimeout(function () { firstInput.focus(); }, 400);
        }
    }

    function closeModal() {
        modalOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    function resetForm() {
        bookingForm.style.display = '';
        modalSuccess.style.display = 'none';
        bookingForm.reset();
        submitBtn.disabled = false;
        submitText.style.display = '';
        submitLoading.style.display = 'none';
        bookingForm.querySelectorAll('.form-error').forEach(function (el) {
            el.classList.remove('form-error');
        });
    }

    document.querySelectorAll('[data-open-modal="booking"]').forEach(function (trigger) {
        trigger.addEventListener('click', function (e) {
            e.preventDefault();
            resetForm();
            var offer = this.getAttribute('data-offer') || 'standard';
            openModal(offer);
        });
    });

    modalCloseBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);
    successCloseBtn.addEventListener('click', closeModal);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
            closeModal();
        }
    });

    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var nameInput = document.getElementById('field-name');
        var emailInput = document.getElementById('field-email');
        var storeInput = document.getElementById('field-store');
        var volumeInput = document.getElementById('field-volume');
        var messageInput = document.getElementById('field-message');
        var hasError = false;

        bookingForm.querySelectorAll('.form-error').forEach(function (el) {
            el.classList.remove('form-error');
        });

        if (!nameInput.value.trim()) {
            nameInput.classList.add('form-error');
            hasError = true;
        }
        if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
            emailInput.classList.add('form-error');
            hasError = true;
        }

        if (hasError) {
            var firstError = bookingForm.querySelector('.form-error');
            if (firstError) firstError.focus();
            return;
        }

        submitBtn.disabled = true;
        submitText.style.display = 'none';
        submitLoading.style.display = 'inline-flex';

        var offerLabel = currentOffer === 'fondateur' ? 'Offre Fondateur' : 'Service complet';
        var subject = encodeURIComponent('Nouvelle demande (' + offerLabel + ') — ' + nameInput.value.trim());
        var body = encodeURIComponent(
            'Nouvelle demande de r\u00e9servation\n' +
            '================================\n\n' +
            'Offre : ' + offerLabel + '\n' +
            'Pr\u00e9nom : ' + nameInput.value.trim() + '\n' +
            'Email : ' + emailInput.value.trim() + '\n' +
            'Boutique : ' + (storeInput.value.trim() || 'Non renseign\u00e9') + '\n' +
            'Volume SAV : ' + (volumeInput.value || 'Non renseign\u00e9') + '\n' +
            'Message : ' + (messageInput.value.trim() || 'Aucun') + '\n'
        );

        var mailtoUrl = 'mailto:tvd.agency.contact@gmail.com?subject=' + subject + '&body=' + body;

        setTimeout(function () {
            window.location.href = mailtoUrl;

            bookingForm.style.display = 'none';
            modalSuccess.style.display = 'flex';
            document.getElementById('success-name').textContent = nameInput.value.trim();

            submitBtn.disabled = false;
            submitText.style.display = '';
            submitLoading.style.display = 'none';
        }, 800);
    });

    /* --- FAQ accordion --- */
    var faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function (item) {
        var question = item.querySelector('.faq-question');
        var answer = item.querySelector('.faq-answer');

        question.addEventListener('click', function () {
            var isOpen = item.classList.contains('open');

            faqItems.forEach(function (other) {
                other.classList.remove('open');
                var otherAnswer = other.querySelector('.faq-answer');
                otherAnswer.style.maxHeight = null;
                other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            if (!isOpen) {
                item.classList.add('open');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

});
