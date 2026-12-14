export class Popup {
    constructor(selector) {
        this.handleEscClose = (event) => {
            if (event.key === "Escape") {
                this.close();
            }
        };
        this.selector = document.querySelector(selector);
    }
    open() {
        this.selector.classList.add("popup_is-opened");
        document.addEventListener("keydown", this.handleEscClose);
    }
    close() {
        this.selector.classList.remove("popup_is-opened");
        document.removeEventListener("keydown", this.handleEscClose);
    }
    setEventListeners() {
        const closeButton = this.selector.querySelector(".popup__close");
        closeButton.addEventListener("click", () => {
            this.close();
        });
        this.selector.addEventListener("click", (event) => {
            if (event.target === event.currentTarget) {
                this.close();
            }
        });
    }
}
