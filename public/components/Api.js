export class Api {
    constructor({ baseUrl, headers, }) {
        this.baseUrl = baseUrl;
        this.headers = headers;
    }
    handleRequestError(methodName, err) {
        console.error(`Error en ${methodName}:`, err);
        throw err;
    }
    async getUserInfo() {
        try {
            const res = await fetch(`${this.baseUrl}/users/me/`, {
                method: "GET",
                headers: this.headers,
            });
            if (res.ok) {
                return await res.json();
            }
            else {
                throw new Error(`Error: ${res.status}`);
            }
        }
        catch (err) {
            this.handleRequestError("getUserInfo", err);
        }
    }
    async setUserAvatar(avatar) {
        try {
            const res = await fetch(`${this.baseUrl}/users/me/avatar`, {
                method: "PATCH",
                headers: this.headers,
                body: JSON.stringify({
                    avatar: avatar,
                }),
            });
            if (res.ok) {
                return await res.json();
            }
            else {
                throw new Error(`Error: ${res.status}`);
            }
        }
        catch (err) {
            this.handleRequestError("setUserAvatar", err);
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
            if (res.ok) {
                return await res.json();
            }
            else {
                throw new Error(`Error: ${res.status}`);
            }
        }
        catch (err) {
            this.handleRequestError("editProfileInfo", err);
        }
    }
    async getInitialCards() {
        try {
            const res = await fetch(`${this.baseUrl}/cards/`, {
                method: "GET",
                headers: this.headers,
            });
            if (res.ok) {
                return await res.json();
            }
            else {
                throw new Error(`Error: ${res.status}`);
            }
        }
        catch (err) {
            this.handleRequestError("getInitialCards", err);
        }
    }
    async createNewCard(data) {
        try {
            const res = await fetch(`${this.baseUrl}/cards/`, {
                method: "POST",
                headers: this.headers,
                body: JSON.stringify({
                    name: data.name,
                    link: data.link,
                }),
            });
            if (res.ok) {
                return await res.json();
            }
            else {
                throw new Error(`Error: ${res.status}`);
            }
        }
        catch (err) {
            this.handleRequestError("createNewCard", err);
        }
    }
    async toggleLike(_id, isLiked) {
        try {
            const method = isLiked ? "DELETE" : "PUT";
            const res = await fetch(`${this.baseUrl}/cards/${_id}/likes/`, {
                method: method,
                headers: this.headers,
            });
            if (res.ok) {
                return await res.json();
            }
            else {
                throw new Error(`Error: ${res.status}`);
            }
        }
        catch (err) {
            this.handleRequestError("toggleLike", err);
        }
    }
    async deleteCard(_id) {
        try {
            const res = await fetch(`${this.baseUrl}/cards/${_id}/`, {
                method: "DELETE",
                headers: this.headers,
            });
            if (res.ok) {
                return await res.json();
            }
            else {
                throw new Error(`Error: ${res.status}`);
            }
        }
        catch (err) {
            this.handleRequestError("deleteCard", err);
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
