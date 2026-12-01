function costoTotalCombustible(
    cantidad,
    recargas, impuesto){
        const subtotal = cantidad * recargas;
        const total = subtotal + (subtotal * impuesto);
        return total;   

    }