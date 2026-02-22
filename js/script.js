
const text = ["Web Developer", "Java Programmer", "Tech Enthusiast"];
let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
    const typingElement = document.querySelector(".typing");
    if (!typingElement) return;

    if (!isDeleting && charIndex <= text[index].length) {
        currentText = text[index].substring(0, charIndex++);
    } else if (isDeleting && charIndex >= 0) {
        currentText = text[index].substring(0, charIndex--);
    }

    typingElement.textContent = currentText;

    if (charIndex === text[index].length) {
        isDeleting = true;
        setTimeout(typeEffect, 1000);
        return;
    }

    if (charIndex === 0 && isDeleting) {
        isDeleting = false;
        index = (index + 1) % text.length;
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

document.addEventListener("DOMContentLoaded", typeEffect);
