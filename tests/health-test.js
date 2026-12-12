import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 1,
    iterations: 5,
};

export default function () {
    const response = http.get('http://localhost:3000/status');

    check(response, {
        'status code deve ser 200': (r) => r.status === 200,
        'API deve retornar status ok': (r) => r.json('status') === 'ok',
    });

    sleep(1);
}
