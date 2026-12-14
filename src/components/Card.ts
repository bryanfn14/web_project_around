import type { CardData, Callback, DeleteCallback } from "../types/types.js";

export class Card {
  private name: string;
  private link: string;
  private _id: string;
  private selector: string;
  private element!: HTMLElement;
  private imageElement!: HTMLImageElement;
  private likeButton!: HTMLButtonElement;
  private deleteButton!: HTMLButtonElement;
  private handleCardClick: Callback;
  private handleDeleteCard: DeleteCallback;

  constructor(
    { name, link, _id }: CardData,
    selector: string,
    handleCardClick: Callback,
    handleDeleteCard: DeleteCallback,
  ) {
    this.name = name;
    this.link = link;
    this._id = _id;
    this.selector = selector;
    this.handleCardClick = handleCardClick;
    this.handleDeleteCard = handleDeleteCard;
  }

  private getTemplate(): HTMLElement {
    const cardTemplate = document.querySelector(
      this.selector,
    ) as HTMLTemplateElement;
    const cardElement = cardTemplate.content.cloneNode(true) as HTMLElement;
    const cardRoot = cardElement.querySelector(".card") as HTMLElement;
    const cardTitle = cardElement.querySelector(".card__title") as HTMLElement;
    this.imageElement = cardElement.querySelector(
      ".card__image",
    ) as HTMLImageElement;
    this.likeButton = cardElement.querySelector(
      ".card__like-button",
    ) as HTMLButtonElement;
    this.deleteButton = cardElement.querySelector(
      ".card__delete-button",
    ) as HTMLButtonElement;

    this.imageElement.src = this.link;
    this.imageElement.alt = this.name;
    cardTitle.textContent = this.name;

    return cardRoot;
  }

  private setEventListeners(): void {
    this.imageElement.addEventListener("click", this.handleCardClick);
    this.likeButton.addEventListener("click", () =>
      this.likeButton.classList.toggle("card__like-button_is-active"),
    );
    this.deleteButton.addEventListener("click", () =>
      this.handleDeleteCard(this._id, this.element),
    );
  }

  public generateCard = (): HTMLElement => {
    this.element = this.getTemplate();
    this.setEventListeners();

    return this.element;
  };
}
