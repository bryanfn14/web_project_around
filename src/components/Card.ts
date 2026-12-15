import type {
  CardData,
  Callback,
  DeleteCallback,
  LikeCardCallback,
} from "../types/types.js";

export class Card {
  private name: string;
  private link: string;
  private _id: string;
  private isLiked: boolean;
  private selector: string;
  private element!: HTMLElement;
  private imageElement!: HTMLImageElement;
  private likeButton!: HTMLButtonElement;
  private deleteButton!: HTMLButtonElement;
  private handleCardClick: Callback;
  private handleDeleteCard: DeleteCallback;
  private handleLikeCard: LikeCardCallback;

  constructor(
    { name, link, _id, isLiked }: CardData,
    selector: string,
    handleCardClick: Callback,
    handleDeleteCard: DeleteCallback,
    handleLikeCard: LikeCardCallback,
  ) {
    this.name = name;
    this.link = link;
    this._id = _id;
    this.isLiked = isLiked;
    this.selector = selector;
    this.handleCardClick = handleCardClick;
    this.handleDeleteCard = handleDeleteCard;
    this.handleLikeCard = handleLikeCard;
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
    if (this.isLiked) {
      this.likeButton.classList.add("card__like-button_is-active");
    }

    return cardRoot;
  }

  private setEventListeners(): void {
    this.imageElement.addEventListener("click", this.handleCardClick);
    this.likeButton.addEventListener("click", () => {
      const isLiked = this.likeButton.classList.contains(
        "card__like-button_is-active",
      );
      this.handleLikeCard(this._id, isLiked);
    });
    this.deleteButton.addEventListener("click", () =>
      this.handleDeleteCard(this._id, this.element),
    );
  }

  public generateCard = (): HTMLElement => {
    this.element = this.getTemplate();
    this.setEventListeners();

    return this.element;
  };

  public handleLikeButton(): void {
    this.likeButton.classList.toggle("card__like-button_is-active");
  }
}
