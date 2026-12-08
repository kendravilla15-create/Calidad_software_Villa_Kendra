function buscarArmadura(
    armaduras, modelo) {
    const armadura = armaduras.find(elemento=>elemento.modelo===modelo)
    return aramadura || null;

}
module.exports = {buscarArmadura};

