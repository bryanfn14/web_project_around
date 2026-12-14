import {
  defaultFormConfig,
  userName,
  userDescription,
  editProfileForm,
  editProfileButton,
  newCardForm,
  newCardButton,
} from "./utils/constants.js";
import type { CardData } from "./types/types.js";
import { Card } from "./components/Card.js";
import { FormValidator } from "./components/FormValidator.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { Section } from "./components/Section.js";
import { UserInfo } from "./components/UserInfo.js";
import { PopupWithConfirmation } from "./components/PopupWithConfirmation.js";
import { api } from "./components/Api.js";

let cardToDelete: { _id: string; element: HTMLElement } | null = null;
let defaultCardsSection: Section<CardData>;

const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

api.getInitialCards().then((cards) => {
  console.log(cards);
  defaultCardsSection = new Section(
    {
      items: cards,
      renderer: (item) => {
        const card = new Card(
          item,
          "#card-template",
          () => {
            imagePopup.open(item);
          },
          (_id, element) => {
            cardToDelete = { _id, element };
            deleteCardPopup.open();
          },
        );
        return card.generateCard();
      },
    },
    ".cards__list",
  );
  defaultCardsSection.renderItems();
});

const userInfo = new UserInfo(".profile__title", ".profile__description");
const editProfileValidator = new FormValidator(
  defaultFormConfig,
  editProfileForm,
);
const editProfile = new PopupWithForm(
  "#edit-popup",
  editProfileValidator,
  (input) => {
    userInfo.setUserInfo(input.name as string, input.description as string);
    editProfile.close();
  },
);
editProfile.setEventListeners();
editProfileValidator.enableValidation();

editProfileButton.addEventListener("click", () => {
  const userData = userInfo.getUserInfo();
  userName.value = userData.name;
  userDescription.value = userData.description;
  editProfile.open();
});

const newCardFormValidator = new FormValidator(defaultFormConfig, newCardForm);
const newCardPopup = new PopupWithForm(
  "#new-card-popup",
  newCardFormValidator,
  (input) => {
    api
      .createNewCard(input["place-name"] as string, input.link as string)
      .then((res) => {
        const card = new Card(
          res,
          "#card-template",
          () => {
            imagePopup.open(res);
          },
          (_id, element) => {
            cardToDelete = { _id, element };
            deleteCardPopup.open();
          },
        );
        const renderedCard = card.generateCard();
        defaultCardsSection.addItem(renderedCard);
        newCardPopup.close();
      })
      .catch((err: unknown) => {
        console.log(err);
      });
  },
);

newCardPopup.setEventListeners();

newCardFormValidator.enableValidation();

newCardButton.addEventListener("click", () => {
  newCardPopup.open();
});

const deleteCardPopup = new PopupWithConfirmation(
  "#delete-card-popup",
  function handleConfirm() {
    if (cardToDelete) {
      api.deleteCard(cardToDelete._id).then(() => {
        cardToDelete?.element.remove();
        deleteCardPopup.close();
      });
    }
  },
);

deleteCardPopup.setEventListeners();
