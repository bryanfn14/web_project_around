import { FormValidator } from "./FormValidator.js";
import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    constructor(selector, formValidator, handleFormSubmit) {
        super(selector);
        this.getInputValues = () => {
            const inputs = this.selector.querySelectorAll(".popup__input");
            const inputValues = {};
            inputs.forEach((input) => {
                inputValues[input.name] = input.value;
            });
            return inputValues;
        };
        this.setEventListeners = () => {
            super.setEventListeners();
            this.element.addEventListener("submit", (event) => {
                event.preventDefault();
                const inputValues = this.getInputValues();
                this.handleFormSubmit(inputValues);
            });
        };
        this.close = () => {
            this.selector.classList.remove("popup_is-opened");
            document.removeEventListener("keydown", this.handleEscClose);
            this.element.reset();
            this.formValidator.resetValidation();
        };
        this.handleFormSubmit = handleFormSubmit;
        this.element = this.selector.querySelector(".popup__form");
        this.formValidator = formValidator;
    }
}
