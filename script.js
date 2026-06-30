const password = prompt("tag-ana ang password --/--/----");

if (password === "02/25/2009") {
    // Allow access
} else {
    alert("Incorrect password.");
    window.location.href = "https://google.com";
}
const modal = document.getElementById("modal");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");

openBtn.addEventListener("click", () => {
    modal.classList.add("show");
});

function closeModal() {
    modal.classList.remove("show");
}

closeBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeModal();
    }
});

const music = document.getElementById("bgMusic");

openBtn.addEventListener("click", async () => {
    modal.classList.add("show");

    try {
        await music.play();
    } catch (err) {
        console.error(err);
    }
});