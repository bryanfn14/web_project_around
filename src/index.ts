import { Card } from "./components/Card.js";
import { FormValidator } from "./components/FormValidator.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { Section } from "./components/Section.js";
import { UserInfo } from "./components/UserInfo.js";
import { initialCards } from "./utils/constants.js";
import { defaultFormConfig } from "./utils/constants.js";

const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

const defaultCardsSection = new Section(
    {
        items: initialCards,
        renderer: (item) => {
            const card = new Card(item, "#card-template", () => {
                imagePopup.openPopup(item);
            });
            return card.generateCard();
        }
    },
    ".cards__list"
)

defaultCardsSection.renderItems();

const userInfo = new UserInfo(".profile__title", ".profile__description")
const userName = document.querySelector("#profile-name") as HTMLInputElement;
const userDescription = document.querySelector("#profile-description") as HTMLInputElement;
const editProfileForm = document.querySelector("#edit-profile-form") as HTMLFormElement;
const editProfileValidator = new FormValidator(defaultFormConfig, editProfileForm);
const editProfile = new PopupWithForm("#edit-popup", editProfileValidator, (input) => {
    userInfo.setUserInfo(input.name as string, input.description as string);
    editProfile.close();
});
editProfile.setEventListeners();
editProfileValidator.enableValidation();

const editProfileButton = document.querySelector(".profile__edit-button") as HTMLButtonElement;
editProfileButton.addEventListener("click", () => {
    const userData = userInfo.getUserInfo();
    userName.value = userData.name;
    userDescription.value = userData.description;
    editProfile.open();
});


const newCardForm = document.querySelector("#new-card-form") as HTMLFormElement;
const newCardFormValidator = new FormValidator(defaultFormConfig, newCardForm);
const newCardPopup = new PopupWithForm("#new-card-popup", newCardFormValidator, (input) => {
    const card = new Card(
        { name: input["place-name"] as string, link: input.link as string },
         "#card-template", () => {
        imagePopup.openPopup({name: input["place-name"] as string, link: input.link as string})
    });
    const renderedCard = card.generateCard();
    defaultCardsSection.addItem(renderedCard);
    newCardPopup.close()
    }
);

newCardPopup.setEventListeners();

newCardFormValidator.enableValidation();

const newCardButton = document.querySelector(".profile__add-button") as HTMLElement;
newCardButton.addEventListener("click", () => {
    newCardPopup.open();
})

