document.addEventListener('DOMContentLoaded', () => {
    // Form submission handler
    const leadForm = document.getElementById('leadForm');
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            
            // In a real app, this would send an API request
            // For the landing page, we can redirect to WhatsApp with a pre-filled message
            const message = `Hi, my name is ${name}. I am interested in getting the best property deal. My number is ${phone}.`;
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/918828354202?text=${encodedMessage}`;
            
            // Show a simple success message or redirect
            alert(`Thank you ${name}! We will contact you at ${phone} shortly. Redirecting to WhatsApp...`);
            window.open(whatsappUrl, '_blank');
            leadForm.reset();
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
