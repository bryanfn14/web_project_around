import { Popup } from "./Popup.js";

interface ImagePopupData {
    name: string;
    link: string;
}

export class PopupWithImage extends Popup {
    private image: HTMLImageElement;
    private caption: HTMLElement;

    constructor(selector: string) {
        super(selector);
        this.image = this.selector.querySelector(".popup__image") as HTMLImageElement;
        this.caption = this.selector.querySelector(".popup__caption") as HTMLElement;
    }

    public openPopup = (popupData: ImagePopupData) => {
        this.image.src = popupData.link;
        this.image.alt = popupData.name;
        this.caption.textContent = popupData.name;
        this.open();
    }
}