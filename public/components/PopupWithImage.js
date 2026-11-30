import { Popup } from "./Popup.js";
export class PopupWithImage extends Popup {
    constructor(selector) {
        super(selector);
        this.image = this.selector.querySelector(".popup__image");
        this.caption = this.selector.querySelector(".popup__caption");
    }
    open(popupData) {
        if (popupData) {
            this.image.src = popupData.link;
        }
        ;
        if (popupData) {
            this.image.alt = popupData.name;
        }
        ;
        if (popupData) {
            this.caption.textContent = popupData.name;
        }
        ;
        super.open();
    }
}
