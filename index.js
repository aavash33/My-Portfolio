/* VIEW PROJECT BUTTON */
const view_project_button =document.querySelector('.btn_view_project');


function view_project_button_func(){
window.location.href='https://github.com/aavash33/';
}

view_project_button.addEventListener("click", view_project_button_func);


/* STYLING HAM BAR */

const hamMenu = document.querySelector('.ham-menu');
const offScreenMenus = document.querySelector('.off-screen-menus');
const hamnavDiv = document.querySelector('.ham-nav');

function handleDesktopView() {
    if (window.innerWidth >= 711) {
        hamnavDiv.style.width = '0%';
    }
}

function handleMobileView() {
    if (window.innerWidth <= 710) {
        hamnavDiv.style.display = 'block';
        hamnavDiv.style.width = '100%';
    }
}

// run on resize
window.addEventListener('resize', () => {
    handleDesktopView();
    handleMobileView();
});

hamMenu.addEventListener('click', () => {
    hamMenu.classList.toggle('active');
    offScreenMenus.classList.toggle('active');

    if (hamMenu.classList.contains('active')) {
        hamnavDiv.style.display = 'inline-block';
        hamnavDiv.style.width = '20%';
    } else {
        hamnavDiv.style.display = 'block';
        hamnavDiv.style.width = '100%';
    }

    handleDesktopView();
    handleMobileView();
});




    //Displaying contact form on click of contact me button
const contactBtn = document.querySelector(".btn_contact_me");

contactBtn.addEventListener("click", () => {

    const wrapper = document.querySelector(".contact_me_form_div");
    const currentDisplay = window.getComputedStyle(wrapper).display;

    if (currentDisplay === "none") {

        wrapper.style.display = "flex";

        const form = document.querySelector(".contact_me_form");

        // Start in the closed state
        form.classList.add("closing");

        // Animate to the open state
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                form.classList.remove("closing");
            });
        });

    } else {
        console.log("Contact form is already displayed");
    }

});

    /* Undisplaying contact form on cancel */
const resetBtn = document.querySelector(".contacts_reset");

resetBtn.addEventListener("click", () => {

    const wrapper = document.querySelector(".contact_me_form_div");
    const form = document.querySelector(".contact_me_form");

    const currentDisplay = window.getComputedStyle(wrapper).display;

    if (currentDisplay === "flex") {

        // Play closing animation
        form.classList.add("closing");

        // Hide after animation completes
       setTimeout(() => {
    wrapper.style.display = "none";
    // form.classList.remove("closing"); <-- Remove this line
}, 600);

    } else {
        console.log("Contact form is already hidden");
    }

});

        /* JS for receiving email messages */

       document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector('.contact_me_form');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    emailjs.sendForm('service_eyusu8c', 'template_9dw511c', this)
      .then(() => {
        alert('Message sent!');
        form.reset();
      })
      .catch(err => console.error(err));
  });
});


//JS For changing the border radius of the image on scroll
const img = document.querySelector('.my_img');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            img.classList.add('scrolled');
        } else {
            console.log("do nothing")
        }
    });
}, {
    threshold: 0.5
});

observer.observe(img);