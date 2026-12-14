import type { UserData, CardData } from "../types/types.js";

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

  public async getUserInfo(): Promise<UserData> {
    try {
      const res: Response = await fetch(`${this.baseUrl}/users/me/`, {
        method: "GET",
        headers: this.headers,
      });
      const userData: UserData = await res.json();
      return userData;
    } catch (err: unknown) {
      throw err;
    }
  }

  public async editProfileInfo(name: string, about: string): Promise<UserData> {
    try {
      const res: Response = await fetch(`${this.baseUrl}/users/me/`, {
        method: "PATCH",
        headers: this.headers,
        body: JSON.stringify({
          name: name,
          about: about,
        }),
      });
      const editProfileData: UserData = await res.json();
      return editProfileData;
    } catch (err: unknown) {
      throw err;
    }
  }

  public async getInitialCards(): Promise<CardData[]> {
    try {
      const res: Response = await fetch(`${this.baseUrl}/cards/`, {
        method: "GET",
        headers: this.headers,
      });
      const cardData: CardData[] = await res.json();
      return cardData;
    } catch (err: unknown) {
      throw err;
    }
  }

  public async createNewCard(name: string, link: string): Promise<CardData> {
    try {
      const res: Response = await fetch(`${this.baseUrl}/cards/`, {
        method: "POST",
        headers: this.headers,
        body: JSON.stringify({
          name: name,
          link: link,
        }),
      });
      const createNewCard: CardData = await res.json();
      return createNewCard;
    } catch (err: unknown) {
      throw err;
    }
  }

  public async isLikedCard(_id: string, isLiked: boolean): Promise<CardData> {
    try {
      const method: string = isLiked ? "PUT" : "DELETE";
      const res: Response = await fetch(`${this.baseUrl}/cards/${_id}/likes/`, {
        method: method,
        headers: this.headers,
      });
      const isLikedCard: CardData = await res.json();
      return isLikedCard;
    } catch (err: unknown) {
      throw err;
    }
  }

  public async deleteCard(_id: string): Promise<CardData> {
    try {
      const res: Response = await fetch(`${this.baseUrl}/cards/${_id}/`, {
        method: "DELETE",
        headers: this.headers,
      });
      const deletedCard: CardData = await res.json();
      return deletedCard;
    } catch (err: unknown) {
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
