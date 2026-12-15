# Around US

---

## Project Description

Around US is an interactive web application where users can edit their profile and share places through cards with a title and an image.

The project evolved from a basic HTML and CSS structure. Its logic was refactored into **TypeScript**, using a modular class-based architecture and object-oriented programming to improve maintainability, organization, and code reuse.

---

## Technologies Used

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white)

---

## Main Features

- **Profile editing:** Allows users to change their name and description from a popup.
- **Card creation:** Allows users to add new places by providing a title and an image URL.
- **Card gallery:** Renders an initial collection of six places when the application loads.
- **Likes:** Allows users to activate and deactivate the like status of each card.
- **Card deletion:** Allows users to delete any card from the interface.
- **Expanded view:** Opens images in a popup.
- **Form validation:** Checks entered data in real time and enables or disables the submit button according to its validity.
- **Popup closing:** Popups can be closed with the close button, by clicking outside their content, or by pressing `Esc`.
- **Dynamic DOM manipulation:** Creates, modifies, and removes visual elements according to user actions.
- **Event handling:** Responds to events such as `click`, `submit`, `input`, and `keydown`.

---

## Architecture and Techniques Used

- **TypeScript refactoring:** The interface was developed with static typing and ES6 modules.
- **Object-oriented programming:** Functionality is organized into classes with specific responsibilities.
- **Decoupling:** Classes receive external functions and data instead of creating unnecessary instances of each other.
- **`Card` class:** Creates each card, configures its content, and manages its like, delete, and image-opening actions.
- **`Section` class:** Renders collections of elements inside a DOM container.
- **`FormValidator` class:** Validates the fields of each form and controls the submit button state.
- **`Popup` class:** Centralizes common popup behavior and closing with `Esc`.
- **`PopupWithForm` class:** Manages forms, collects their data, and executes the configured action when submitted.
- **`PopupWithConfirmation`** Show a confirmation to delete the selected card.
- **`PopupWithImage` class:** Displays the image and title inside the corresponding popup.
- **`UserInfo` class:** Gets and updates the profile information displayed on the page.
- **`App` class:** Orchestrates application initialization and connects the classes, forms, and API requests.
- **Modular CSS:** Styles are separated into blocks and organized by components.

---

## Improvement Plans and Future Updates

The following improvements are planned to scale the project and improve its architecture:

- [x] **Modular refactoring:** Organize the code using TypeScript classes and ES6 modules (`import` / `export`).
- [x] **Form validation:** Implement reusable validation and submit-button controls.
- [x] **Backend integration:** Connect the application to a backend server to persist created cards, likes, and profile information.
- [x] **Avatar update:** Add functionality to change the user's profile picture.

---

## 👤 Author

- **Bryan Fernández** - [bryanfn14](https://github.com/bryanfn14)
