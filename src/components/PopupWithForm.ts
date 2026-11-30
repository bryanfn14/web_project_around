import type { FormValidator } from "./FormValidator.js";
import { Popup } from "./Popup.js";

interface FormValues {
    [key: string]: string;
}

type FormCallback = (input: FormValues) => void;

export class PopupWithForm extends Popup {
    element!: HTMLFormElement;
    handleFormSubmit: FormCallback;
    formValidator: FormValidator;

    constructor(selector: string, formValidator: FormValidator, handleFormSubmit: FormCallback) {
        super(selector);
        this.handleFormSubmit = handleFormSubmit;
        this.element = this.selector.querySelector(".popup__form") as HTMLFormElement;
        this.formValidator = formValidator;
    }

    private getInputValues = (): FormValues => {
        const inputs = this.selector.querySelectorAll(".popup__input") as NodeListOf<HTMLInputElement>;
        const inputValues: FormValues = {};

        inputs.forEach((input) => {
            inputValues[input.name] = input.value; 
        });
        return inputValues;
    }

    public setEventListeners = (): void => {
        super.setEventListeners();
        this.element.addEventListener("submit", (event: SubmitEvent) => {
            event.preventDefault();
            const inputValues = this.getInputValues();
            this.handleFormSubmit(inputValues)
        });
    }

    public close = (): void => {
        this.selector.classList.remove("popup_is-opened")
        document.removeEventListener("keydown", this.handleEscClose);
        this.element.reset();
        this.formValidator.resetValidation();
    }
}