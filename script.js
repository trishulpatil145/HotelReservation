const roomPrices = {

    "Deluxe AC Room": 2500,

    "Luxury AC Suite": 4500,

    "Standard Non-AC Room": 1500

};

function selectRoom(room, price) {

    document.getElementById("roomType").value = room;

    document.getElementById("availability").innerHTML =
        "Available";

    document.getElementById("availability").style.color =
        "green";

    updateSummary();

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });

}

function updateSummary() {

    const guest =
        document.getElementById("guestName").value;

    const room =
        document.getElementById("roomType").value;

    const roomNumber =
        document.getElementById("roomNumber").value;

    const checkin =
        document.getElementById("checkin").value;

    const checkout =
        document.getElementById("checkout").value;

    const guests =
        Number(document.getElementById("guests").value) || 1;


    document.getElementById("summaryGuest").innerText =
        guest || "-";

    document.getElementById("summaryRoom").innerText =
        room || "-";

    document.getElementById("summaryRoomNo").innerText =
        roomNumber || "-";

    let nights = 0;

    if (checkin && checkout) {

        const start =
            new Date(checkin);

        const end =
            new Date(checkout);

        const difference =
            end - start;

        nights =
            Math.ceil(
                difference /
                (1000 * 60 * 60 * 24)
            );

        if (nights < 0) {

            nights = 0;

        }

    }


    document.getElementById("summaryNights").innerText =
        nights;


    // Room charges

    const price =
        roomPrices[room] || 0;

    const roomCharge =
        price * nights;


    document.getElementById("roomCharges").innerText =
        "₹" + roomCharge;

    const breakfast =
        document.getElementById("breakfast").checked;


    let breakfastCharge = 0;


    if (breakfast) {

        breakfastCharge =
            300 *
            guests *
            nights;

    }

    document.getElementById("breakfastCharges").innerText =
        "₹" + breakfastCharge;

    const total =
        roomCharge +
        breakfastCharge;


    document.getElementById("totalAmount").innerText =
        "₹" + total;

}

document
    .getElementById("roomNumber")
    .addEventListener("change", function () {

        if (this.value) {

            document.getElementById(
                "availability"
            ).innerHTML =
                "✓ Available";

            document.getElementById(
                "availability"
            ).style.color =
                "green";

        }

        updateSummary();

    });

document
    .getElementById("reservationForm")
    .addEventListener("input", updateSummary);

document
    .getElementById("reservationForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();


        const guest =
            document.getElementById("guestName").value;

        const room =
            document.getElementById("roomType").value;

        const roomNumber =
            document.getElementById("roomNumber").value;

        const total =
            document.getElementById("totalAmount").innerText;


        if (!room || !roomNumber) {

            alert(
                "Please select a room and room number."
            );

            return;

        }


        document.getElementById(
            "confirmationMessage"
        ).innerHTML =

            "Thank you, <strong>" +
            guest +
            "</strong>!<br><br>" +

            "Your <strong>" +
            room +
            "</strong><br>" +

            "Room Number: <strong>" +
            roomNumber +
            "</strong><br><br>" +

            "Total Amount: <strong>" +
            total +
            "</strong><br><br>" +

            "Your reservation has been successfully recorded.";


        document.getElementById(
            "successPopup"
        ).style.display =
            "flex";

        const booking = {

            guest:
                guest,

            room:
                room,

            roomNumber:
                roomNumber,

            contact:
                document.getElementById("contact").value,

            email:
                document.getElementById("email").value,

            checkin:
                document.getElementById("checkin").value,

            checkout:
                document.getElementById("checkout").value,

            total:
                total

        };


        localStorage.setItem(
            "hotelBooking",
            JSON.stringify(booking)
        );

    });

function closePopup() {

    document.getElementById(
        "successPopup"
    ).style.display =
        "none";

}

updateSummary();
function logout() {
    sessionStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}