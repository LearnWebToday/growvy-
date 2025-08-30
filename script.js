document.addEventListener("DOMContentLoaded", function() {
       const footerPlaceholder = document.getElementById('footer-placeholder');
    
    if (footerPlaceholder) {
        fetch('footer.html') 
            .then(response => {
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                return response.text(); 
            })
            .then(data => {
                footerPlaceholder.innerHTML = data;
            })
            .catch(error => {
                console.error('Error fetching the footer:', error);
                
                footerPlaceholder.innerHTML = "<p style='text-align:center; color:red;'>Error loading footer.</p>";
            });
    }
});



const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.navbar nav ul');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});