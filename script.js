document.getElementById("tieRakhi").addEventListener("click", function () {
    const messageBox = document.getElementById("messageBox");
    messageBox.classList.remove("hidden");

    // Add floating hearts effect
    for (let i = 0; i < 10; i++) {
        createHeart();
    }
});

function createHeart() {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    
    heart.style.position = "absolute";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = "100vh";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    document.body.appendChild(heart);

    let pos = window.innerHeight;
    const speed = Math.random() * 2 + 1;

    function floatUp() {
        if (pos < -50) {
            heart.remove();
        } else {
            pos -= speed;
            heart.style.top = pos + "px";
            requestAnimationFrame(floatUp);
        }
    }
    floatUp();
}
