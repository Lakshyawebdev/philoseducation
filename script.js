document.addEventListener('DOMContentLoaded', () => {
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById('scrollProgress').style.width = scrolled + '%';
    });

    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    navToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        navToggle.classList.toggle('active');
    });
    document.querySelectorAll('#mobileMenu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            navToggle.classList.remove('active');
        });
    });

    document.querySelectorAll('.bento-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mx', `${x}px`);
            card.style.setProperty('--my', `${y}px`);
        });
    });

    const statNumbers = document.querySelectorAll('.stat-num');
    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endValue = parseInt(target.getAttribute('data-count'));
                const suffix = target.getAttribute('data-suffix') || ''; 
                let startValue = 0;
                const duration = 2000; 
                const increment = endValue / (duration / 16); 
                const updateCounter = () => {
                    startValue += increment;
                    if (startValue < endValue) {
                        target.innerText = Math.ceil(startValue) + suffix;
                        requestAnimationFrame(updateCounter);
                    } else {
                        target.innerText = endValue + suffix; 
                    }
                };
                updateCounter();
                observer.unobserve(target); 
            }
        });
    }, { threshold: 0.5 }); 
    statNumbers.forEach(stat => countObserver.observe(stat));

    const reviewsGrid = document.getElementById('googleReviewsGrid');
    if (reviewsGrid) {
        const sampleReviews = [
            {
                author_name: "Sarah Jenkins",
                rating: 5,
                relative_time: "2 weeks ago",
                text: "The Total Care Protocol is amazing. My son's grades improved dramatically within just one semester. The expert mentors are highly dedicated!",
                profile_photo_url: "" 
            },
            {
                author_name: "Michael T.",
                rating: 5,
                relative_time: "1 month ago",
                text: "Excellent University Prep Matrix. We got continuous analytics about the progress. Highly recommend NexGen for higher education mapping.",
                profile_photo_url: "" 
            },
            {
                author_name: "Aisha R.",
                rating: 4,
                relative_time: "3 months ago",
                text: "Beautiful hybrid spaces in Dubai. The small class sizes really made a difference in my focus. Best decision I made for my academic career.",
                profile_photo_url: "" 
            }
        ];

        const getGoogleIcon = () => `
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
        `;

        const getStarIcon = (isFilled) => `
            <svg viewBox="0 0 24 24" fill="${isFilled ? '#FBBC05' : '#E8EAED'}" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            </svg>
        `;

        sampleReviews.forEach((review, index) => {
            const delayClass = index > 0 ? `delay-${index}` : '';
            let starsHTML = '';
            for (let i = 1; i <= 5; i++) { starsHTML += getStarIcon(i <= review.rating); }
            const initial = review.author_name.charAt(0).toUpperCase();
            const avatarContent = review.profile_photo_url ? `<img src="${review.profile_photo_url}" alt="${review.author_name}">` : initial;
            
            const cardHTML = `
                <div class="review-card reveal ${delayClass}">
                    <div class="review-header">
                        <div class="reviewer-info">
                            <div class="reviewer-avatar">${avatarContent}</div>
                            <div class="reviewer-details">
                                <h5>${review.author_name}</h5>
                                <span class="review-date">${review.relative_time}</span>
                            </div>
                        </div>
                        <div class="google-icon">${getGoogleIcon()}</div>
                    </div>
                    <div class="review-stars">${starsHTML}</div>
                    <p class="review-text">"${review.text}"</p>
                </div>
            `;
            reviewsGrid.insertAdjacentHTML('beforeend', cardHTML);
        });

        const reviewCards = document.querySelectorAll('#googleReviewsGrid .reveal');
        const reviewObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('active'); }});
        }, { threshold: 0.1 });
        reviewCards.forEach(card => reviewObserver.observe(card));
    }

    const serviceOptions = document.querySelectorAll('.service-option');
    const formArea = document.getElementById('dynamicFormArea');
    const conditionalGroups = document.querySelectorAll('.conditional-fields');
    const formTitle = document.getElementById('formDynamicTitle');

    const titles = {
        'homeschool': 'Step 2: Home Schooling Details',
        'english': 'Step 2: Language Programme Details',
        'exam': 'Step 2: Exam Preparation Details',
        'university': 'Step 2: Placement Profile',
        'cpd': 'Step 2: Institutional Details'
    };

    serviceOptions.forEach(option => {
        option.addEventListener('click', () => {
            const formType = option.getAttribute('data-form');

            serviceOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');

            conditionalGroups.forEach(group => {
                group.classList.remove('active');
                group.querySelectorAll('input, select').forEach(input => input.required = false);
            });

            const targetGroup = document.getElementById(`fields-${formType}`);
            if (targetGroup) {
                targetGroup.classList.add('active');
                targetGroup.querySelectorAll('input, select').forEach(input => input.required = true);
            }

            formTitle.style.opacity = '0';
            setTimeout(() => {
                formTitle.innerText = titles[formType] || 'Step 2: Enter Details';
                formTitle.style.opacity = '1';
                formTitle.style.transition = 'opacity 0.3s ease';
            }, 200);

            if (!formArea.classList.contains('visible')) {
                formArea.classList.add('visible');
            } else {
                formArea.style.animation = 'none';
                void formArea.offsetWidth; 
                formArea.style.animation = 'slideDownFade 0.4s var(--ease-spring) forwards';
            }
        });
    });

});