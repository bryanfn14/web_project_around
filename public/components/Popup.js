export class Popup {
    constructor(selector, loadingText = "Guardando...") {
        this.handleEscClose = (event) => {
            if (event.key === "Escape") {
                this.close();
            }
        };
        this.selector = document.querySelector(selector);
        this.submitButton = this.selector.querySelector(".popup__button");
        if (this.submitButton) {
            this.buttonText = this.submitButton.textContent;
        }
        else {
            this.buttonText = "";
        }
        this.loadingText = loadingText;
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
    renderLoading(isLoading) {
        if (this.submitButton) {
            if (isLoading) {
                this.submitButton.textContent = this.loadingText;
            }
            else {
                this.submitButton.textContent = this.buttonText;
            }
        }
    }
}
