const passwords = [];

const passForm = document.querySelector("#passForm");
const username = document.querySelector("#username");
const password = document.querySelector("#password");
const bigName = document.querySelector(".bigName");

//Modal
const modalContainer = document.querySelector("#modalContainer");
const modalClose = document.querySelector("#modal_close");
const closeBtn = document.querySelector("#closeBtn");

const spanUser = document.querySelector("#spanUser");

//

username.addEventListener("input", (e) => {
    bigName.innerText = username.value;
});

const domSelector = (element, elementContent) => {
    const htmlTag = document.querySelector(element);
    htmlTag.innerHTML = elementContent;
};

passForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const passwordValue = password.value.trim();
    const usernameValue = username.value.trim();

    if (passwordValue === "") {
        domSelector("#welcome_msg", "Enter a password");
        return;
    }

    if (passwordValue.length < 8) {
        domSelector("#welcome_msg", "Invalid password");
        return;
    }

    domSelector("#welcome_msg", "");

    passwords.push({ Name: usernameValue, Password: passwordValue });

    domSelector(".bigName", usernameValue);
    modalContainer.style.display = "flex";
    spanUser.textContent = usernameValue;

    password.value = "";
});

password.addEventListener("input", () => {
    domSelector("#welcome_msg", "");
});

const closeModal = () => (modalContainer.style.display = "none");

closeBtn.addEventListener("click", closeModal);
modalClose.addEventListener("click", closeModal);
window.addEventListener("click", (e) => {
    if (e.target === modalContainer) closeModal();
});
