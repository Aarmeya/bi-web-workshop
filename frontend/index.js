const users = [
    { name: "John Doe", gender: "Male", image: "john.png" },
    { name: "Cherish", gender: "Female", image: "jane.png" }
];

let currentUserIndex = 0;

const image = document.getElementById("user-image");
const name = document.getElementById("user-name");
const gender = document.getElementById("gender");
const status = document.getElementById("user-status");

function showUser(user) {
    image.src = user.image;
    image.alt = user.name;
    name.textContent = user.name;
    gender.textContent = user.gender;
}

document.getElementById("toggle-user").addEventListener("click", function () {
    currentUserIndex = (currentUserIndex + 1) % users.length;
    showUser(users[currentUserIndex]);
    status.textContent = "";
});

document.getElementById("random-user").addEventListener("click", async function () {
    status.textContent = "";

    try {
        const response = await fetch("https://randomuser.me/api/");
        if (!response.ok) {
            throw new Error("Random user request failed: " + response.status);
        }

        const data = await response.json();
        const user = data.results && data.results[0];
        if (!user) {
            throw new Error("The random user response was empty.");
        }

        showUser({
            name: user.name.first + " " + user.name.last,
            gender: user.gender.charAt(0).toUpperCase() + user.gender.slice(1),
            image: user.picture.large
        });
    } catch (error) {
        console.error("Unable to load a random user.", error);
        status.textContent = "Unable to load a random user. Please try again.";
    }
});
