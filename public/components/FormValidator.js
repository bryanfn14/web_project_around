export class FormValidator {
    constructor(config, formElement) {
        this.showInputError = (inputElement, errorMessage) => {
            const errorElement = this.formElement.querySelector(`#${inputElement.id}-error`);
            inputElement.classList.add(this.config.inputErrorClass);
            errorElement.textContent = errorMessage;
            errorElement.classList.add(this.config.errorClass);
        };
        this.hideInputError = (inputElement) => {
            const errorElement = this.formElement.querySelector(`#${inputElement.id}-error`);
            inputElement.classList.remove(this.config.inputErrorClass);
            errorElement.textContent = "";
            errorElement.classList.remove(this.config.errorClass);
        };
        this.checkInputValidity = (inputElement) => {
            if (!inputElement.validity.valid) {
                this.showInputError(inputElement, inputElement.validationMessage);
            }
            else {
                this.hideInputError(inputElement);
            }
        };
        this.hasInvalidInput = (inputList) => {
            return inputList.some((input) => !input.validity.valid);
        };
        this.toggleButtonState = (inputList, buttonElement) => {
            if (this.hasInvalidInput(inputList)) {
                buttonElement.disabled = true;
                buttonElement.classList.add(this.config.inactiveButtonClass);
            }
            else {
                buttonElement.disabled = false;
                buttonElement.classList.remove(this.config.inactiveButtonClass);
            }
        };
        this.setEventListeners = () => {
            const inputList = this.formElement.querySelectorAll(this.config.inputSelector);
            const submitButton = this.formElement.querySelector(this.config.submitButtonSelector);
            this.toggleButtonState(Array.from(inputList), submitButton);
            inputList.forEach((input) => {
                input.addEventListener("input", () => {
                    this.checkInputValidity(input);
                    this.toggleButtonState(Array.from(inputList), submitButton);
                });
            });
        };
        this.resetValidation = () => {
            const inputList = this.formElement.querySelectorAll(this.config.inputSelector);
            const submitButton = this.formElement.querySelector(this.config.submitButtonSelector);
            inputList.forEach((input) => {
                this.hideInputError(input);
            });
            this.toggleButtonState(Array.from(inputList), submitButton);
        };
        this.enableValidation = () => {
            this.formElement.setAttribute("novalidate", "");
            this.setEventListeners();
        };
        this.config = config;
        this.formElement = formElement;
    }
}
