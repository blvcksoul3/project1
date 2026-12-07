function highlightCurrentShow() {

    let now = new Date();

    let currentTime =
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0");

    let shows = document.querySelectorAll("#schedule tr[data-start]");

    let currentShow = null;

    shows.forEach(show => {

        let start = show.dataset.start;
        let end = show.dataset.end;

        if (currentTime >= start && currentTime < end) {

            show.classList.add("on-air");
            currentShow = show;

        } else {

            show.classList.remove("on-air");

        }

    });

    document.getElementById("onAir").textContent =
        currentShow
        ? "NOW ON AIR: " + currentShow.cells[1].textContent
        : "No scheduled programme currently on air.";
}

highlightCurrentShow();
setInterval(highlightCurrentShow, 60000);


// 2. Audio play and pause

let audio = document.getElementById("radioAudio");

audio.addEventListener("play", function() {
    document.getElementById("status").textContent =
        "Radio is playing";
});

audio.addEventListener("pause", function() {
    document.getElementById("status").textContent =
        "Radio is paused";
});


// 3. Validate song request form

document.getElementById("requestForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let song = document.getElementById("song").value.trim();
    let artist = document.getElementById("artist").value.trim();
    let phone = document.getElementById("phone").value.trim();

    let message = document.getElementById("message");

    if (name === "" || song === "" ||
        artist === "" || phone === "") {

        message.textContent = "Please fill in all fields.";
        message.style.color = "red";

    } else if (!/^\+?[0-9]{10,15}$/.test(phone)) {

        message.textContent = "Enter a valid phone number.";
        message.style.color = "red";

    } else {

        message.textContent =
            "Thank you " + name +
            "! Your request for " + song +
            " by " + artist + " has been received.";

        message.style.color = "green";

        document.getElementById("requestForm").reset();
    }

});
