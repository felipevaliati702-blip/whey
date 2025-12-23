document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Date Logic
    const dateSpan = document.getElementById('current-date');
    if (dateSpan) {
        const now = new Date();
        // Format: DD/MM/YYYY
        const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
        dateSpan.textContent = now.toLocaleDateString('pt-BR', options);
    }

    // Creating meaningful interactions
    // FAQ Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            // Close others (optional - removing this line allows multiple open)
            // faqItems.forEach(i => { if(i !== item) i.classList.remove('active'); });

            item.classList.toggle('active');
        });
    });

    console.log("App initialized - Ready to boost fitness!");
});
