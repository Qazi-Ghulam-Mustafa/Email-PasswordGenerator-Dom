var email = document.getElementById("email");
var password = document.getElementById("password");


function checkStoragePassword(password) {
    var capitalCheck = false;
    var smallCheck = false;
    var numberCheck = false;
    var specialCheck = false;

    for (var i = 0; i < password.length; i++) {
        if (password.charCodeAt(i) >= 65 && password.charCodeAt(i) <= 90) {
            capitalCheck = true;
        } else if (password.charCodeAt(i) >= 97 && password.charCodeAt(i) <= 122) {
            smallCheck = true;
        } else if (password.charCodeAt(i) >= 48 && password.charCodeAt(i) <= 57) {
            numberCheck = true;
        } else {
            specialCheck = true;
        }
    }
    var message = "missing:";
    if (capitalCheck == false) {
        message += "Capital Letter"
    }
    if (smallCheck == false) {
        message += "Small Letter"
    }
    if (numberCheck == false) {
        message += "Number"
    }
    if (specialCheck == false) {
        message += "Special Character"
    }
    if (capitalCheck == true &&
        smallCheck == true &&
        numberCheck == true &&
        specialCheck == true
    ) {
        return "True";
    }
    else{
        return message;
    }
}

function submit() {
    if (email.value == "") {
        document.getElementById("message").innerText = "Enter Your Email Adress";
        document.getElementById("message").style.color = "red";
    } else if (!email.value.includes("@")) {
        document.getElementById("message").innerText = "Please Enter Valid Email";
        document.getElementById("message").style.color = "red";
    } else if (password.value == "") {
        document.getElementById("message").innerText = "Enter Your Email Password";
        document.getElementById("message").style.color = "red";
    } else if (password.value.length < 8) {
        document.getElementById("message").innerText = "Password must be greater than 8 characters";
        document.getElementById("message").style.color = "red";
    }  else {
        var checkPassword = checkStoragePassword(password.value);
        if (checkPassword == "True") {
            document.getElementById("message").innerText = "Form Submitted Successfully";
            document.getElementById("message").style.color = "yellow";
        } else {
            alert(checkPassword);
        }
        console.log(email.value)
        console.log(password.value)
    }
}