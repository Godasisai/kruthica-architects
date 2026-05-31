/* ==========================================================================
   KRUTHICA ARCHITECTS - INTERACTIVE APPLICATIONS ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Sticky Header & Shrink State --- */
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger initially in case page loaded scrolled down


    /* --- 2. Mobile Menu Toggle Mechanism --- */
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const toggleMenu = () => {
        const isOpen = navMenu.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', isOpen);
        // Prevent body scrolling when mobile menu is open
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };
    
    mobileToggle.addEventListener('click', toggleMenu);
    
    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });


    /* --- 3. Scroll-Spy Menu Highlights (Intersection Observer) --- */
    const sections = document.querySelectorAll('section[id]');
    
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -50% 0px', // Trigger near center-top of viewport
        threshold: 0
    };
    
    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                
                navLinks.forEach(link => link.classList.remove('active'));
                if (correspondingLink) {
                    correspondingLink.classList.add('active');
                }
            }
        });
    };
    
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));


    /* --- 4. Portfolio Lightbox Gallery Control --- */
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    let currentIndex = 0;
    const galleryItems = Array.from(portfolioCards).map(card => {
        return {
            src: card.getAttribute('data-src'),
            title: card.querySelector('.card-title').textContent,
            tag: card.querySelector('.card-tag').textContent,
            details: card.querySelector('.card-details').textContent
        };
    });
    
    const openLightbox = (index) => {
        currentIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };
    
    const closeLightbox = () => {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        // Restore body scroll only if mobile nav is not open
        if (!navMenu.classList.contains('open')) {
            document.body.style.overflow = '';
        }
    };
    
    const updateLightboxContent = () => {
        const item = galleryItems[currentIndex];
        lightboxImg.style.opacity = 0;
        
        setTimeout(() => {
            lightboxImg.src = item.src;
            lightboxImg.alt = `${item.tag}: ${item.title}`;
            lightboxCaption.innerHTML = `<strong>${item.title}</strong><br><small style="font-size: 0.8rem; letter-spacing: 0.1em; color: var(--slate-color); text-transform: uppercase;">${item.details}</small>`;
            lightboxCounter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
            lightboxImg.style.opacity = 1;
        }, 150);
    };
    
    const nextImage = () => {
        currentIndex = (currentIndex + 1) % galleryItems.length;
        updateLightboxContent();
    };
    
    const prevImage = () => {
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        updateLightboxContent();
    };
    
    // Attach portfolio card triggers
    portfolioCards.forEach((card, index) => {
        card.addEventListener('click', () => openLightbox(index));
    });
    
    // Lightbox navigational controls
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', nextImage);
    lightboxPrev.addEventListener('click', prevImage);
    
    // Backdrop click close
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Keyboard accessibility listeners
    window.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });


    /* --- 5. Interactive Materiality Tab Switcher --- */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active states from buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Fade out current contents, fade in target content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.getAttribute('id') === `tab-${targetTab}`) {
                    content.classList.add('active');
                }
            });
        });
    });


    /* --- 6. Consultation Inquiry Form Validation --- */
    const inquiryForm = document.getElementById('inquiryForm');
    const successOverlay = document.getElementById('formSuccess');
    const resetFormBtn = document.getElementById('resetFormBtn');
    
    // Form Inputs
    const clientName = document.getElementById('clientName');
    const clientPhone = document.getElementById('clientPhone');
    const clientEmail = document.getElementById('clientEmail');
    const inquiryType = document.getElementById('inquiryType');
    
    // Error spans
    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');
    const emailError = document.getElementById('emailError');
    const typeError = document.getElementById('typeError');
    
    // Validation Helpers
    const validateEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };
    
    const validatePhone = (phone) => {
        // Standard phone pattern checking: minimum 10 digits
        const cleanPhone = phone.replace(/[^0-9+]/g, '');
        return cleanPhone.length >= 10;
    };
    
    const checkInput = (input, validator, errorSpan) => {
        const val = input.value.trim();
        let isValid = true;
        
        if (val === '') {
            isValid = false;
        } else if (validator && !validator(val)) {
            isValid = false;
        }
        
        const formGroup = input.parentElement;
        if (isValid) {
            formGroup.classList.remove('invalid');
        } else {
            formGroup.classList.add('invalid');
        }
        
        return isValid;
    };
    
    // Remove invalid indicators immediately when editing/typing
    const attachLiveInputHandler = (input) => {
        input.addEventListener('input', () => {
            input.parentElement.classList.remove('invalid');
        });
        if (input.tagName === 'SELECT') {
            input.addEventListener('change', () => {
                input.parentElement.classList.remove('invalid');
            });
        }
    };
    
    [clientName, clientPhone, clientEmail, inquiryType].forEach(attachLiveInputHandler);
    
    // Submit Handler
    inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Execute comprehensive validation checks
        const isNameValid = checkInput(clientName, null, nameError);
        const isPhoneValid = checkInput(clientPhone, validatePhone, phoneError);
        const isEmailValid = checkInput(clientEmail, validateEmail, emailError);
        const isTypeValid = checkInput(inquiryType, null, typeError);
        
        if (isNameValid && isPhoneValid && isEmailValid && isTypeValid) {
            // Success State - Show confirmation card overlay
            successOverlay.classList.add('active');
            
            // Console audit log in lieu of server backend (to avoid fluff, mock visual database entry)
            console.log('--- Kruthica Architects Inquiry Logged ---');
            console.log('Name:', clientName.value);
            console.log('Phone:', clientPhone.value);
            console.log('Email:', clientEmail.value);
            console.log('Cluster Selected:', inquiryType.value);
            console.log('Project Parameters:', document.getElementById('projectDetails').value);
            console.log('Timestamp:', new Date().toISOString());
            console.log('-----------------------------------------');
        }
    });
    
    // Reset Inquiry Form Option
    resetFormBtn.addEventListener('click', () => {
        inquiryForm.reset();
        
        // Clear potential lingering error states
        [clientName, clientPhone, clientEmail, inquiryType].forEach(input => {
            input.parentElement.classList.remove('invalid');
        });
        
        successOverlay.classList.remove('active');
    });

});
