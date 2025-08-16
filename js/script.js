document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const burger = document.querySelector('.burger');
    const navList = document.querySelector('.nav__list');
    
    if (burger && navList) {
        burger.addEventListener('click', function() {
            this.classList.toggle('active');
            navList.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (burger && navList && burger.classList.contains('active')) {
                    burger.classList.remove('active');
                    navList.classList.remove('active');
                }
            }
        });
    });
    
    // Scroll animations
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.fade-in');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('animated');
            }
        });
    };
    
    // Run once on page load
    animateOnScroll();
    
    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Teachers filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const teacherCards = document.querySelectorAll('.teacher-card');
    
    if (filterButtons.length && teacherCards.length) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Filter teacher cards
                teacherCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Schedule filter
    const classSelect = document.getElementById('class-select');
    const daySelect = document.getElementById('day-select');
    const scheduleBody = document.querySelector('.schedule-table__body');
    
    if (classSelect && daySelect && scheduleBody) {
        // Sample schedule data (in a real app, this would come from an API)
        const scheduleData = {
            '1': {
                'monday': [
                    { number: 1, time: '08:00-08:45', subject: 'Математика', room: '101', teacher: 'Иванова М.П.' },
                    { number: 2, time: '08:55-09:40', subject: 'Русский язык', room: '102', teacher: 'Петрова И.С.' },
                    // More lessons...
                ],
                'tuesday': [
                    // Tuesday lessons...
                ],
                // Other days...
            },
            '2': {
                // Class 2 schedule...
            }
            // Other classes...
        };
        
        function updateSchedule() {
            const selectedClass = classSelect.value;
            const selectedDay = daySelect.value;
            
            // Clear current schedule
            scheduleBody.innerHTML = '';
            
            // Check if data exists for selected class and day
            if (scheduleData[selectedClass] && scheduleData[selectedClass][selectedDay]) {
                const lessons = scheduleData[selectedClass][selectedDay];
                
                lessons.forEach(lesson => {
                    const row = document.createElement('div');
                    row.className = 'schedule-table__row';
                    
                    row.innerHTML = `
                        <div class="schedule-table__cell">${lesson.number}</div>
                        <div class="schedule-table__cell">${lesson.time}</div>
                        <div class="schedule-table__cell">${lesson.subject}</div>
                        <div class="schedule-table__cell">${lesson.room}</div>
                        <div class="schedule-table__cell">${lesson.teacher}</div>
                    `;
                    
                    scheduleBody.appendChild(row);
                });
            } else {
                // No lessons for this day
                const row = document.createElement('div');
                row.className = 'schedule-table__row';
                
                row.innerHTML = `
                    <div class="schedule-table__cell" colspan="5" style="grid-column: 1 / -1;">Нет уроков</div>
                `;
                
                scheduleBody.appendChild(row);
            }
        }
        
        // Initial schedule load
        updateSchedule();
        
        // Update schedule when filters change
        classSelect.addEventListener('change', updateSchedule);
        daySelect.addEventListener('change', updateSchedule);
    }
    
    // Form submission
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // In a real app, you would send the form data to a server
            alert('Форма отправлена! Мы свяжемся с вами в ближайшее время.');
            form.reset();
        });
    });
    
    // Sticky header on scroll
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    
    // Add fade-in class to elements that should animate
    const animateElements = document.querySelectorAll('.feature-card, .teacher-card, .news-card, .achievement-card, .gallery__item, .timeline__item');
    
    animateElements.forEach((element, index) => {
        // Add fade-in class with delay for staggered animation
        element.classList.add('fade-in');
        element.style.animationDelay = `${index * 0.1}s`;
    });
});