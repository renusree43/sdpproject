function loadEvent() {
    event.preventDefault(); 

    const firstName = document.getElementById("first-name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    const form = document.getElementById("myForm");

    alert("Thank you, " + firstName + "! We received your message: " + message);

    console.log("Name:", firstName);
    console.log("Email:", email);
    console.log("Message:", message);

    form.reset();
}