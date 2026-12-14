import { Popup } from "./Popup.js";
export class PopupWithConfirmation extends Popup {
    constructor(selector, handleConfirm) {
        super(selector);
        this.buttonElement = this.selector.querySelector(".popup__button");
        this.handleConfirm = handleConfirm;
    }
    setEventListeners() {
        super.setEventListeners();
        this.buttonElement.addEventListener("click", this.handleConfirm);
    }
    open() {
        super.open();
    }
}
