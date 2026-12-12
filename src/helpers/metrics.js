
import { Counter, Trend, Rate } from 'k6/metrics';

// Conta quantos usuários foram cadastrados.
export const registrationsCreated = new Counter('registrations_created');

// Mede o tempo de execução de um fluxo de negócio.
export const businessFlowDuration = new Trend('business_flow_duration');

// Mede a taxa de sucesso do fluxo de negócio.
export const businessFlowSuccess = new Rate('business_flow_success');
