import { Popup } from "./Popup.js";
export class PopupWithImage extends Popup {
    constructor(selector) {
        super(selector);
        this.openPopup = (popupData) => {
            this.image.src = popupData.link;
            this.image.alt = popupData.name;
            this.caption.textContent = popupData.name;
            this.open();
        };
        this.image = this.selector.querySelector(".popup__image");
        this.caption = this.selector.querySelector(".popup__caption");
    }
}
