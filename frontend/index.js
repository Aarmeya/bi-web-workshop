const userImage = document.getElementById("user-image");
const userName = document.getElementById("user-name");
const userGender = document.getElementById("gender");
const userStatus = document.getElementById("user-status");
const toggleBtn = document.getElementById("toggle-user");
const randomBtn = document.getElementById("random-user");
const voiceToggleBtn = document.getElementById("voice-toggle");
const card = document.querySelector(".card");

let isJohn = true;
let voiceEnabled = true;

// Offline backup pool if external APIs are unreachable
const backupUsers = [
  { name: "Liam Vance", gender: "Male", image: "john.png" },
  { name: "Elena Rostova", gender: "Female", image: "jane.png" },
  { name: "Marcus Sterling", gender: "Male", image: "john.png" },
  { name: "Sora Takahashi", gender: "Female", image: "jane.png" }
];

// --- 1. INTERACTIVE LIQUID GLASS SPECULAR LIGHT TRACKING ---
document.querySelectorAll(".liquid-glass").forEach((panel) => {
  panel.addEventListener("mousemove", (e) => {
    const rect = panel.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    panel.style.setProperty("--mouse-x", `${x}px`);
    panel.style.setProperty("--mouse-y", `${y}px`);
  });
});

// --- 2. SMOOTH 3D PARALLAX TILT ON THE USER CARD ---
if (card) {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-y * 12).toFixed(2);
    const rotateY = (x * 12).toFixed(2);
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0px)";
  });
}

// --- 3. VOICE ANNOUNCEMENT WITH PULSE ANIMATION ---
function speakName(name) {
  if (!voiceEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(name);
  utterance.rate = 1.0;
  utterance.pitch = 1.0;

  if (voiceToggleBtn) {
    utterance.onstart = () => voiceToggleBtn.classList.add("speaking");
    utterance.onend = () => voiceToggleBtn.classList.remove("speaking");
    utterance.onerror = () => voiceToggleBtn.classList.remove("speaking");
  }

  window.speechSynthesis.speak(utterance);
}

// --- 4. FLUID CONTENT MORPH WHEN SWITCHING USERS ---
function animateUserUpdate({ name, gender, image, statusText }) {
  userImage.classList.add("user-swap-out");
  userName.classList.add("user-swap-out");
  userGender.classList.add("user-swap-out");

  setTimeout(() => {
    userImage.src = image;
    userImage.alt = name;
    userName.textContent = name;
    userGender.textContent = gender;
    userStatus.textContent = statusText;

    userImage.classList.remove("user-swap-out");
    userName.classList.remove("user-swap-out");
    userGender.classList.remove("user-swap-out");

    speakName(name);
  }, 180);
}

// Toggle User button
toggleBtn.addEventListener("click", () => {
  isJohn = !isJohn;
  if (isJohn) {
    animateUserUpdate({
      name: "John Doe",
      gender: "Male",
      image: "john.png",
      statusText: "Switched to John Doe"
    });
  } else {
    animateUserUpdate({
      name: "Jane Doe",
      gender: "Female",
      image: "jane.png",
      statusText: "Switched to Jane Doe"
    });
  }
});

// Random User button
randomBtn.addEventListener("click", async () => {
  userStatus.textContent = "Observing new identity...";
  try {
    const response = await fetch("https://randomuser.me");
    if (!response.ok) throw new Error("Primary API failed");
    const data = await response.json();
    const person = data.results[0];

    const fullName = `${person.name.first} ${person.name.last}`;
    const gender = person.gender.charAt(0).toUpperCase() + person.gender.slice(1);
    animateUserUpdate({
      name: fullName,
      gender,
      image: person.picture.large,
      statusText: `Loaded ${fullName}`
    });
  } catch (err1) {
    try {
      const randomId = Math.floor(Math.random() * 100) + 1;
      const res2 = await fetch(`https://dummyjson.com/users/${randomId}`);
      if (!res2.ok) throw new Error("Secondary API failed");
      const user = await res2.json();

      const fullName = `${user.firstName} ${user.lastName}`;
      const gender = user.gender.charAt(0).toUpperCase() + user.gender.slice(1);
      animateUserUpdate({
        name: fullName,
        gender,
        image: user.image,
        statusText: `Loaded ${fullName}`
      });
    } catch (err2) {
      const fallback = backupUsers[Math.floor(Math.random() * backupUsers.length)];
      animateUserUpdate({
        name: fallback.name,
        gender: fallback.gender,
        image: fallback.image,
        statusText: `Offline mode: ${fallback.name}`
      });
    }
  }
});

// Voice toggle
if (voiceToggleBtn) {
  voiceToggleBtn.addEventListener("click", () => {
    voiceEnabled = !voiceEnabled;
    voiceToggleBtn.textContent = voiceEnabled ? "🔊" : "🔇";
    voiceToggleBtn.classList.remove("speaking");
    userStatus.textContent = voiceEnabled ? "Voice on" : "Voice muted";
  });
}


