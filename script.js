document.addEventListener('DOMContentLoaded', function() {
    const feedbackForm = document.getElementById('feedback-form');
    const emailInput = document.getElementById('email');
    const feedbackTextarea = document.getElementById('feedback-text');
    const emailError = document.getElementById('email-error');
    const feedbackError = document.getElementById('feedback-error');
    const themeToggle = document.getElementById('theme-toggle');

    // Theme functionality
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }

    function getTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            return savedTheme;
        }
        return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }

    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    }

    // Initialize theme
    setTheme(getTheme());

    // Theme toggle event listener
    themeToggle.addEventListener('click', toggleTheme);

    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showError(element, message) {
        element.textContent = message;
        const input = element.parentElement.querySelector('input, textarea');
        input.style.borderColor = getComputedStyle(document.documentElement).getPropertyValue('--error-color');
    }

    function clearError(element) {
        element.textContent = '';
        const input = element.parentElement.querySelector('input, textarea');
        input.style.borderColor = getComputedStyle(document.documentElement).getPropertyValue('--input-border');
    }

    emailInput.addEventListener('blur', function() {
        const email = this.value.trim();
        if (email && !validateEmail(email)) {
            showError(emailError, 'Please enter a valid email address');
        } else {
            clearError(emailError);
        }
    });

    emailInput.addEventListener('input', function() {
        if (emailError.textContent) {
            const email = this.value.trim();
            if (validateEmail(email)) {
                clearError(emailError);
            }
        }
    });

    feedbackTextarea.addEventListener('blur', function() {
        const feedback = this.value.trim();
        if (!feedback) {
            showError(feedbackError, 'Please provide your feedback');
        } else {
            clearError(feedbackError);
        }
    });

    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = emailInput.value.trim();
        const feedback = feedbackTextarea.value.trim();
        let isValid = true;

        clearError(emailError);
        clearError(feedbackError);

        if (!email) {
            showError(emailError, 'Email address is required');
            isValid = false;
        } else if (!validateEmail(email)) {
            showError(emailError, 'Please enter a valid email address');
            isValid = false;
        }

        if (!feedback) {
            showError(feedbackError, 'Feedback is required');
            isValid = false;
        }

        if (isValid) {
            alert('Thank you for your feedback! Your message has been received.');
            feedbackForm.reset();
        }
    });

    // Enhanced scroll animations
    const sections = document.querySelectorAll('.section');
    const hobbyItems = document.querySelectorAll('.hobby-item');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe sections
    sections.forEach(section => {
        observer.observe(section);
    });

    // Stagger animation for hobby items
    hobbyItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
    });

    // Smooth header background on scroll
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        const currentScrollY = window.scrollY;

        if (currentScrollY > 100) {
            header.style.background = header.style.background.replace('0.8', '0.95');
        } else {
            header.style.background = header.style.background.replace('0.95', '0.8');
        }

        lastScrollY = currentScrollY;
    });

    // Playlist functionality
    const playlistContainer = document.getElementById('playlist-container');

    // Permanent default songs
    const defaultSongs = [
        {
            iframe: '<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/6med9a8ZXyaZcC4vBg4d4B?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>',
            id: 1
        },
        {
            iframe: '<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/4pFOUR3ZyXG0WUOdEamA89?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>',
            id: 2
        },
        {
            iframe: '<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/3UCGmV6nRjlY0KJ3w9eDxs?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>',
            id: 3
        },
        {
            iframe: '<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/7dAI8yA3S2HUqGomkF9zMx?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>',
            id: 4
        },
        {
            iframe: '<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/track/1Q51iSbHaglgYWepeHI93l?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>',
            id: 5
        }
    ];

    // Load permanent playlist
    function loadPlaylist() {
        renderPlaylist(defaultSongs);
    }

    // Render playlist
    function renderPlaylist(songs) {
        playlistContainer.innerHTML = songs.map((song, index) => `
            <div class="song-embed" data-index="${index}">
                ${song.iframe}
            </div>
        `).join('');
    }

    // Load playlist on page load
    loadPlaylist();

    // Image Modal functionality
    const imageModal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const closeImageModal = document.querySelector('.close-image-modal');

    // Open image modal function (global for onclick)
    window.openImageModal = function(imgElement) {
        imageModal.style.display = 'block';
        modalImage.src = imgElement.src;
        modalImage.alt = imgElement.alt;
        document.body.style.overflow = 'hidden';
    };

    // Close image modal
    function closeImageModalFunction() {
        imageModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Event listeners for image modal
    closeImageModal.addEventListener('click', closeImageModalFunction);

    // Close modal when clicking outside the image
    imageModal.addEventListener('click', function(event) {
        if (event.target === imageModal) {
            closeImageModalFunction();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && imageModal.style.display === 'block') {
            closeImageModalFunction();
        }
    });

    // Hobby Modal functionality
    const hobbyModal = document.getElementById('hobby-modal');
    const hobbyModalTitle = document.getElementById('hobby-modal-title');
    const hobbyModalImage = document.getElementById('hobby-modal-image');
    const hobbyModalDescription = document.getElementById('hobby-modal-description');
    const closeHobbyModal = document.querySelector('.close-hobby-modal');

    // Hobby data with enhanced details
    const hobbies = {
        fitness: {
            title: 'Fitness & Wellness',
            icon: '💪',
            image: 'images/fitness.jpg',
            description: "I'm passionate about staying fit and healthy through regular gym workouts. I enjoy strength training, cardio exercises, and maintaining a consistent fitness routine that keeps me energized and motivated throughout the day.",
            highlights: [
                'Strength Training',
                'Cardio Workouts',
                'Healthy Lifestyle',
                'Personal Growth'
            ]
        },
        movies: {
            title: 'Cinema & Storytelling',
            icon: '🎬',
            image: 'images/movies.jpg',
            description: "I love exploring different genres of films, from thrilling action movies to thought-provoking dramas and captivating sci-fi adventures. There's nothing quite like getting immersed in a great story and experiencing the artistry of cinematography and storytelling.",
            highlights: [
                'Action & Adventure',
                'Drama & Character Study',
                'Sci-Fi & Fantasy',
                'Cinematography Art'
            ]
        }
    };

    // Open hobby modal function (global for onclick)
    window.openHobbyModal = function(hobbyKey) {
        const hobby = hobbies[hobbyKey];
        if (hobby) {
            // Add icon to title
            hobbyModalTitle.innerHTML = `${hobby.icon} ${hobby.title}`;
            hobbyModalImage.src = hobby.image;
            hobbyModalImage.alt = hobby.title;

            // Enhanced description with highlights
            const highlightsHtml = hobby.highlights.map(highlight =>
                `<span class="highlight-tag">${highlight}</span>`
            ).join('');

            hobbyModalDescription.innerHTML = `
                <div class="hobby-description-text">${hobby.description}</div>
                <div class="hobby-highlights">
                    <div class="highlights-label">Key Interests:</div>
                    <div class="highlights-container">${highlightsHtml}</div>
                </div>
            `;

            hobbyModal.style.display = 'block';
            document.body.style.overflow = 'hidden';

            // Add entrance animation
            const modalContent = hobbyModal.querySelector('.modal-content');
            modalContent.style.animation = 'modalSlideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        }
    };

    // Close hobby modal
    function closeHobbyModalFunction() {
        hobbyModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Event listeners for hobby modal
    closeHobbyModal.addEventListener('click', closeHobbyModalFunction);

    // Close modal when clicking outside
    hobbyModal.addEventListener('click', function(event) {
        if (event.target === hobbyModal) {
            closeHobbyModalFunction();
        }
    });

    // Close hobby modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && hobbyModal.style.display === 'block') {
            closeHobbyModalFunction();
        }
    });
});