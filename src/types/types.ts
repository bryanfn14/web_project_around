export interface FormConfig {
  formSelector: string;
  inputSelector: string;
  inputErrorClass: string;
  submitButtonSelector: string;
  inactiveButtonClass: string;
  errorClass: string;
}

export interface CardData {
    name: string;
    link: string;
}

export interface ImagePopupData {
    name: string;
    link: string;
}

export interface FormValues {
    [key: string]: string;
}

export type RendererFunction<T> = (item: T) => HTMLElement;

export type FormCallback = (input: FormValues) => void;
