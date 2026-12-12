\# Testes de Performance com K6



\## 1. Ramp-up e Ramp-down

Implementados em `src/config/options.js`, utilizando estágios para aumentar e diminuir gradualmente a quantidade de usuários virtuais.



\## 2. Think Time

Implementado com a função `sleep()` nos arquivos de teste, simulando o tempo de espera entre as ações dos usuários.



\## 3. Checks

Implementados com a função `check()` para validar códigos HTTP, autenticação e conteúdo das respostas.



\## 4. Thresholds

Configurados em `src/config/options.js`:

\- Taxa de falhas HTTP inferior a 5%.

\- Percentil 95 do tempo de resposta inferior a 1000 ms.

\- Taxa de checks bem-sucedidos superior a 95%.



\## 5. Dados dinâmicos e únicos

Implementados em `src/helpers/data.js`, gerando usuários com informações únicas para os testes de cadastro.



\## 6. Reutilização de dados entre requisições

Implementada utilizando o token JWT obtido no login administrativo e reutilizado nas requisições autenticadas.



\## 7. Variáveis de ambiente

Utilizadas para configurar:

\- `BASE\_URL`

\- `ADMIN\_EMAIL`

\- `ADMIN\_PASSWORD`

\- `RATE`

\- `DURATION`

\- `PREALLOCATED\_VUS`

\- `MAX\_VUS`



\## 8. Dados externos com SharedArray

Implementados nos arquivos `tests/closed-workload.js` e `tests/open-workload.js`, carregando os termos de pesquisa do arquivo `data/search-terms.json`.



\## 9. Função setup()

Implementada nos dois cenários de carga para realizar a autenticação administrativa antes da execução das iterações e disponibilizar o token JWT.



\## 10. Métricas personalizadas

Implementadas em `src/helpers/metrics.js`:

\- `registrations\_created`: contabiliza os cadastros realizados.

\- `business\_flow\_duration`: mede a duração do fluxo de negócio.

\- `business\_flow\_success`: registra a taxa de sucesso do fluxo.



\## 11. Closed Workload

Implementado em `tests/closed-workload.js`, utilizando estágios de usuários virtuais para simular uma carga controlada.



\## 12. Open Workload

Implementado em `tests/open-workload.js`, utilizando o executor `constant-arrival-rate` para controlar a taxa de chegada das iterações.



\## 13. Modularização

Implementada por meio da separação de responsabilidades:

\- `config`: configurações dos testes.

\- `helpers`: geração de dados e métricas.

\- `services`: comunicação com os endpoints da API.

\- `data`: dados externos.

\- `tests`: cenários de execução.

