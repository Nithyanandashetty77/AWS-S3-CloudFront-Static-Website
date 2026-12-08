function contactSeller(petName) {
    alert("You selected: " + petName +
          "\nPlease contact the pet owner for details.");
}

const form = document.getElementById("petForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("petName").value;
    const type = document.getElementById("petType").value;
    const price = document.getElementById("petPrice").value;

    const container = document.querySelector(".pet-container");

    const card = document.createElement("div");
    card.className = "pet-card";

    card.innerHTML = `
        <div style="font-size:65px;">🐾</div>
        <h3>${name}</h3>
        <p>${type}</p>
        <p class="price">₹${price}</p>
        <p>New Listing</p>
    `;

    container.appendChild(card);

    document.getElementById("message").textContent =
        "Pet added successfully!";

    form.reset();
});
