import { products } from "../config/products.js";

export const getProducts = (req, res) => {

    console.log("Query:", req.query); // 👈 debug

    const { q, category, minPrice, maxPrice } = req.query;

    let filtered = products;

    if (q) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(q.toLowerCase())
        );
    }

    if (category) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(category.toLowerCase())
        );
    }

    if (minPrice) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(minPrice.toLowerCase())
        );
    }

    if (maxPrice) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(maxPrice.toLowerCase())
        );
    }

    res.json(filtered);
};