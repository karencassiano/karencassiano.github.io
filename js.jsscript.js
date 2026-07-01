/* variables*/
let bookedPTDate = "";
let isLoggedIn = false;


/* Select location from the location cards-names */
function selectLocation(locationName) {

    document.getElementById("location").value = locationName;
    document.getElementById("locationSelect").value = locationName;

    document.getElementById("selectedLocationText").textContent =
        "Selected location: " + locationName;

    updateUnavailableSlots();

    document.getElementById("bookSection").scrollIntoView({
        behavior: "smooth"
    });
}
function showLocation(location){

let container = document.getElementById("locationImage");

/* if image already visible → close it */
if(container.innerHTML !== ""){
container.innerHTML = "";
return;
}

if(location === "camden"){
container.innerHTML = '<img src="camdentown.jpg" alt="Camden Town">';
}

if(location === "canary"){
container.innerHTML = '<img src="canarywharf.jpg" alt="Canary Wharf">';
}

if(location === "mayfair"){
container.innerHTML = '<img src="mayfair.jpg" alt="Mayfair">';
}

if(location === "islington"){
container.innerHTML = '<img src="islington.jpg" alt="Islington">';
}

if(location === "stratford"){
container.innerHTML = '<img src="stratford.jpg" alt="Stratford">';
}

if(location === "wimbledon"){
container.innerHTML = '<img src="wimbledon.jpg" alt="Wimbledon">';
}

}

/* Update locations  */
function updateLocationFromSelect() {

    const locationName = document.getElementById("locationSelect").value;

    document.getElementById("location").value = locationName;

    document.getElementById("selectedLocationText").textContent =
        locationName === "" ? "Selected location: none" : "Selected location: " + locationName;

    updateUnavailableSlots();
}


/* Unavailble slots */
function updateUnavailableSlots() {

    const location = document.getElementById("locationSelect").value;
    const timeSelect = document.getElementById("time");

    timeSelect.value = "";

    for (let option of timeSelect.options) {
        option.disabled = false;
        option.textContent = option.value === "" ? "Select time" : option.value;
    }

    if (location === "Camden Town") {
        disableSlot("11:00");
        disableSlot("17:00");
    }

    if (location === "Mayfair") {
        disableSlot("06:00");
        disableSlot("15:00");
    }

    if (location === "Canary Wharf") {
        disableSlot("22:00");
    }
}


/* DISABLE ONE TIME SLOT */
function disableSlot(slotTime) {

    const option = document.querySelector('#time option[value="' + slotTime + '"]');

    if (option) {
        option.disabled = true;
        option.textContent = slotTime + " - Unavailable";
    }
}


/* BOOK A GYM BOX */
function bookBox() {

    if (!isLoggedIn) {
    alert("Please log in or register to complete your booking.");
    openProfile();
    return;

     }

    const location = document.getElementById("locationSelect").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const confirmation = document.getElementById("bookingConfirmation");

    if (location === "" || date === "" || time === "") {
        confirmation.style.color = "red";
        confirmation.textContent = "Please select location, date and time.";
        return;
    }

    const selectedOption = document.querySelector('#time option[value="' + time + '"]');

    if (selectedOption && selectedOption.disabled) {
        confirmation.style.color = "red";
        confirmation.textContent = "This time slot is unavailable. Please choose another time.";
        return;
    }

    confirmation.style.color = "white";
    confirmation.textContent =
        "Session reserved at " + location + " on " + date + " at " + time + ". Please complete payment below.";

    saveBooking(location, date, time);

    document.getElementById("paymentSection").style.display = "block";
}


/* PAYMENT FUNCTION */
function payNow() {

    const name = document.getElementById("cardName").value;
    const card = document.getElementById("cardNumber").value;
    const expiry = document.getElementById("expiryDate").value;
    const confirmation = document.getElementById("paymentConfirmation");

    if (name === "" || card === "" || expiry === "") {
        confirmation.style.color = "red";
        confirmation.textContent = "Please complete all payment details.";
        return;
    }

    confirmation.style.color = "white";
    confirmation.textContent =
        "✔ Booking confirmed. Payment successful. We look forward to seeing you!";

        let qrContainer = document.getElementById("qrCode");

qrContainer.innerHTML = "";

new QRCode(qrContainer, {
    text: "YGBOX ENTRY ACCESS",
    width:150,
    height:150
});
}
/* Open loyalty page */
function openLoyalty() {
    document.getElementById("homePage").style.display = "none";
    document.getElementById("loyaltyPage").style.display = "block";
   
}
/* Go home btn to close the window */

function goHome() {

document.getElementById("homePage").style.display = "block";

document.getElementById("loyaltyPage").style.display = "none";

document.getElementById("aboutPage").style.display = "none";

document.getElementById("contactPage").style.display = "none";

window.scrollTo(0,0);

}


/* Join loyalty programme */
function joinLoyalty(){

    const name = document.getElementById("loyaltyName").value;
    const email = document.getElementById("loyaltyEmail").value;
    const message = document.getElementById("loyaltyJoinMessage");

    if(name === "" || email === ""){
        message.style.color = "red";
        message.textContent = "Please enter your name and email.";
        return;
    }

    message.style.color = "#00ff88";
    message.textContent = "Joined! Welcome to YGBOX Loyalty, " + name + "!";
}

/* Open personal training booking */
function openPTBooking() {
    document.getElementById("ptBookingModal").style.display = "flex";
}

/* Close perosnal t booking */
function closePTBooking() {
    document.getElementById("ptBookingModal").style.display = "none";
}

/* Book personal trainer  */
function bookPT() {
    const trainer = document.getElementById("trainerSelect").value;
    const location = document.getElementById("ptLocation").value;
    const date = document.getElementById("ptDate").value;
    const time = document.getElementById("ptTime").value;
    const confirmation = document.getElementById("ptConfirmation");

    if (trainer === "" || location === "" || date === "" || time === "") {
        confirmation.style.color = "beige";
        confirmation.textContent = "Please select trainer, location, date and time.";
        return;
    }

    bookedPTDate = date;

    confirmation.style.color = "#00ff88";
    confirmation.textContent =
        "PT session booked with " + trainer + " at " + location + " on " + date + " at " + time + ".";

    setTimeout(function () {
        closePTBooking();

        document.getElementById("trainerSelect").value = "";
        document.getElementById("ptLocation").value = "";
        document.getElementById("ptDate").value = "";
        document.getElementById("ptTime").value = "";

        confirmation.textContent = "";
    }, 3000);
}


/* FOOD MENU */
function openMenu() {

    document.getElementById("menuCard").style.display = "flex";
}


/* Close food menu */
function closeMenu() {

    document.getElementById("menuCard").style.display = "none";
}


/* OPEN PROFILE  */
function openProfile() {

    document.getElementById("profileModel").style.display = "flex";
}


/* CLOSE PROFILE  */
function closeProfile() {

    document.getElementById("profileModel").style.display = "none";
}


/* Log in or register  */
function loginUser() {

    const name = document.getElementById("loginName").value;
    const email = document.getElementById("loginEmail").value;

    if (name === "" || email === "") {
        alert("Please enter your name and email.");
        return;
    }

    isLoggedIn = true;

    document.getElementById("loginSection").style.display = "none";
    document.getElementById("profileContent").style.display = "block";

    document.getElementById("profileName").innerText = name;
    document.getElementById("profileInitial").innerText = name.charAt(0).toUpperCase();

    alert("You are logged in. You can now book a box.");

    closeProfile();
}


/* LOGIN WITH APPLE */
function loginWithApple() {

    document.getElementById("loginName").value = "Apple User";
    document.getElementById("loginEmail").value = "appleuser@email.com";

    loginUser();
}


/* Login with google */
function loginWithGoogle() {

    document.getElementById("loginName").value = "Google User";
    document.getElementById("loginEmail").value = "googleuser@email.com";

    loginUser();
}


/* Sabe booking information in profile */
function saveBooking(location, date, time) {

    const bookingText = location + " — " + date + " at " + time;

    document.getElementById("userBookingDetails").innerText = bookingText;
    document.getElementById("cancelBookingBtn").style.display = "inline-block";
}


/* CANCEL BOOKING */
function cancelBooking() {

    const bookingText = document.getElementById("userBookingDetails").innerText;

    if (bookingText === "No booking yet") {
        alert("You have no booking to cancel.");
        return;
    }

    const bookingParts = bookingText.split(" — ");
    const dateTime = bookingParts[1].split(" at ");

    const date = dateTime[0];
    const time = dateTime[1];

    const bookingDateTime = new Date(date + "T" + time);
    const now = new Date();

    const difference = bookingDateTime - now;
    const hoursDifference = difference / (1000 * 60 * 60);

    if (hoursDifference <= 3) {
        alert("Bookings can only be cancelled more than 3 hours before the session.");
        return;
    }

    document.getElementById("userBookingDetails").innerText = "No booking yet";
    document.getElementById("cancelBookingBtn").style.display = "none";

    alert("Your booking has been cancelled successfully.");
}
function openBoxInfo(type){

if(type === "resistance"){
alert("Resistance machines help users train strength safely.");
}

if(type === "stretching"){
alert("Stretching area for flexibility and recovery.");
}

if(type === "weights"){
alert("Free weights area for strength training.");
}

if(type === "cardio"){
alert("Cardio machines such as treadmill and bikes.");
}

if(type === "programme"){
alert("Structured training programmes designed to guide workouts.");
}

if(type === "box"){
alert("Your private box area where you can train in your own dedicated space.");
}

}
function openAbout() {

document.getElementById("homePage").style.display = "none";
document.getElementById("aboutPage").style.display = "block";

window.scrollTo(0,0);

}

/* Contact us message  */
function openContact(){

document.getElementById("homePage").style.display = "none";
document.getElementById("loyaltyPage").style.display = "none";
document.getElementById("aboutPage").style.display = "none";
document.getElementById("contactPage").style.display = "block";

window.scrollTo(0,0);

}
function sendMessage(){

let name = document.getElementById("contactName").value;
let email = document.getElementById("contactEmail").value;
let message = document.getElementById("contactMessage").value;

let confirmation = document.getElementById("contactConfirmation");

if(name === "" || email === "" || message === ""){
confirmation.style.color = "red";
confirmation.textContent = "Please complete all fields.";
return;
}

confirmation.style.color = "white";
confirmation.textContent = "Thank you! Your message has been sent. Our team will contact you soon.";

}