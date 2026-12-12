
const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

const thresholds = {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<1000'],
    checks: ['rate>0.95']
};

export const closedWorkloadOptions = {
    thresholds,

    stages: [
        { duration: '10s', target: 1 },
        { duration: '20s', target: 2 },
        { duration: '20s', target: 2 },
        { duration: '10s', target: 0 }
    ]
};

export const openWorkloadOptions = {
    thresholds,

    scenarios: {
        open_workload: {
            executor: 'constant-arrival-rate',
            rate: Number(__ENV.RATE) || 5,
            timeUnit: '1s',
            duration: __ENV.DURATION || '1m',
            preAllocatedVUs: Number(__ENV.PREALLOCATED_VUS) || 10,
            maxVUs: Number(__ENV.MAX_VUS) || 20
        }
    }
};

export { BASE_URL };
