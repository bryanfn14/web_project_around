export class UserInfo {
  user: HTMLElement;
  description: HTMLElement;
  image: HTMLImageElement;

  constructor(
    userSelector: string,
    descriptionSelector: string,
    imageSelector: string,
  ) {
    this.user = document.querySelector(userSelector) as HTMLElement;
    this.description = document.querySelector(
      descriptionSelector,
    ) as HTMLElement;
    this.image = document.querySelector(imageSelector) as HTMLImageElement;
  }

  public getUserInfo(): { name: string; description: string } {
    return {
      name: this.user.textContent,
      description: this.description.textContent,
    };
  }

  public setUserInfo(name: string, description: string) {
    this.user.textContent = name;
    this.description.textContent = description;
  }

  public setUserAvatar(avatar: string) {
    this.image.src = avatar;
  }
}
