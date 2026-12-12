
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

import { openWorkloadOptions } from '../src/config/options.js';
import { login, getCurrentUser } from '../src/services/auth.js';
import {
    listProducts,
    searchProducts
} from '../src/services/catalog.js';

import {
    businessFlowDuration,
    businessFlowSuccess
} from '../src/helpers/metrics.js';

const searchTerms = new SharedArray('search terms', function () {
    return JSON.parse(open('../data/search-terms.json'));
});

export const options = openWorkloadOptions;

// Autentica uma vez e compartilha o token com as iteracoes.
export function setup() {
    const response = login(
        __ENV.ADMIN_EMAIL || 'admin@ecommerce.local',
        __ENV.ADMIN_PASSWORD || '123456'
    );

    const successful = check(response, {
        'login administrativo retorna 200': (r) => r.status === 200,
        'login retorna token JWT': (r) => !!r.json('token')
    });

    if (!successful) {
        throw new Error('Falha no login administrativo.');
    }

    return {
        token: response.json('token')
    };
}

export default function (data) {
    const startTime = Date.now();
    let flowSuccessful = true;

    // Consulta autenticada.
    const userResponse = getCurrentUser(data.token);

    const userCheck = check(userResponse, {
        'consulta autenticada retorna 200': (r) => r.status === 200,
        'consulta retorna usuario': (r) => !!r.json('user.id')
    });

    if (!userCheck) {
        flowSuccessful = false;
    }

    sleep(1);

    // Lista produtos.
    const productsResponse = listProducts(1, 10);

    const productsCheck = check(productsResponse, {
        'listagem de produtos retorna 200': (r) => r.status === 200,
        'listagem retorna produtos': (r) =>
            Array.isArray(r.json('items'))
    });

    if (!productsCheck) {
        flowSuccessful = false;
    }

    sleep(1);

    // Pesquisa com massa de dados externa.
    const index = Math.floor(Math.random() * searchTerms.length);
    const search = searchTerms[index];

    const searchResponse = searchProducts(
        search.term,
        search.page,
        search.limit
    );

    const searchCheck = check(searchResponse, {
        'pesquisa retorna 200': (r) => r.status === 200,
        'pesquisa retorna produtos': (r) =>
            Array.isArray(r.json('items'))
    });

    if (!searchCheck) {
        flowSuccessful = false;
    }

    businessFlowDuration.add(Date.now() - startTime);
    businessFlowSuccess.add(flowSuccessful);

    sleep(1);
}
