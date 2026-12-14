export class Api {
    constructor({ baseUrl, headers, }) {
        this.baseUrl = baseUrl;
        this.headers = headers;
    }
    async getUserInfo() {
        try {
            const res = await fetch(`${this.baseUrl}/users/me/`, {
                method: "GET",
                headers: this.headers,
            });
            const userData = await res.json();
            return userData;
        }
        catch (err) {
            throw err;
        }
    }
    async editProfileInfo(name, about) {
        try {
            const res = await fetch(`${this.baseUrl}/users/me/`, {
                method: "PATCH",
                headers: this.headers,
                body: JSON.stringify({
                    name: name,
                    about: about,
                }),
            });
            const editProfileData = await res.json();
            return editProfileData;
        }
        catch (err) {
            throw err;
        }
    }
    async getInitialCards() {
        try {
            const res = await fetch(`${this.baseUrl}/cards/`, {
                method: "GET",
                headers: this.headers,
            });
            const cardData = await res.json();
            return cardData;
        }
        catch (err) {
            throw err;
        }
    }
    async createNewCard(name, link) {
        try {
            const res = await fetch(`${this.baseUrl}/cards/`, {
                method: "POST",
                headers: this.headers,
                body: JSON.stringify({
                    name: name,
                    link: link,
                }),
            });
            const createNewCard = await res.json();
            return createNewCard;
        }
        catch (err) {
            throw err;
        }
    }
    async isLikedCard(_id, isLiked) {
        try {
            const method = isLiked ? "PUT" : "DELETE";
            const res = await fetch(`${this.baseUrl}/cards/${_id}/likes/`, {
                method: method,
                headers: this.headers,
            });
            const isLikedCard = await res.json();
            return isLikedCard;
        }
        catch (err) {
            throw err;
        }
    }
    async deleteCard(_id) {
        try {
            const res = await fetch(`${this.baseUrl}/cards/${_id}/`, {
                method: "DELETE",
                headers: this.headers,
            });
            const deletedCard = await res.json();
            return deletedCard;
        }
        catch (err) {
            throw err;
        }
    }
}
export const api = new Api({
    baseUrl: "https://around-api.es.tripleten-services.com/v1",
    headers: {
        authorization: "b791a79e-b9dc-4334-8ae9-2074d6240c92",
        "Content-Type": "application/json",
    },
});
