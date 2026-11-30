export class UserInfo {
    constructor(userSelector, descriptionSelector) {
        this.user = document.querySelector(userSelector);
        this.description = document.querySelector(descriptionSelector);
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
}
