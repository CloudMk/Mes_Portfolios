// Flash Light Effect 
let cards = document.querySelectorAll('.flashlight');
cards.forEach(card => {
    card.onmousemove = function(e){
        let x = e.pageX - card.offsetLeft;
        let y = e.pageY - card.offsetTop;

        card.style.setProperty('--x', x + 'px');
        card.style.setProperty('--y', y + 'px');
    }
});
// debug page 1 & 2
const debugPage = document.querySelector('.debug');

// turn pages when click next or prev button 
const pageTurnBtn = document.querySelectorAll('.nextprev-btn');

pageTurnBtn.forEach((el, index) =>{
    el.onclick = () => {
        const pageTurnId = el.getAttribute('data-page');
        const pageTurn = document.getElementById(pageTurnId);

        if (pageTurn.classList.contains('turn')) {
            pageTurn.classList.remove('turn');
            setTimeout(() => {
                pageTurn.style.zIndex = 20 - index;
            }, 500);
        }
        else {
            pageTurn.classList.add('turn');
            setTimeout(() => {
                pageTurn.style.zIndex = 20 + index;
            }, 500);
        }
    }
});

// contact me button when click
const pages = document.querySelectorAll('.book-page.page-right');
const contactMeBtn = document.querySelector('.btn.contact-me');

contactMeBtn.onclick = () => {
    pages.forEach((page, index) => {
        setTimeout(() => {
            page.classList.add('turn');

            setTimeout(() => {
                page.style.zIndex = 20 + index;
            }, 500);
        }, (index + 1) * 200 + 100);

    });
}

// create reverse index function 
let totalPages = pages.length;
let pageNumber = 0;

function reverseIndex() {
    pageNumber --;
    if (pageNumber < 0) {
        pageNumber = totalPages - 1;
    }
}

// back profile button when click
const backProfileBtn = document.querySelector('.back-profile');
backProfileBtn.onclick = () => {
    pages.forEach((_, index) => {
        setTimeout(() => {
            reverseIndex();
            pages[pageNumber].classList.remove('turn');
            setTimeout(() => {
                reverseIndex();
                pages[pageNumber].style.zIndex = 10 + index;
                pages[pages.length - 1].style.zIndex = 10;
                debugPage.classList.remove('turn');
            }, 500);

        }, (index + 1) * 200 + 100);
    });
}

// opening animation
const coverRight = document.querySelector('.cover.cover-right');
const pageLeft = document.querySelector('.book-page.page-left');

//opening animation (cover right animation)
setTimeout(() => {
    coverRight.classList.add('turn');
}, 2100);

setTimeout(() => {
    coverRight.style.zIndex = -1;
}, 2800);

//opening animation (cover left or profile page animation)
setTimeout(() => {
    pageLeft.style.zIndex = 20;
}, 3200);

//debug page 1 & 2
setTimeout(() => {
    debugPage.classList.remove('turn');
}, 3201);

//opening animation (all right animation)
pages.forEach((_, index) => {
    setTimeout(() => {
        reverseIndex();
        pages[pageNumber].classList.remove('turn');

        setTimeout(() => {
            reverseIndex();
            pages[pageNumber].style.zIndex = 10 + index;
        }, 500);

    }, (index + 1) * 200 + 2100);
});

//Animation for rain
function rain() {
    let cloud = document.querySelector('.cloud');
    let e = document.createElement('div');
    let left = Math.floor(Math.random() * 310);
    let width = Math.random() * 5;
    let height = Math.random() * 50;
    let duration = Math.random() * 0.5

    e.classList.add('drop');
    cloud.appendChild(e);
    e.style.left = left + 'px';
    e.style.width = 0.5 + width + 'px';
    e.style.height = 0.5 + height + 'px';
    e.style.animationDuration = 1 + duration + 's';
    
    setTimeout( function() {
        cloud.removeChild(e);
    }, 2000);
}

let viewGallery = document.getElementById('btn-see');
var timeInterval = 20;
let containerBox = document.getElementById('container-box');
let galleryContent = document.getElementById('gallery-content');
let titleGallery = document.getElementById('title-gallery');
let backGallery = document.getElementById('back-gallery');

viewGallery.addEventListener("click", () => {
    clearInterval(rainActive);
   let rainTime = setInterval(function() {
        timeInterval += 15;
    }, 1);
    
    let rainActive2 = setInterval(function() {
        rain();
    }, timeInterval);

    // console.log(timeInterval)
    setTimeout(() => {
        clearInterval(rainTime);
        clearInterval(rainActive2);
    }, 3000);
    setTimeout(() => {
        containerBox.style.transform = "scale(0)";
        galleryContent.style.transform = "scale(1, 1)";
        titleGallery.style.display = "none";
    }, 4000);

    viewGallery.classList.add('active');
    setTimeout(() => {
        containerBox.style.display = "none";
        viewGallery.style.opacity = "0";
        backGallery.style.transform = "scale(1)";
    }, 4200);

    allRainBox();

});

let rainActive = setInterval(function() {
    rain();
}, timeInterval);

backGallery.addEventListener("click", () => {
    titleGallery.style.display = "block";
    titleGallery.style.textAlign = "center";
    backGallery.style.transform = "scale(0)";
    containerBox.style.display = "flex";

    setTimeout(() => {
        containerBox.style.transform = "scale(0.8)";
        galleryContent.style.transform = "scale(0)";
        viewGallery.classList.remove('active');
        viewGallery.style.opacity = "1";

        timeInterval = 20;
        rainActive = setInterval(function() {
            rain();
        }, timeInterval);
    }, 1000);
    timeInterval = 20;
    
});

// Rain Box
function allRainBox(){
    function rain2() {
        let rainBox1 = document.querySelector('.rain-box1');
        let rainBox2 = document.querySelector('.rain-box2');
        let rainBox3 = document.querySelector('.rain-box3');
        let rainBox4 = document.querySelector('.rain-box4');
        let rainBox5 = document.querySelector('.rain-box5');
        let rainBox6 = document.querySelector('.rain-box6');
        let el1 = document.createElement('div');
        let el2 = document.createElement('div');
        let el3 = document.createElement('div');
        let el4 = document.createElement('div');
        let el5 = document.createElement('div');
        let el6 = document.createElement('div');
        let left2 = Math.floor(Math.random() * 40);
        let width2 = Math.random() * 3;
        let height2 = Math.random() * 20;
        let duration2 = Math.random() * 0.5
    
        el1.classList.add('drop2');
        el2.classList.add('drop2');
        el3.classList.add('drop2');
        el4.classList.add('drop2');
        el5.classList.add('drop2');
        el6.classList.add('drop2');
        rainBox1.appendChild(el1);
        rainBox2.appendChild(el2);
        rainBox3.appendChild(el3);
        rainBox4.appendChild(el4);
        rainBox5.appendChild(el5);
        rainBox6.appendChild(el6);
        el1.style.left = left2 + 'px';
        el1.style.width = 0.5 + width2 + 'px';
        el1.style.height = 0.5 + height2 + 'px';
        el1.style.animationDuration = 1 + duration2 + 's';
    
        el2.style.left = left2 + 'px';
        el2.style.width = 0.5 + width2 + 'px';
        el2.style.height = 0.5 + height2 + 'px';
        el2.style.animationDuration = 1 + duration2 + 's';
        
        el3.style.left = left2 + 'px';
        el3.style.width = 0.5 + width2 + 'px';
        el3.style.height = 0.5 + height2 + 'px';
        el3.style.animationDuration = 1 + duration2 + 's';
        
        el4.style.left = left2 + 'px';
        el4.style.width = 0.5 + width2 + 'px';
        el4.style.height = 0.5 + height2 + 'px';
        el4.style.animationDuration = 1 + duration2 + 's';
        
        el5.style.left = left2 + 'px';
        el5.style.width = 0.5 + width2 + 'px';
        el5.style.height = 0.5 + height2 + 'px';
        el5.style.animationDuration = 1 + duration2 + 's';
        
        el6.style.left = left2 + 'px';
        el6.style.width = 0.5 + width2 + 'px';
        el6.style.height = 0.5 + height2 + 'px';
        el6.style.animationDuration = 1 + duration2 + 's';
        
        setTimeout( function() {
            rainBox1.removeChild(el1);
            rainBox2.removeChild(el2);
            rainBox3.removeChild(el3);
            rainBox4.removeChild(el4);
            rainBox5.removeChild(el5);
            rainBox6.removeChild(el6);
        }, 2000);
    }
    
    setInterval(function() {
        rain2()
    }, 20);
}