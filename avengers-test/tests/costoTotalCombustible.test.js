const{costoTotalCombustible} = require('../src/costoTotalCombustible');
test('costoTotalCombustible', () => {
    const resultado = costoTotalCombustible(100, 3, 0.15);
    expect(resultado).toBe(345);
}); 
