// Login Button Functionality

document.getElementById("loginButton")
    .addEventListener("click", function (event) {
        event.preventDefault();
        const mobileNumber = 1779933459;
        const pinNumber = 1234;

        const EnteredMobileNumber = document.getElementById("mobile-number").value
        const EnteredPin = document.getElementById("id-number").value;

        const convertedMobileNumber = parseInt(EnteredMobileNumber);
        const convertedIdNumber = parseInt(EnteredPin);

        if(convertedMobileNumber === mobileNumber && convertedIdNumber === pinNumber){
         window.location.href= "./home.html"
        }else{
            alert("Invalid Credentials");
        }


    })