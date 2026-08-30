/* =========================================================
   CHILLOUTAX HUB
========================================================= */


/* =========================================================
   FOOD SLIDER
========================================================= */

const foodTrack =
    document.getElementById("foodTrack");

let currentPosition = 0;


function getCardWidth() {

    const card =
        document.querySelector(".food-card");

    if (!card) return 0;

    return card.offsetWidth + 12;

}


/* =========================================================
   NEXT SLIDE
========================================================= */

function nextSlide() {

    if (!foodTrack) return;

    const cardWidth =
        getCardWidth();

    const maxScroll =
        foodTrack.scrollWidth -
        foodTrack.clientWidth;


    currentPosition += cardWidth;


    if (currentPosition > maxScroll) {

        currentPosition = 0;

    }


    foodTrack.scrollTo({

        left: currentPosition,

        behavior: "smooth"

    });

}


/* =========================================================
   PREVIOUS SLIDE
========================================================= */

function previousSlide() {

    if (!foodTrack) return;

    const cardWidth =
        getCardWidth();


    currentPosition -= cardWidth;


    if (currentPosition < 0) {

        currentPosition =
            foodTrack.scrollWidth -
            foodTrack.clientWidth;

    }


    foodTrack.scrollTo({

        left: currentPosition,

        behavior: "smooth"

    });

}


/* =========================================================
   AUTO SLIDE
========================================================= */

let autoSlide =
    setInterval(() => {

        nextSlide();

    }, 4500);


/* =========================================================
   PAUSE ON DESKTOP HOVER
========================================================= */

if (foodTrack) {

    foodTrack.addEventListener(
        "mouseenter",
        () => {

            clearInterval(autoSlide);

        }
    );


    foodTrack.addEventListener(
        "mouseleave",
        () => {

            autoSlide =
                setInterval(() => {

                    nextSlide();

                }, 4500);

        }
    );

}


/* =========================================================
   MOBILE SWIPE
========================================================= */

let touchStartX = 0;

let touchEndX = 0;


if (foodTrack) {

    foodTrack.addEventListener(
        "touchstart",
        function(event) {

            touchStartX =
                event.changedTouches[0].screenX;

        },
        {
            passive: true
        }
    );


    foodTrack.addEventListener(
        "touchend",
        function(event) {

            touchEndX =
                event.changedTouches[0].screenX;

            handleSwipe();

        },
        {
            passive: true
        }
    );

}


function handleSwipe() {

    const distance =
        touchStartX - touchEndX;


    if (Math.abs(distance) < 50) {

        return;

    }


    if (distance > 0) {

        nextSlide();

    } else {

        previousSlide();

    }

}


/* =========================================================
   YEAR
========================================================= */

const yearElement =
    document.getElementById("year");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


/* =========================================================
   RESTAURANT INFORMATION
   FILL THESE LATER
========================================================= */

const restaurantInfo = {

    phone: "",

    location: "",

    instagram: ""

};


/* =========================================================
   PHONE
========================================================= */

const phoneElement =
    document.getElementById("phone");


if (
    phoneElement &&
    restaurantInfo.phone !== ""
) {

    phoneElement.textContent =
        restaurantInfo.phone;

    phoneElement.href =
        "tel:" +
        restaurantInfo.phone;

}


/* =========================================================
   LOCATION
========================================================= */

const locationElement =
    document.getElementById("location");


if (
    locationElement &&
    restaurantInfo.location !== ""
) {

    locationElement.textContent =
        "Google Maps";

    locationElement.href =
        restaurantInfo.location;

    locationElement.target =
        "_blank";

}


/* =========================================================
   INSTAGRAM
========================================================= */

const instagramElement =
    document.getElementById("instagram");


if (
    instagramElement &&
    restaurantInfo.instagram !== ""
) {

    instagramElement.textContent =
        "@Instagram";

    instagramElement.href =
        restaurantInfo.instagram;

    instagramElement.target =
        "_blank";

}


/* =========================================================
   IMAGE LOADING
========================================================= */

document
    .querySelectorAll("img")
    .forEach(function(img) {

        img.loading = "lazy";

    });