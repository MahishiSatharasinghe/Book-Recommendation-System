
const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopup = document.querySelector('.btnLogin-popup');
const iconClose = document.querySelector('.icon-close');
const serviceBoxes = document.querySelectorAll('.service-box');
registerLink.addEventListener('click',()=>{
wrapper.classList.add('active');


})

loginLink.addEventListener('click',()=>{
wrapper.classList.remove('active');

})

btnPopup.addEventListener('click',()=>{
wrapper.classList.add('active-popup');

})


iconClose.addEventListener('click',()=>{
wrapper.classList.remove('active-popup');

})

/*document.addEventListener('DOMContentLoaded', function() {
    const servicesLink = document.querySelector('.navigation a[href="service.html"]');

    // Add event listener to the Services link
    servicesLink.addEventListener('click', function(event) {
        // Prevent the default behavior of the link (e.g., navigating to the href)
        event.preventDefault();

        // Redirect to the service.html page
        window.location.href = 'service.html';
    });
});*/