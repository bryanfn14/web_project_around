export class Card {
    constructor({ name, link, _id, isLiked }, selector, handleCardClick, handleDeleteCard, handleLikeCard) {
        this.generateCard = () => {
            this.element = this.getTemplate();
            this.setEventListeners();
            return this.element;
        };
        this.name = name;
        this.link = link;
        this._id = _id;
        this.isLiked = isLiked;
        this.selector = selector;
        this.handleCardClick = handleCardClick;
        this.handleDeleteCard = handleDeleteCard;
        this.handleLikeCard = handleLikeCard;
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
        if (this.isLiked) {
            this.likeButton.classList.add("card__like-button_is-active");
        }
        return cardRoot;
    }
    setEventListeners() {
        this.imageElement.addEventListener("click", this.handleCardClick);
        this.likeButton.addEventListener("click", () => {
            const isLiked = this.likeButton.classList.contains("card__like-button_is-active");
            this.handleLikeCard(this._id, isLiked);
        });
        this.deleteButton.addEventListener("click", () => this.handleDeleteCard(this._id, this.element));
    }
    handleLikeButton() {
        this.likeButton.classList.toggle("card__like-button_is-active");
    }
}
