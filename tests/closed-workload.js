
import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

import { closedWorkloadOptions, BASE_URL } from '../src/config/options.js';
import { login, getCurrentUser } from '../src/services/auth.js';
import { searchProducts } from '../src/services/catalog.js';
import { generateUniqueUser } from '../src/helpers/data.js';

import {
    registrationsCreated,
    businessFlowDuration,
    businessFlowSuccess
} from '../src/helpers/metrics.js';

const searchTerms = new SharedArray('search terms', function () {
    return JSON.parse(open('../data/search-terms.json'));
});

export const options = closedWorkloadOptions;

export function setup() {
    const response = login(
        __ENV.ADMIN_EMAIL || 'admin@ecommerce.local',
        __ENV.ADMIN_PASSWORD || '123456'
    );

    const loginSuccessful = check(response, {
        'login administrativo retorna 200': (r) => r.status === 200,
        'login retorna token JWT': (r) => !!r.json('token')
    });

    if (!loginSuccessful) {
        throw new Error('Nao foi possivel autenticar o administrador.');
    }

    return {
        token: response.json('token')
    };
}

export default function (data) {
    const startTime = Date.now();
    let flowSuccessful = true;

    const user = generateUniqueUser();

    const registrationResponse = http.post(
        `${BASE_URL}/auth/register`,
        JSON.stringify(user),
        {
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );

    const registrationCheck = check(registrationResponse, {
        'cadastro retorna 201': (r) => r.status === 201,
        'cadastro retorna usuario': (r) => !!r.json('user.id')
    });

    if (registrationCheck) {
        registrationsCreated.add(1);
    } else {
        flowSuccessful = false;
    }

    sleep(1);

    const userResponse = getCurrentUser(data.token);

    const userCheck = check(userResponse, {
        'consulta autenticada retorna 200': (r) => r.status === 200,
        'consulta retorna usuario': (r) => !!r.json('user.id')
    });

    if (!userCheck) {
        flowSuccessful = false;
    }

    sleep(1);

    const index = Math.floor(Math.random() * searchTerms.length);
    const search = searchTerms[index];

    const searchResponse = searchProducts(
        search.term,
        search.page,
        search.limit
    );

    const searchCheck = check(searchResponse, {
        'pesquisa retorna 200': (r) => r.status === 200,
        'pesquisa retorna lista de produtos': (r) =>
            Array.isArray(r.json('items'))
    });

    if (!searchCheck) {
        flowSuccessful = false;
    }

    businessFlowDuration.add(Date.now() - startTime);
    businessFlowSuccess.add(flowSuccessful);

    sleep(1);
}
