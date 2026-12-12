
import http from 'k6/http';
import { BASE_URL } from '../config/options.js';

export function listProducts(page = 1, limit = 10) {
    return http.get(
        `${BASE_URL}/products?page=${page}&limit=${limit}`
    );
}

export function searchProducts(term, page = 1, limit = 10) {
    const query = encodeURIComponent(term);

    return http.get(
        `${BASE_URL}/search/products?q=${query}&page=${page}&limit=${limit}`
    );
}
