import { Popup } from "./Popup.js";
import type { CardData } from "../types/types.js";

export class PopupWithImage extends Popup {
    private image: HTMLImageElement;
    private caption: HTMLElement;

    constructor(selector: string) {
        super(selector);
        this.image = this.selector.querySelector(".popup__image") as HTMLImageElement;
        this.caption = this.selector.querySelector(".popup__caption") as HTMLElement;
    }

    public open (cardData?: CardData) {
        if (cardData) {
          this.image.src = cardData.link};
        if (cardData) {
          this.image.alt = cardData.name};
        if (cardData) {
          this.caption.textContent = cardData.name};

          super.open();
    }
}