const {calcularEdad} 
       = require('../src/edad');

test ('calcularEdad', () => {
    const resultado = 
        calcularEdad(1990, 2023);
    expect(resultado).toBe(33);
});
