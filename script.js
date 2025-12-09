let menuIcon=document.querySelector('#menu-icon');
let navbar=document.querySelector('.navbar');

menuIcon.onclick=()=>{
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};


let sections=document.querySelectorAll('section');
let navLinks=document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        };

    });
    let header=document.querySelector('header');

    header.classList.toggle('sticky',window.screenY>100);
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

ScrollReveal({
    distance:'80px',
    duration:2000,
    delay:200
});

ScrollReveal().reveal('.home-content,.heading',{origin:'top'});
ScrollReveal().reveal('.home-img,.services-container,.portfolio-box,.contact form',{origin:'bottom'});
ScrollReveal().reveal('.home-content h1,.about-img',{origin:'left'});
ScrollReveal().reveal('.home-content p,.about-content',{origin:'right'});

const typed = new Typed('.multiple-text',{
    strings:['Frontend developer', 'Graphic Designer', 'Video Editor'],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
});

// EmailJS Initialize
(function() {
    emailjs.init("AHJKK_rMDPSvtwD9l"); // Apni Public Key yahan paste karo
})();

// Contact Form
const form = document.getElementById('contact-Form');
const msg = document.getElementById('msg');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Button disable during sending
    const submitBtn = form.querySelector('.btn');
    const originalValue = submitBtn.value;
    submitBtn.value = "Sending...";
    submitBtn.disabled = true;
    
    // Send email via EmailJS
    emailjs.sendForm('service_kzf60mu', 'template_fb6dbu2', form)
        .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            
            // Success message
            if(msg) {
                msg.innerHTML = "✓ Message sent successfully!";
                msg.style.color = "#00ff00";
            } else {
                alert("Message sent successfully!");
            }
            
            // Reset form
            form.reset();
            
        }, function(error) {
            console.log('FAILED...', error);
            
            // Error message
            if(msg) {
                msg.innerHTML = "✗ Failed to send message. Try again!";
                msg.style.color = "#ff0000";
            } else {
                alert("Failed to send message!");
            }
        })
        .finally(function() {
            // Re-enable button
            submitBtn.value = originalValue;
            submitBtn.disabled = false;
            
            // Hide message after 5 seconds
            if(msg) {
                setTimeout(() => {
                    msg.innerHTML = "";
                }, 5000);
            }
        });
});