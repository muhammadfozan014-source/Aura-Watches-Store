const slider1 = document.querySelector("#glide1");
if (slider1) {
    new Glide(slider1, {
        type: "carousel",
        startAt: 0,
        autoplay: 3000,
        gap: 0,
        hoverpause: true,
        perView: 1,
        animationDuration: 800,
        animationTimingFunc: "linear",
    }).mount();
}

const hamburger = document.querySelector(".hamburger");
const navList = document.querySelector(".nav-list");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("click");
        navList.classList.toggle("open");
    });
}
// // /POPUP/ 
// const popup = document.querySelector(".popup");
// const closepopup = document.querySelector(".popup-close");

// if(popup){
//     closepopup.addEventListener("click", () => {
//         popup.classList.add("hide-popup");
//     });

//     window.addEventListener('load',()=> {
//       setTimeout(() => {
//         popup.classList.remove("hide-popup");
//       } , 1000); 
//     }),
// }