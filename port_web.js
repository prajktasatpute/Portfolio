// This is a simple script to add some interactivity, like a console message.
// You can expand this to handle form submissions, add animations, etc.

document.addEventListener('DOMContentLoaded', () => {
    console.log('Prajkta Satpute\'s portfolio website loaded successfully! ✨');
});

// A simple example for a form submission (without a backend)
const contactForm = document.querySelector('#contact form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevents the default form submission behavior

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (name && email && message) {
        alert(`Thank you for your message, ${name}! I'll get back to you soon.`);
        contactForm.reset(); // Clears the form fields
    } else {
        alert('Please fill out all the fields.');
    }
});