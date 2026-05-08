const form = document.getElementById("contact-form");

const nameInput = document.getElementById("contact-name");
const phoneInput = document.getElementById("contact-phone");
const emailInput = document.getElementById("contact-email");
const messageInput = document.getElementById("contact-message");

const nameError = document.getElementById("name-error");
const phoneError = document.getElementById("phone-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const submitError = document.getElementById("submit-error");

nameInput.addEventListener("keyup", validateName);
phoneInput.addEventListener("keyup", validatePhone);
emailInput.addEventListener("keyup", validateEmail);
messageInput.addEventListener("keyup", validateMessage);

nameInput.addEventListener("blur", handleNameBlur);

form.addEventListener("submit", function(e){
    if (!validateForm()){
        e.preventDefault();
    }
});

function validateName() {
    const name = nameInput.value;
    const field = nameInput.parentElement;
    const icon = document.getElementById("name-icon");

    if(name.length === 0){
        nameError.innerHTML = "Name is required!";
        field.classList.add("error");
        field.classList.remove("success");
        icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x-circle"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
        return false;
    }
    if(!name.match(/^[A-Za-z]+(\s[A-Za-z]+)+$/)){
        nameError.innerHTML = "Enter full name (at least 2 names)";
        field.classList.add("error");
        field.classList.remove("success");
        icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x-circle"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
        return false;
    }
    nameError.innerHTML = "";
    field.classList.add("success");
    field.classList.remove("error");
    icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="checkIcon feather feather-check-circle"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    return true;
}

function validatePhone() {
    const phone = phoneInput.value.replace(/\D/g, "");
    const field = phoneInput.parentElement;
    const icon = document.getElementById("phone-icon"); 

    if(phone.length === 0){
        phoneError.innerHTML = "Phone number is required!";
        field.classList.add("error");
        field.classList.remove("success");
        icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x-circle"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
        return false;
    }
    if(phone.length < 10 || phone.length > 14){
        phoneError.innerHTML = "Phone must be 10-14 digits!";
        field.classList.add("error");
        field.classList.remove("success");
        icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x-circle"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
        return false;
    }
    phoneError.innerHTML = "";
    field.classList.add("success");
    field.classList.remove("error");
    icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="checkIcon feather feather-check-circle"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    return true;
}

function validateEmail() {
    const email = emailInput.value;
    const field = emailInput.parentElement;
    const icon = document.getElementById("email-icon");

    if(email.length === 0){
        emailError.innerHTML = "Email is required!";
        field.classList.add("error");
        field.classList.remove("success");
        icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x-circle"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
        return false;
    }
    if(!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)){
        emailError.innerHTML = "Invalid Email";
        field.classList.add("error");
        field.classList.remove("success");
        icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x-circle"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
        return false;
    }
    emailError.innerHTML = "";
    field.classList.add("success");
    field.classList.remove("error");
    icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="checkIcon feather feather-check-circle"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    return true;
}

function validateMessage() {
    const message = messageInput.value;
    const required = 30;
    const left = required - message.length;
    const field = messageInput.parentElement;
    const icon = document.getElementById("message-icon");

    if(left > 0){
        messageError.innerHTML = left + " more characters required!";
        field.classList.add("error");
        field.classList.remove("success");
        icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x-circle"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
        return false;
    }
    messageError.innerHTML = "";
    field.classList.add("success");
    field.classList.remove("error");
    icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="checkIcon feather feather-check-circle"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    return true;
}

function validateForm(){

    const isNameValid = validateName();
    const isPhoneValid = validatePhone();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    const isFormValid = isNameValid && isPhoneValid && isEmailValid && isMessageValid;

    if(!isFormValid){
        submitError.style.display = "block";
        submitError.innerHTML = "Please fix error!";
        
        setTimeout( function () {submitError.style.display = "none";}, 3000);
        return false;
    }
    submitError.innerHTML = "";
    return true;
}


function handleNameBlur() {
    nameInput.value = nameInput.value.trim();
    validateName();
}