let username = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let password2 = document.querySelector('#password2');
let form = document.querySelector('#form');

function ShowError(input, message) {
    const formControl = input.parentElement;
    formControl.className = 'form-control error';
    const small = formControl.querySelector('small');
    small.innerText = message;
}

function ShowSuccess(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control success';
}

function checkEmail(input){
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (re.test(input.value.trim())) {
        ShowSuccess(input);
    } else {
        ShowError(input, 'Email is not valid');
    }
}

function CheckInputLength(input, min, max){
    if (input.value.length < min){
        ShowError(input, `${GetFieldName(input)} must be at least ${min} characters`);
    }
    else if (input.value.length > max){
        ShowError(input, `${GetFieldName(input)} must be less than ${max} characters`);
    }
    else {
        ShowSuccess(input);
    }
}

function GetFieldName(input){
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

function checkPasswordsMatch(input1, input2){
    if (input1.value !== input2.value) {
        ShowError(input2, 'Passwords do not match');
    }
}

form.addEventListener('submit', (e)=>{
    e.preventDefault();

    CheckInputLength(username, 3, 15);
    CheckInputLength(password, 6, 20);
    checkEmail(email);
    checkPasswordsMatch(password, password2);
});
