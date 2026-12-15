import { defaultFormConfig, userName, userDescription, editProfileForm, editProfileButton, newCardForm, newCardButton, editAvatarProfileForm, avatarEditButton, } from "../utils/constants.js";
import { api } from "./Api.js";
import { Card } from "./Card.js";
import { FormValidator } from "./FormValidator.js";
import { PopupWithConfirmation } from "./PopupWithConfirmation.js";
import { PopupWithForm } from "./PopupWithForm.js";
import { PopupWithImage } from "./PopupWithImage.js";
import { Section } from "./Section.js";
import { UserInfo } from "./UserInfo.js";
export class App {
    constructor() {
        this.cardToDelete = null;
        this.imagePopup = new PopupWithImage("#image-popup");
        this.userInfo = new UserInfo(".profile__title", ".profile__description", ".profile__image");
    }
    init() {
        this.imagePopup.setEventListeners();
        this.setupProfile();
        this.setupAvatar();
        this.setupNewCard();
        this.setupDeleteConfirmation();
        void this.initializeData();
    }
    async initializeData() {
        try {
            const [userData, initialCards] = await Promise.all([
                api.getUserInfo(),
                api.getInitialCards(),
            ]);
            this.defaultCardsSection = new Section({
                items: initialCards,
                renderer: (item) => this.createCard(item),
            }, ".cards__list");
            this.defaultCardsSection.renderItems();
            this.userInfo.setUserInfo(userData.name, userData.about);
        }
        catch (err) {
            console.log(err);
        }
    }
    createCard(cardData) {
        const card = new Card(cardData, "#card-template", () => {
            this.imagePopup.open(cardData);
        }, (_id, element) => {
            this.handleCardDelete(_id, element);
        }, (_id, isLiked) => {
            this.handleCardLike(card, _id, isLiked);
        });
        return card.generateCard();
    }
    handleCardLike(card, _id, isLiked) {
        api
            .toggleLike(_id, isLiked)
            .then(() => {
            card.handleLikeButton();
        })
            .catch((err) => {
            console.log(err);
        });
    }
    handleCardDelete(_id, element) {
        this.cardToDelete = { _id, element };
        this.deleteCardConfirmationPopup.open();
    }
    handleConfirmDelete() {
        if (this.cardToDelete) {
            this.deleteCardConfirmationPopup.renderLoading(true);
            api
                .deleteCard(this.cardToDelete._id)
                .then(() => {
                this.deleteCardConfirmationPopup.renderLoading(false);
                this.cardToDelete?.element.remove();
                this.deleteCardConfirmationPopup.close();
            })
                .catch((err) => {
                console.log(err);
                this.deleteCardConfirmationPopup.renderLoading(false);
            });
        }
    }
    setupProfile() {
        const editProfileValidator = new FormValidator(defaultFormConfig, editProfileForm);
        this.editProfile = new PopupWithForm("#edit-popup", editProfileValidator, (userData) => {
            this.editProfile.renderLoading(true);
            api
                .editProfileInfo(userData.name, userData.description)
                .then(() => {
                this.userInfo.setUserInfo(userData.name, userData.description);
                this.editProfile.close();
                this.editProfile.renderLoading(false);
            })
                .catch((err) => {
                this.editProfile.renderLoading(false);
                console.log(err);
            });
        });
        this.editProfile.setEventListeners();
        editProfileValidator.enableValidation();
        editProfileButton.addEventListener("click", () => {
            const userData = this.userInfo.getUserInfo();
            userName.value = userData.name;
            userDescription.value = userData.description;
            this.editProfile.open();
        });
    }
    setupAvatar() {
        const avatarProfileValidator = new FormValidator(defaultFormConfig, editAvatarProfileForm);
        this.avatarEditProfile = new PopupWithForm("#edit-avatar-popup", avatarProfileValidator, (input) => {
            this.avatarEditProfile.renderLoading(true);
            api
                .setUserAvatar(input.avatar)
                .then(() => {
                this.avatarEditProfile.renderLoading(false);
                this.userInfo.setUserAvatar(input.avatar);
                this.avatarEditProfile.close();
            })
                .catch((err) => {
                console.log(err);
                this.avatarEditProfile.renderLoading(false);
            });
        });
        this.avatarEditProfile.setEventListeners();
        avatarProfileValidator.enableValidation();
        avatarEditButton.addEventListener("click", () => {
            this.avatarEditProfile.open();
        });
    }
    setupNewCard() {
        const newCardFormValidator = new FormValidator(defaultFormConfig, newCardForm);
        this.newCardPopup = new PopupWithForm("#new-card-popup", newCardFormValidator, (input) => {
            this.newCardPopup.renderLoading(true);
            api
                .createNewCard({
                name: input["place-name"],
                link: input.link,
            })
                .then((cardData) => {
                this.newCardPopup.renderLoading(false);
                const renderedCard = this.createCard(cardData);
                this.defaultCardsSection.addItem(renderedCard);
                this.newCardPopup.close();
            })
                .catch((err) => {
                console.log(err);
                this.newCardPopup.renderLoading(false);
            });
        });
        this.newCardPopup.setEventListeners();
        newCardFormValidator.enableValidation();
        newCardButton.addEventListener("click", () => {
            this.newCardPopup.open();
        });
    }
    setupDeleteConfirmation() {
        this.deleteCardConfirmationPopup = new PopupWithConfirmation("#delete-card-popup", () => {
            this.handleConfirmDelete();
        });
        this.deleteCardConfirmationPopup.setEventListeners();
    }
}
