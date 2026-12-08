const {buscarArmadura} =
    require('../../../../src/martchers/03_existencia/toBeNull/');
const { obtenerEnergia } = require('../../../../src/martchers/03_existencia/toBeUndefined/obtenerEnergia');
describe('Prueba de buscar Heroe', () =>{
    test('Buscar y mostrar energia undefined',() =>{
        const heroes =[
            {nombre: "IronMan", modelo: 'X35', energia: 80},
            {nombre: "thor", modelo: 'Z54', energia: 70},
            {nombre: "Loky", modelo: 'X75', energia: 80},
        ];
        const nombreHeroe = 'Thanos';
        const resultado = obtenerEnergia(
            heroes, nombreHeroe);
        expect(resultado).toBeUndefined();

    });
});