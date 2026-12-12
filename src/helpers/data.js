
export function generateUniqueUser() {
    const uniqueId = `${Date.now()}-${__VU}-${__ITER}-${Math.random()
        .toString(36)
        .substring(2, 8)}`;

    return {
        name: `Usuario Teste ${uniqueId}`,
        email: `usuario-${uniqueId}@performance.local`,
        password: 'teste123456'
    };
}
