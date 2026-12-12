
import http from 'k6/http';
import { BASE_URL } from '../config/options.js';

export function login(email, password) {
    const payload = JSON.stringify({
        email: email,
        password: password
    });

    const params = {
        headers: {
            'Content-Type': 'application/json'
        }
    };

    return http.post(
        `${BASE_URL}/auth/login`,
        payload,
        params
    );
}

export function getCurrentUser(token) {
    const params = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    return http.get(`${BASE_URL}/auth/me`, params);
}
