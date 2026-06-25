let registros = [];

document.getElementById('ing').addEventListener('click', () => {

    let vehiculo = {
        marca: document.getElementById('m').value,
        precioLista: parseFloat(document.getElementById('p').value),
        cliente: document.getElementById('c').value,
        montoIva: 0,
        precioContado: 0,
        recargo: 0,
        precioFinal: 0,
        cuota24: 0,
        cuota36: 0
    };

    if (
        !document.getElementById('m').checkValidity() ||
        !document.getElementById('p').checkValidity() ||
        !document.getElementById('c').checkValidity() ||
        !isNaN(vehiculo.cliente)
    ) {
        alert('Complete correctamente los campos.');
        return;
    }

    vehiculo.montoIva = vehiculo.precioLista * 0.21;

    vehiculo.precioContado = vehiculo.precioLista + vehiculo.montoIva;

    vehiculo.recargo = vehiculo.precioContado * 0.10;

    vehiculo.precioFinal = vehiculo.precioContado + vehiculo.recargo;

    vehiculo.cuota24 = vehiculo.precioFinal / 24;

    vehiculo.cuota36 = vehiculo.precioFinal / 36;

    registros.push(vehiculo);

    const salida = document.getElementById('salida');

    salida.innerHTML = '';

    function listarPresupuestos() {

        let tabla = document.createElement('table');
        let titulo = document.createElement('h2');

        titulo.textContent = 'Lista de Presupuestos';

        tabla.innerHTML = `
        <tr>
            <th>MARCA</th>
            <th>PRECIO</th>
            <th>CLIENTE</th>
            <th>IVA 21%</th>
            <th>PRECIO CONTADO</th>
            <th>INTERÉS 10%</th>
            <th>PRECIO CON INTERÉS</th>
            <th>24 CUOTAS</th>
            <th>36 CUOTAS</th>
        </tr>
        `;

        registros.forEach(auto => {

            let fila = document.createElement('tr');

            fila.innerHTML = `
            <td>${auto.marca}</td>
            <td>$${auto.precioLista}</td>
            <td>${auto.cliente}</td>
            <td>$${auto.montoIva.toFixed(2)}</td>
            <td>$${auto.precioContado.toFixed(2)}</td>
            <td>$${auto.recargo.toFixed(2)}</td>
            <td>$${auto.precioFinal.toFixed(2)}</td>
            <td>$${auto.cuota24.toFixed(2)}</td>
            <td>$${auto.cuota36.toFixed(2)}</td>
            `;

            tabla.appendChild(fila);
        });

        salida.appendChild(titulo);
        salida.appendChild(tabla);
    }

    listarPresupuestos();

    function mostrarPreciosAltos() {

        let mayores = registros.filter(auto => auto.precioLista > 1200000);

        if (mayores.length === 0) {

            let mensaje = document.createElement('h3');
            mensaje.textContent = 'No hay presupuestos mayores a $1200000';

            salida.appendChild(mensaje);
            return;
        }

        let tabla = document.createElement('table');
        let titulo = document.createElement('h2');

        titulo.textContent = 'Precios mayores a $1200000';

        tabla.innerHTML = `
        <tr>
            <th>MARCA</th>
            <th>PRECIO</th>
            <th>CLIENTE</th>
        </tr>
        `;

        mayores.forEach(auto => {

            let fila = document.createElement('tr');

            fila.innerHTML = `
            <td>${auto.marca}</td>
            <td>$${auto.precioLista}</td>
            <td>${auto.cliente}</td>
            `;

            tabla.appendChild(fila);
        });

        salida.appendChild(titulo);
        salida.appendChild(tabla);
    }

    mostrarPreciosAltos();
});

document.getElementById('buscar').addEventListener('click', () => {

    const salidaBusqueda = document.getElementById('salidaBusqueda');

    salidaBusqueda.innerHTML = '';

    let nombreCliente = document.getElementById('busCliente').value;

    if (!document.getElementById('busCliente').checkValidity()) {

        alert('Complete correctamente el campo.');
        return;
    }

    let encontrados = registros.filter(auto =>
        auto.cliente.toLowerCase() === nombreCliente.toLowerCase()
    );

    if (encontrados.length > 0) {

        let tabla = document.createElement('table');
        let titulo = document.createElement('h2');

        titulo.textContent = `Presupuesto de ${nombreCliente}`;

        tabla.innerHTML = `
        <tr>
            <th>MARCA</th>
            <th>PRECIO</th>
            <th>IVA 21%</th>
            <th>PRECIO CONTADO</th>
            <th>INTERÉS 10%</th>
            <th>PRECIO CON INTERÉS</th>
            <th>24 CUOTAS</th>
            <th>36 CUOTAS</th>
        </tr>
        `;

        encontrados.forEach(auto => {

            let fila = document.createElement('tr');

            fila.innerHTML = `
            <td>${auto.marca}</td>
            <td>$${auto.precioLista}</td>
            <td>$${auto.montoIva.toFixed(2)}</td>
            <td>$${auto.precioContado.toFixed(2)}</td>
            <td>$${auto.recargo.toFixed(2)}</td>
            <td>$${auto.precioFinal.toFixed(2)}</td>
            <td>$${auto.cuota24.toFixed(2)}</td>
            <td>$${auto.cuota36.toFixed(2)}</td>
            `;

            tabla.appendChild(fila);
        });

        salidaBusqueda.appendChild(titulo);
        salidaBusqueda.appendChild(tabla);

    } else {

        salidaBusqueda.innerHTML =
            '<h3>No se encontraron presupuestos para ese cliente.</h3>';
    }
});