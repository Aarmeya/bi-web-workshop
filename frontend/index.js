const userImage = document.getElementById("user-image");
const userName = document.getElementById("user-name");
const userGender = document.getElementById("gender");
const userStatus = document.getElementById("user-status");
const toggleBtn = document.getElementById("toggle-user");
const randomBtn = document.getElementById("random-user");
const voiceToggleBtn = document.getElementById("voice-toggle");

let isJohn = true;
let voiceEnabled = true;

// Voice announcement function
function speakName(name) {
  if (!voiceEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(name);
  utterance.rate = 1.0;
  utterance.pitch = 1.0;
  window.speechSynthesis.speak(utterance);
}

// 1. Toggle User (switches between John Doe and Jane Doe)
toggleBtn.addEventListener("click", () => {
  isJohn = !isJohn;
  if (isJohn) {
    userImage.src = "john.png";
    userImage.alt = "John Doe";
    userName.textContent = "John Doe";
    userGender.textContent = "Male";
  } else {
    userImage.src = "jane.png";
    userImage.alt = "Jane Doe";
    userName.textContent = "Jane Doe";
    userGender.textContent = "Female";
  }
  userStatus.textContent = `Switched to ${userName.textContent}`;
  speakName(userName.textContent);
});

// 2. Random User (fetches live from randomuser.me API)
randomBtn.addEventListener("click", async () => {
  userStatus.textContent = "Fetching random user...";
  try {
    const response = await fetch("https://randomuser.me");
    const data = await response.json();
    const person = data.results[0];

    const fullName = `${person.name.first} ${person.name.last}`;
    const gender = person.gender.charAt(0).toUpperCase() + person.gender.slice(1);
    const picture = person.picture.large;

    userImage.src = picture;
    userImage.alt = fullName;
    userName.textContent = fullName;
    userGender.textContent = gender;
    userStatus.textContent = `Loaded ${fullName}`;

    // Speak the fetched random user's name
    speakName(fullName);
  } catch (error) {
    userStatus.textContent = "Failed to load random user. Check your connection.";
    console.error(error);
  }
});

// 3. Voice Mute/Unmute Toggle
if (voiceToggleBtn) {
  voiceToggleBtn.addEventListener("click", () => {
    voiceEnabled = !voiceEnabled;
    voiceToggleBtn.textContent = voiceEnabled ? "🔊" : "🔇";
    userStatus.textContent = voiceEnabled ? "Voice on" : "Voice muted";
  });
}
