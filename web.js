const slides = document.querySelectorAll(".slide");

let index = 0;

function showSlide(i){

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[i].classList.add("active");
}

function nextSlide(){

    index++;

    if(index >= slides.length){
        index = 0;
    }

    showSlide(index);
}

function prevSlide(){

    index--;

    if(index < 0){
        index = slides.length - 1;
    }

    showSlide(index);
}

document.querySelector(".next").addEventListener("click", nextSlide);

document.querySelector(".prev").addEventListener("click", prevSlide);


setInterval(() => {
    nextSlide();
}, 4000);


function openCategory(id){

    document.getElementById(id).style.display = "block";

    document.getElementById(id).scrollIntoView({
        behavior:"smooth"
    });
}


function goBack(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

    document.querySelectorAll(".details-section").forEach(section => {
        section.style.display = "none";
    });
}


function openLogin(){

    document.getElementById("loginOverlay").style.display = "flex";
}


function closeLogin(){

    document.getElementById("loginOverlay").style.display = "none";
}


window.addEventListener("click", function(e){

    let overlay = document.getElementById("loginOverlay");

    if(e.target === overlay){

        overlay.style.display = "none";
    }
});


function goToLuxe(){

    document.getElementById("luxe-section").scrollIntoView({
        behavior:"smooth"
    });
}