import { Popup } from "./Popup.js";
import type { Callback } from "../types/types.js";

export class PopupWithConfirmation extends Popup {
  private handleConfirm: Callback;
  private buttonElement!: HTMLButtonElement;

  constructor(selector: string, handleConfirm: Callback) {
    super(selector);
    this.buttonElement = this.selector.querySelector(
      ".popup__button",
    ) as HTMLButtonElement;
    this.handleConfirm = handleConfirm;
  }

  setEventListeners(): void {
    super.setEventListeners();
    this.buttonElement.addEventListener("click", this.handleConfirm);
  }

  open() {
    super.open();
  }
}
