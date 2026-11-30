export class Popup {
    protected selector: HTMLElement;

    constructor(selector: string) {
        this.selector = document.querySelector(selector) as HTMLElement;
    }

    public open = (): void => {
        this.selector.classList.add("popup_is-opened");
        document.addEventListener("keydown", this.handleEscClose);
    }

    public close = (): void => {
        this.selector.classList.remove("popup_is-opened")
        document.removeEventListener("keydown", this.handleEscClose);
    }

    public setEventListeners (): void {
        const closeButton = this.selector.querySelector(".popup__close") as HTMLButtonElement;
        closeButton.addEventListener("click", this.close)
        this.selector.addEventListener("click", (event) => {
            if (event.target === event.currentTarget) {
                this.close();
            }
        })
    }

    public handleEscClose = (event: KeyboardEvent): void => {
            if (event.key === "Escape") {
                this.close()
            }
    }
}