import type { FormConfig } from "../types/types.js";

export const defaultFormConfig: FormConfig = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  inputErrorClass: "popup__input_type_error",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  errorClass: "popup__error_visible",
};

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
