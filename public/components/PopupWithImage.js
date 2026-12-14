import { Popup } from "./Popup.js";
export class PopupWithImage extends Popup {
    constructor(selector) {
        super(selector);
        this.image = this.selector.querySelector(".popup__image");
        this.caption = this.selector.querySelector(".popup__caption");
    }
    open(cardData) {
        if (cardData) {
            this.image.src = cardData.link;
            this.image.alt = cardData.name;
            this.caption.textContent = cardData.name;
        }
        super.open();
    }
}
