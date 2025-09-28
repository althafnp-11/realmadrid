// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Player Stats Toggle
    const statsButtons = document.querySelectorAll('.stats-button');
    statsButtons.forEach(button => {
        button.addEventListener('click', function() {
            const stats = this.getAttribute('data-stats');
            const statsDiv = this.nextElementSibling;
            if (statsDiv.innerHTML === '') {
                statsDiv.innerHTML = stats;
                this.textContent = 'Hide Stats';
            } else {
                statsDiv.innerHTML = '';
                this.textContent = 'View Stats';
            }
        });
    });

    // Contact Form Handler
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (name && email && message) {
            alert(`Thank you, ${name}! Your message has been sent. Hala Madrid!`);
            contactForm.reset();
        } else {
            alert('Please fill out all fields.');
        }
    });

    // Shop Buy Button Alert (Placeholder)
    const buyButtons = document.querySelectorAll('.buy-button');
    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Thank you for your purchase! Item added to cart.');
        });
    });
});