// GET ALL ELEMENTS WITH ELEMENT SELECTOR
const car = document.getElementById("car");
const leftButton = document.getElementById("left-btn");
const rightButton = document.getElementById("right-btn");
const lightButton = document.getElementById("light-btn");
const headligh = document.getElementById("headlight");
const upButton = document.getElementById("up-btn");
const downButton = document.getElementById("down-btn")

let distance = 20;
// LOGIC FOR CAR MOVE LEFT
leftButton.addEventListener("click", () => {
    distance -= 20;
    car.style.transform = `translateX(-${distance}px)`
})

// LOGIC FOR CAR MOVE RIGHT
rightButton.addEventListener("click", () => {
    distance += 20;
    car.style.transform = `translateX(+${distance}px)`
})

// LOGIC FOR HEADLIGHT TOGGLING
let isLightOn = false;
lightButton.addEventListener("click", () => {
    if (isLightOn) {
        headligh.style.display = "none"
        isLightOn = false;
    }else{
        headligh.style.display = "block"
        isLightOn = true;
    }
})