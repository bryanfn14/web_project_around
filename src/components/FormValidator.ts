import type { FormConfig } from "../utils/constants.js"

export class FormValidator {
    private config: FormConfig;
    private formElement: HTMLFormElement;

    constructor(config: FormConfig, formElement: HTMLFormElement) {
        this.config = config;
        this.formElement = formElement;
    }

    private showInputError = (inputElement: HTMLInputElement, errorMessage: string): void => {
        const errorElement = this.formElement.querySelector<HTMLElement>(`#${inputElement.id}-error`);
        inputElement.classList.add(this.config.inputErrorClass);
        errorElement!.textContent = errorMessage;
        errorElement!.classList.add(this.config.errorClass)
    }

    private hideInputError = (inputElement: HTMLInputElement): void => {
        const errorElement = this.formElement.querySelector<HTMLElement>(`#${inputElement.id}-error`);
        inputElement.classList.remove(this.config.inputErrorClass);
        errorElement!.textContent = "";
        errorElement!.classList.remove(this.config.errorClass);
    }

    private checkInputValidity = (inputElement: HTMLInputElement): void => {
        if (!inputElement.validity.valid) {
            this.showInputError(inputElement, inputElement.validationMessage);
        } else {
            this.hideInputError(inputElement)
        }
    }

    private hasInvalidInput = (inputList: HTMLInputElement[]): boolean => {
        return inputList.some((input) => !input.validity.valid)
    }

    private toggleButtonState = (inputList: HTMLInputElement[], buttonElement: HTMLButtonElement): void => {
        if (this.hasInvalidInput(inputList)) {
            buttonElement.disabled = true;
            buttonElement.classList.add(this.config.inactiveButtonClass);
        } else {
            buttonElement.disabled = false;
            buttonElement.classList.remove(this.config.inactiveButtonClass);
        }
    }

    private setEventListeners = (): void => {
        const inputList = this.formElement.querySelectorAll<HTMLInputElement>(this.config.inputSelector);
        const submitButton = this.formElement.querySelector<HTMLButtonElement>(this.config.submitButtonSelector)!;

        this.toggleButtonState(Array.from(inputList), submitButton);

        inputList.forEach((input) => {
            input.addEventListener("input", () => {
                this.checkInputValidity(input);
                this.toggleButtonState(Array.from(inputList), submitButton);
            });
        });
    }

    public resetValidation = (): void => {
        const inputList = this.formElement.querySelectorAll<HTMLInputElement>(this.config.inputSelector);
        const submitButton = this.formElement.querySelector<HTMLButtonElement>(this.config.submitButtonSelector)!;

        inputList.forEach((input) => {
            this.hideInputError(input);
        });

        this.toggleButtonState(Array.from(inputList), submitButton);
    }

    public enableValidation = (): void => {
        this.formElement.setAttribute("novalidate", "");
        this.setEventListeners();
    }
}