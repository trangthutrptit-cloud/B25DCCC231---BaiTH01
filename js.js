document.addEventListener('DOMContentLoaded', () => {
    // 1. Menu Hamburger cho Mobile
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // 2. Dark/Light Mode Toggle bằng cơ chế Class trực tiếp trên thẻ html
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
        themeIcon.className = 'fa-solid fa-sun text-lg text-amber-400';
    } else {
        htmlElement.classList.remove('dark');
        themeIcon.className = 'fa-solid fa-moon text-lg';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            if (htmlElement.classList.contains('dark')) {
                htmlElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
                themeIcon.className = 'fa-solid fa-moon text-lg';
            } else {
                htmlElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
                themeIcon.className = 'fa-solid fa-sun text-lg text-amber-400';
            }
        });
    }

    // 3. Hiển thị năm hiện tại ở footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 4. Bộ lọc và Tìm kiếm dự án
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const projectSearch = document.getElementById('project-search');
    const noResultsMsg = document.getElementById('no-results');

    let currentFilter = 'all';
    let searchQuery = '';

    function filterProjects() {
        let visibleCount = 0;
        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const title = card.getAttribute('data-title').toLowerCase();

            const matchesCategory = (currentFilter === 'all' || category === currentFilter);
            const matchesSearch = title.includes(searchQuery);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (noResultsMsg) {
            noResultsMsg.classList.toggle('hidden', visibleCount > 0);
        }
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => {
                b.classList.remove('bg-blue-600', 'text-white');
                b.classList.add('card-bg', 'text-desc', 'border', 'border-slate-200');
            });
            btn.classList.add('bg-blue-600', 'text-white');
            btn.classList.remove('card-bg', 'text-desc', 'border', 'border-slate-200');

            currentFilter = btn.getAttribute('data-filter');
            filterProjects();
        });
    });

    if (projectSearch) {
        projectSearch.addEventListener('input', (e) => {
            searchQuery = e.target.value.trim().toLowerCase();
            filterProjects();
        });
    }

    // 5. Đếm ký tự tin nhắn
    const messageInput = document.getElementById('message');
    const charCount = document.getElementById('char-count');

    if (messageInput && charCount) {
        messageInput.addEventListener('input', () => {
            charCount.textContent = `${messageInput.value.length}/500 ký tự`;
        });
    }

    // 6. Validate Form liên hệ
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const formSuccess = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            nameError.classList.add('hidden');
            emailError.classList.add('hidden');
            messageError.classList.add('hidden');
            formSuccess.classList.add('hidden');

            const nameVal = nameInput.value.trim();
            if (nameVal.length < 2) {
                nameError.textContent = 'Họ tên phải có ít nhất 2 ký tự.';
                nameError.classList.remove('hidden');
                isValid = false;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                emailError.textContent = 'Địa chỉ email không hợp lệ.';
                emailError.classList.remove('hidden');
                isValid = false;
            }

            if (messageInput.value.trim().length < 10) {
                messageError.textContent = 'Tin nhắn phải có ít nhất 10 ký tự.';
                messageError.classList.remove('hidden');
                isValid = false;
            }

            if (isValid) {
                formSuccess.classList.remove('hidden');
                contactForm.reset();
                if (charCount) charCount.textContent = '0/500 ký tự';
                setTimeout(() => formSuccess.classList.add('hidden'), 5000);
            }
        });
    }

    // 7. Scroll Reveal
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));
});