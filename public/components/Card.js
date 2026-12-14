export class Card {
    constructor({ name, link, _id }, selector, handleCardClick, handleDeleteCard) {
        this.generateCard = () => {
            this.element = this.getTemplate();
            this.setEventListeners();
            return this.element;
        };
        this.name = name;
        this.link = link;
        this._id = _id;
        this.selector = selector;
        this.handleCardClick = handleCardClick;
        this.handleDeleteCard = handleDeleteCard;
    }
    getTemplate() {
        const cardTemplate = document.querySelector(this.selector);
        const cardElement = cardTemplate.content.cloneNode(true);
        const cardRoot = cardElement.querySelector(".card");
        const cardTitle = cardElement.querySelector(".card__title");
        this.imageElement = cardElement.querySelector(".card__image");
        this.likeButton = cardElement.querySelector(".card__like-button");
        this.deleteButton = cardElement.querySelector(".card__delete-button");
        this.imageElement.src = this.link;
        this.imageElement.alt = this.name;
        cardTitle.textContent = this.name;
        return cardRoot;
    }
    setEventListeners() {
        this.imageElement.addEventListener("click", this.handleCardClick);
        this.likeButton.addEventListener("click", () => this.likeButton.classList.toggle("card__like-button_is-active"));
        this.deleteButton.addEventListener("click", () => this.handleDeleteCard(this._id, this.element));
    }
}
