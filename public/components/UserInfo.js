export class UserInfo {
    constructor(userSelector, descriptionSelector, imageSelector) {
        this.user = document.querySelector(userSelector);
        this.description = document.querySelector(descriptionSelector);
        this.image = document.querySelector(imageSelector);
    }
    getUserInfo() {
        return {
            name: this.user.textContent,
            description: this.description.textContent,
        };
    }
    setUserInfo(name, description) {
        this.user.textContent = name;
        this.description.textContent = description;
    }
    setUserAvatar(avatar) {
        this.image.src = avatar;
    }
}
