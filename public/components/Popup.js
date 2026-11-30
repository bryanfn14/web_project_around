export class Popup {
    constructor(selector) {
        this.open = () => {
            this.selector.classList.add("popup_is-opened");
            document.addEventListener("keydown", this.handleEscClose);
        };
        this.close = () => {
            this.selector.classList.remove("popup_is-opened");
            document.removeEventListener("keydown", this.handleEscClose);
        };
        this.handleEscClose = (event) => {
            if (event.key === "Escape") {
                this.close();
            }
        };
        this.selector = document.querySelector(selector);
    }
    setEventListeners() {
        const closeButton = this.selector.querySelector(".popup__close");
        closeButton.addEventListener("click", this.close);
        this.selector.addEventListener("click", (event) => {
            if (event.target === event.currentTarget) {
                this.close();
            }
        });
    }
}
