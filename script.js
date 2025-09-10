document.addEventListener('DOMContentLoaded', function () {
    const tabsContainer = document.getElementById('tabs-container');
    const tabButtons = tabsContainer.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabsContainer.addEventListener('click', (e) => {
        const clickedButton = e.target.closest('.tab-btn');
        if (!clickedButton) return;

        const targetId = clickedButton.dataset.target;
        const targetContent = document.getElementById(targetId);

        tabButtons.forEach(btn => btn.classList.remove('active'));
        clickedButton.classList.add('active');
        
        tabContents.forEach(content => content.classList.remove('active'));
        if (targetContent) {
            targetContent.classList.add('active');
        }
    });

    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    const header = document.getElementById('header');
    const navLinks = header.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});