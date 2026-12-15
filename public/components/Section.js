export class Section {
    constructor({ items, renderer }, containerSelector) {
        this.items = items;
        this.renderer = renderer;
        this.container = document.querySelector(containerSelector);
    }
    renderItems() {
        this.items.forEach((item) => {
            const renderedItem = this.renderer(item);
            this.addItem(renderedItem);
        });
    }
    addItem(element) {
        this.container.prepend(element);
    }
}
