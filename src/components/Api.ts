import type { UserData, CardData, CardFormData } from "../types/types.js";

export class Api {
  private baseUrl: string;
  private headers: { authorization: string; "Content-Type": string };

  constructor({
    baseUrl,
    headers,
  }: {
    baseUrl: string;
    headers: { authorization: string; "Content-Type": string };
  }) {
    this.baseUrl = baseUrl;
    this.headers = headers;
  }

  private handleRequestError(methodName: string, err: unknown): never {
    console.error(`Error en ${methodName}:`, err);
    throw err;
  }

  public async getUserInfo(): Promise<UserData> {
    try {
      const res: Response = await fetch(`${this.baseUrl}/users/me/`, {
        method: "GET",
        headers: this.headers,
      });
      if (res.ok) {
        return await res.json();
      } else {
        throw new Error(`Error: ${res.status}`);
      }
    } catch (err: unknown) {
      this.handleRequestError("getUserInfo", err);
    }
  }

  public async setUserAvatar(avatar: string): Promise<UserData> {
    try {
      const res: Response = await fetch(`${this.baseUrl}/users/me/avatar`, {
        method: "PATCH",
        headers: this.headers,
        body: JSON.stringify({
          avatar: avatar,
        }),
      });
      if (res.ok) {
        return await res.json();
      } else {
        throw new Error(`Error: ${res.status}`);
      }
    } catch (err: unknown) {
      this.handleRequestError("setUserAvatar", err);
    }
  }

  public async editProfileInfo(name: string, about: string): Promise<CardData> {
    try {
      const res: Response = await fetch(`${this.baseUrl}/users/me/`, {
        method: "PATCH",
        headers: this.headers,
        body: JSON.stringify({
          name: name,
          about: about,
        }),
      });
      if (res.ok) {
        return await res.json();
      } else {
        throw new Error(`Error: ${res.status}`);
      }
    } catch (err: unknown) {
      this.handleRequestError("editProfileInfo", err);
    }
  }

  public async getInitialCards(): Promise<CardData[]> {
    try {
      const res: Response = await fetch(`${this.baseUrl}/cards/`, {
        method: "GET",
        headers: this.headers,
      });
      if (res.ok) {
        return await res.json();
      } else {
        throw new Error(`Error: ${res.status}`);
      }
    } catch (err: unknown) {
      this.handleRequestError("getInitialCards", err);
    }
  }

  public async createNewCard(data: CardFormData): Promise<CardData> {
    try {
      const res: Response = await fetch(`${this.baseUrl}/cards/`, {
        method: "POST",
        headers: this.headers,
        body: JSON.stringify({
          name: data.name,
          link: data.link,
        }),
      });
      if (res.ok) {
        return await res.json();
      } else {
        throw new Error(`Error: ${res.status}`);
      }
    } catch (err: unknown) {
      this.handleRequestError("createNewCard", err);
    }
  }

  public async toggleLike(_id: string, isLiked: boolean): Promise<CardData> {
    try {
      const method: string = isLiked ? "DELETE" : "PUT";
      const res: Response = await fetch(`${this.baseUrl}/cards/${_id}/likes/`, {
        method: method,
        headers: this.headers,
      });
      if (res.ok) {
        return await res.json();
      } else {
        throw new Error(`Error: ${res.status}`);
      }
    } catch (err: unknown) {
      this.handleRequestError("toggleLike", err);
    }
  }

  public async deleteCard(_id: string): Promise<CardData> {
    try {
      const res: Response = await fetch(`${this.baseUrl}/cards/${_id}/`, {
        method: "DELETE",
        headers: this.headers,
      });
      if (res.ok) {
        return await res.json();
      } else {
        throw new Error(`Error: ${res.status}`);
      }
    } catch (err: unknown) {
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
