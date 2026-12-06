function toggleDropoff() {
    let sameLocation = document.getElementById("sameLocationReturn");
    let dropoffBox = document.getElementById("dropoffBox");

    if (sameLocation.checked) {
        dropoffBox.style.display = "none";

    } 

    else {
        dropoffBox.style.display = "block";
    }
    
    updatePrice();
    
}

function filterCars(type) {
    let cars = document.getElementsByClassName("car-option");

    for (let i = 0; i < cars.length; i++ )
    {
        let carType = cars[i].getAttribute("data-type");

        if (type == "all" || carType == type) 
        {
            cars[i].style.display="block";
        }
        else 
        {
            cars[i].style.display="none";
        }
    }
}

const different_location_fee = 23;
const YOUNG_DRIVER_SURCHARGE = 25;

function getRentalDays() {
    let pickupDate = document.getElementById("pickupDate").value;
    let pickupTime = document.getElementById("pickupTime").value;
    let dropoffDate = document.getElementById("dropoffDate").value;
    let dropoffTime = document.getElementById("dropoffTime").value;

    if (pickupDate == "" || pickupTime == "" || dropoffDate == "" || dropoffTime == "" ) 
    {
        return 0;
    }

let start = new Date(pickupDate + "T" + pickupTime);
let end = new Date(dropoffDate + "T" + dropoffTime);

let hours = (end - start) / (1000 * 60 * 60);

if (hours<= 0) {
    return 0;
}

return Math.ceil(hours/24);

}

function getSelectedCar() {
    for (let i=1; i<= 15; i++) {
        let car = document.getElementById("car" + i);

        if(car.checked) {
            return car;
            }
        }

        return null;
    }

    function updatePrice() { 
        let days = getRentalDays();
        let car = getSelectedCar();
        let names = [];
        let prices = [];
        let total = 0;
        
        let PickupPoint = document.getElementById("pickupLocation").value;
        let dropoffPoint = document.getElementById("dropoffLocation").value;
        let SameLocReturn = document.getElementById("sameLocationReturn").checked;

        if(SameLocReturn) {
            dropoffPoint = PickupPoint;
        }

        document.getElementById("summaryPickup").innerHTML = "Pick up: " + PickupPoint + " " + document.getElementById("pickupDate").value + " " + document.getElementById("pickupTime").value;
        document.getElementById("summaryDroppoint").innerHTML = "Drop off: " + dropoffPoint + " " + document.getElementById("dropoffDate").value + " " + document.getElementById("dropoffTime").value;

        if (days > 0) {
            document.getElementById("summaryDays").innerHTML = days;
        }
        else{
            document.getElementById("summaryDays").innerHTML = "-";
        }

        if(car != null) {
            document.getElementById("summaryCar").innerHTML = car.value;

                if ( days > 0) {
                    let dayPrice = parseInt(car.getAttribute("data-price"));
                    let carPrice = dayPrice * days;
                    names.push("Day (&euro;" + dayPrice + " x " + days + ")");
                    prices.push(carPrice);
                    total = total + carPrice;
                }
            
            }

            let extraIds = ["extraGps", "extraSeat", "extraInsurance", "extraDriver"];
            let extraNames= ["GPS Navigation", "Child seat", "SuperCover", "Additional Driver"];

            for (let i = 0; i < extraIds.length; i++) {
                let extra = document.getElementById(extraIds[i]);

                if(extra.checked) {
                    let extraPrice = parseInt(extra.getAttribute("data-price"));
                    names.push(extraNames[i]);
                    prices.push(extraPrice);
                    total = total + extraPrice;
                }
            }

            if(SameLocReturn == false && dropoffPoint != "" && dropoffPoint != PickupPoint) {
                names.push("Different location fee");
                prices.push(different_location_fee);
                total = total + different_location_fee;
            }

            let age = parseInt(document.getElementById("age").value);

            if (age<25 && days > 0 ) {
                let youngFee = YOUNG_DRIVER_SURCHARGE * days;
                names.push("Young driver (&euro;" + YOUNG_DRIVER_SURCHARGE + " x " + days + ")");
                prices.push(youngFee);
                total = total + youngFee; 
            }

            let html = "";

            for (let i = 0; i < names.length; i++) {
                html = html + "<li><span>" + names [i] + "</span><span>&euro;" + prices[i] + "</span></li>";
            }

            document.getElementById("summaryLines").innerHTML = html;
            document.getElementById("summaryTotal").innerHTML = "&euro;" + total;
        }

        function showError(fieldId, message) {
            let errorBox = document.getElementById(fieldId + "Error");
            errorBox.innerHTML = message;
            errorBox.style.display = "block";

            let field = document.getElementById(fieldId);
            field.style.borderColor = "#cd3625";
            field.setAttribute("aria-invalid", "true");
        }

        function clearError(fieldID) {
            let errorBox = document.getElementById(fieldID + "Error");
            errorBox.innerHTML = "";
            errorBox.style.display = "none";

            let field = document.getElementById(fieldID);
            field.style.borderColor = "";
            field.style.borderColor = "";
            field.setAttribute("aria-invalid", "false");
        }

        function checkBooking(event) {
            event.preventDefault();
            let formOk = true;

            let requiredFields = ["pickupLocation", "pickupDate", "pickupTime", "dropoffDate","dropoffTime"];
            let messages = ["Please choose a pick up point.", "Please choose a pick-up date.", "Please choose a pick-up time.", "Please choose a drop off date.", "Please choose a drop off time."];

            for (let i = 0; i < requiredFields.length; i++) {
                if(document.getElementById(requiredFields[i]).value == "") {
                    showError(requiredFields[i], messages[i]);
                    formOk = false;
                }
                else {
                    clearError(requiredFields[i]);
                }
            }

            let sameLocation = document.getElementById("sameLocationReturn").checked;


                if (sameLocation == false && document.getElementById("dropoffLocation").value == "") {
                    showError("dropoffLocation", "Please choose a drop off location.");
                    formOk = false;
                } else {
                    clearError("dropoffLocation");
                }

                let pickupDate = document.getElementById("pickupDate").value;
                let pickupTime = document.getElementById("pickupTime").value;
                let dropoffDate = document.getElementById("dropoffDate").value;
                let dropoffTime = document.getElementById("dropoffTime").value;

                if (pickupDate != "" && pickupTime != "") {
                    let start = new Date(pickupDate + "T" + pickupTime);
                    let now = new Date();

                    if(start < now) {
                        showError("pickupDate", "The pick up date cannot be in the past.");
                        formOk = false;
                    }
                }

                if (pickupDate != "" && dropoffDate != "" && getRentalDays() == 0) {
                    showError("dropoffDate", "The drop off must be after the pick up.");
                    formOk = false;
                }

                if(getSelectedCar() == null) {
                    document.getElementById("carError").innerHTML = "Please choose a car.";
                    document.getElementById("carError").style.display = "block";
                    formOk = false;
                } else {
                    document.getElementById("carError").style.display = "none";
                } 

                let nameFields = ["firstName", "lastName"];
                let nameMessages = ["Enter your first name.", "Enter your last name. "];

                for (let i = 0; i < nameFields.length; i++) {
                    if (document.getElementById(nameFields[i]).value.length < 2) {
                        showError(nameFields[i], nameMessages[i]);
                        formOk = false;
                    } else {
                        clearError(nameFields[i]);
                    }
                }

                let email = document.getElementById("email");

                if (email.value == "") {
                    showError("email", "Enter your email address. ");
                    formOk = false;
                } else if (email.checkValidity() == false) {
                 showError("email", "Enter a valid email address, e.g. john@gmail.com");
                formOk = false;
                } else { 
                    clearError("email");
                }

                let phone = document.getElementById("phone");

                if (phone.value == "") {
                    showError("phone", "Enter your phone number. ");
                    formOk = false;
                } else if (phone.checkValidity() == false) {
                    showError("phone", "Enter a valid phone number.");
                    formOk = false;
                } else {
                    clearError("phone");
                }

                if(document.getElementById("age").value == "") {
                    showError("age", "Please select the driver's age.");
                    formOk = false;
                } else {
                    clearError("age");
                }

                if (document.getElementById("terms").checked == false) {
                    showError("terms", "You must accept the rental terms to book.");
                    formOk = false;
                } else {
                    clearError("terms");
                }
                    if(formOk) {
                        showThanksMessage();
                    }
                }

                function showThanksMessage() {
                    let firstName = document.getElementById("firstName").value;
                    let email = document.getElementById("email").value;
                    let car = getSelectedCar();
                    let days = getRentalDays();
                    let total = document.getElementById("summaryTotal").innerHTML;

                    let number = "CF-" + Math.floor(Math.random() * 90000 + 10000);

                    document.getElementById("thanksName").innerHTML = firstName;
                    document.getElementById("bookingNumber").innerHTML = number;
                    document.getElementById("thanksDetails").innerHTML = car.value + " for " + days + " days. Total: " + total;
                    document.getElementById("thanksEmail").innerHTML = email;

                    document.getElementById("bookingForm").style.display = "none";
                    document.getElementById("thanksMessage").style.display = "block";
                }