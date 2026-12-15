export class Popup {
  protected selector: HTMLElement;
  protected submitButton: HTMLButtonElement | null;
  protected buttonText: string;
  protected loadingText: string;

  constructor(selector: string, loadingText: string = "Guardando...") {
    this.selector = document.querySelector(selector) as HTMLElement;
    this.submitButton = this.selector.querySelector(".popup__button");
    if (this.submitButton) {
      this.buttonText = this.submitButton.textContent;
    } else {
      this.buttonText = "";
    }
    this.loadingText = loadingText;
  }

  public open(): void {
    this.selector.classList.add("popup_is-opened");
    document.addEventListener("keydown", this.handleEscClose);
  }

  public close(): void {
    this.selector.classList.remove("popup_is-opened");
    document.removeEventListener("keydown", this.handleEscClose);
  }

  public setEventListeners(): void {
    const closeButton = this.selector.querySelector(
      ".popup__close",
    ) as HTMLButtonElement;
    closeButton.addEventListener("click", () => {
      this.close();
    });
    this.selector.addEventListener("click", (event) => {
      if (event.target === event.currentTarget) {
        this.close();
      }
    });
  }

  public handleEscClose = (event: KeyboardEvent): void => {
    if (event.key === "Escape") {
      this.close();
    }
  };

  renderLoading(isLoading: boolean): void {
    if (this.submitButton) {
      if (isLoading) {
        this.submitButton.textContent = this.loadingText;
      } else {
        this.submitButton.textContent = this.buttonText;
      }
    }
  }
}
