import type { RendererFunction } from "../types/types.js";

export class Section<T> {
    private items: T[];
    private renderer: RendererFunction<T>;
    private container: HTMLElement;

    constructor({ items, renderer }: { items: T[], renderer: RendererFunction<T> }, containerSelector: string) {
        this.items = items;
        this.renderer = renderer;
        this.container = document.querySelector(containerSelector) as HTMLElement;
    }

    public renderItems(): void {
        this.items.forEach((item) => {
            const renderedItem = this.renderer(item)
            this.addItem(renderedItem)
        });
    }

    public addItem(element: HTMLElement): void {
        this.container.append(element);
    }
}