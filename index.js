let menubutton = document.querySelector('.menu-toggle')
let navlinks = document.querySelector('.nav-links')
menubutton.addEventListener('click',function(){
    if (navlinks.classList.contains('Active')){
        navlinks.style.transition='transform 1s ease-in-out, opacity 1s ease-in-out, visibility 1s ease-in-out';
        navlinks.style.transform='translateY(-100%)';
        navlinks.style.opacity='0';
        navlinks.style.visibility='hidden';
        menubutton.classList.remove('Active');
        setTimeout(function(){
            navlinks.classList.remove('Active');
        },1000);
    } else{
        navlinks.style.transform='translateY(0)';
        navlinks.style.opacity='1';
        navlinks.style.visibility='visible';
        navlinks.classList.add('Active');
        menubutton.classList.add('Active');
    }
});

let imageAnimation = document.querySelector('.about-content img');
let paragraphAnimation = document.querySelector('.about-content p');
let linkAnimation = document.querySelector('.about-content .link a');
let cardAnimation = document.querySelectorAll('.event-card');
window.addEventListener('scroll',function(){
    if(imageAnimation.getBoundingClientRect().top < window.innerHeight){
        imageAnimation.classList.add('fade-left')
    } else{
        imageAnimation.classList.remove('fade-left');
    }
    if(paragraphAnimation.getBoundingClientRect().top< window.innerHeight){
        paragraphAnimation.classList.add('scale-up')
    } else{
        paragraphAnimation.classList.remove('scale-up');
    }
    if(linkAnimation.getBoundingClientRect().top< window.innerHeight){
        linkAnimation.classList.add('scale-up')
    }else{
        linkAnimation.classList.remove('scale-up');
    }
    cardAnimation.forEach(card =>{
          if(card.getBoundingClientRect().top < window.innerHeight){
        card.classList.add('event-slide');
    }else{
        card.classList.remove('event-slide');
    }
    })
  
});
let closenavlinks = document.querySelectorAll('.nav-links a');
closenavlinks.forEach(link =>{
    link.addEventListener('click',function(){
        navlinks.style.transition='transform 1s ease-in-out, opacity 1s ease-in-out, visibility 1s ease-in-out';
        navlinks.style.transform='translateY(-100%)';
        navlinks.style.opacity='0';
        navlinks.style.visibility='hidden';
        setTimeout(function(){
            navlinks.classList.remove('Active');
            menubutton.classList.remove('Active');
        },1000)
    })
})