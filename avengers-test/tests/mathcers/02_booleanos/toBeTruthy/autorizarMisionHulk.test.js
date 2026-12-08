const {autorizarmisionHulk} = 
    require('../../../../src/martchers/02_booleanos/toBeTruthy/autorizaMisionHulk');
describe('Autoriza la mision si Hulk tiene sufuciente energis y control emocional',() => {
    const energia = 60;
    const controlEmocional = 60;
    const lesionado = false;
    const resultado = autorizarmisionHulk(
        enerhgia, controlEmocional, lesionado);
    expect(resultado).toBeTruthy();
});