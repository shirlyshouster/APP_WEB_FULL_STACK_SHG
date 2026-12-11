describe('Validaciones básicas del proyecto SHG', () => {
  test('acepta correo válido', () => {
    const email = 'contacto@empresa.com';
    expect(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)).toBe(true);
  });

  test('rechaza correo inválido', () => {
    const email = 'correo-invalido';
    expect(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)).toBe(false);
  });

  test('solo acepta estados permitidos', () => {
    const estados = ['nueva','en_revision','atendida','cerrada'];
    expect(estados.includes('en_revision')).toBe(true);
    expect(estados.includes('hackeado')).toBe(false);
  });

  test('exige detalle de al menos diez caracteres', () => {
    expect('Necesito instalar 20 puntos'.trim().length >= 10).toBe(true);
    expect('corto'.trim().length >= 10).toBe(false);
  });
});
