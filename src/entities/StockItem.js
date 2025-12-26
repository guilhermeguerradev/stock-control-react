export const CATEGORIES = [
    "Eletrônicos",
    "Roupas",
    "Alimentos",
    "Livros",
    "Móveis",
    "Brinquedos",
    "Beleza",
    "Esportes",
]

export default class StockItem {
    constructor({ name, quantity, category, price, description }) {
        this.id = Math.floor(Math.random() * 1000000);
        this.name = name;
        this.quantity = quantity;
        this.category = category;
        this.price = price;
        this.description = description || "";
        this.createAt = new Date();
        this.updateAt = new Date();

    }
};