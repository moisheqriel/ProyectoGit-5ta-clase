// Arreglos de ejemplo
const ingresos = [2200.00, 1500.00];
const egresos = [900.00, 400.00];

// Función flecha: totalIngresos
const totalIngresos = () => {
    let totalIngreso = 0;
    for (const ingreso of ingresos) {
        totalIngreso += ingreso;
    }
    return totalIngreso;
};

// Función flecha: totalEgresos
const totalEgresos = () => {
    let totalEgreso = 0;
    for (let i = 0; i < egresos.length; i++) {
        totalEgreso += egresos[i];
    }
    return totalEgreso;
};

// Función flecha: formatoMoneda
const formatoMoneda = (valor) => {
    return valor.toLocaleString('es-MX', {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 2
    });
};

// Función flecha: formatoPorcentaje
const formatoPorcentaje = (valor) => {
    return valor.toLocaleString('es-MX', {
        style: 'percent',
        minimumFractionDigits: 2
    });
};

// Función flecha: cargarCabecero
const cargarCabecero = () => {
    const presupuesto = totalIngresos() - totalEgresos();
    const porcentajeEgreso = totalEgresos() / totalIngresos();

    console.log('Presupuesto Disponible:', formatoMoneda(presupuesto));
    console.log('Total Ingresos:', formatoMoneda(totalIngresos()));
    console.log('Total Egresos:', formatoMoneda(totalEgresos()));
    console.log('Porcentaje de Egreso:', formatoPorcentaje(porcentajeEgreso));
};

// Llamada para probar
cargarCabecero();