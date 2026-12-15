import type { FormConfig } from "../types/types.js";

export const defaultFormConfig: FormConfig = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  inputErrorClass: "popup__input_type_error",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  errorClass: "popup__error_visible",
};

export const initialCards = [
  {
    name: "Valle de Yosemite",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
  },
  {
    name: "Lago Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
  },
  {
    name: "Montañas Calvas",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
  },
  {
    name: "Latemar",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
  },
  {
    name: "Parque Nacional de la Vanoise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
  },
  {
    name: "Lago di Braies",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
  },
];

export const userName = document.querySelector(
  "#profile-name",
) as HTMLInputElement;
export const userDescription = document.querySelector(
  "#profile-description",
) as HTMLInputElement;
export const editProfileForm = document.querySelector(
  "#edit-profile-form",
) as HTMLFormElement;
export const editProfileButton = document.querySelector(
  ".profile__edit-button",
) as HTMLButtonElement;
export const newCardForm = document.querySelector(
  "#new-card-form",
) as HTMLFormElement;
export const newCardButton = document.querySelector(
  ".profile__add-button",
) as HTMLElement;
export const editAvatarProfileForm = document.querySelector(
  "#edit-avatar-profile-form",
) as HTMLFormElement;
export const avatarLinkInput = document.querySelector(
  "#avatar-link",
) as HTMLInputElement;
export const avatarEditButton = document.querySelector(
  ".profile__avatar-edit-button",
) as HTMLButtonElement;
