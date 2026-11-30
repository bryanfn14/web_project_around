export class UserInfo {
    user: HTMLElement;
    description: HTMLElement;

    constructor(userSelector: string, descriptionSelector: string) {
        this.user = document.querySelector(userSelector) as HTMLElement;
        this.description = document.querySelector(descriptionSelector) as HTMLElement;
    }

    public getUserInfo(): { name: string, description: string } {
        return {
            name: this.user.textContent,
            description: this.description.textContent,
        }
    }

    public setUserInfo(name: string, description: string) {
        this.user.textContent = name;
        this.description.textContent = description;
    }
}