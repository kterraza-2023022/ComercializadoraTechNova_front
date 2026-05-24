const API_URL = 'http://localhost:3000/api/ventas'
const API_CLIENTES = 'http://localhost:3000/api/clientes'
const API_EMPLEADOS = 'http://localhost:3000/api/empleados'
const API_PRODUCTOS = 'http://localhost:3000/productos'

document.addEventListener('DOMContentLoaded', async () => {
    await cargarSelects()
    obtenerVentas()
})

document
    .getElementById('venta-form')
    .addEventListener('submit', guardarVenta)

async function cargarSelects() {

    const [clientes, empleados, productos] = await Promise.all([
        fetch(API_CLIENTES).then(r => r.json()),
        fetch(API_EMPLEADOS).then(r => r.json()),
        fetch(API_PRODUCTOS).then(r => r.json())
    ])

    llenarSelect('id_cliente', clientes, 'id', 'nombre')
    llenarSelect('id_empleado', empleados, 'id', 'nombre')
    llenarSelect('id_producto', productos, 'id_producto', 'nombre')
}

function llenarSelect(idSelect, items, campoId, campoNombre) {

    const select = document.getElementById(idSelect)
    const primeraOpcion = select.options[0]

    select.innerHTML = ''
    select.appendChild(primeraOpcion)

    if (!Array.isArray(items)) return

    items.forEach(item => {
        const opcion = document.createElement('option')
        opcion.value = item[campoId]
        opcion.textContent = item[campoNombre]
        select.appendChild(opcion)
    })
}

async function obtenerVentas() {

    const contenedor =
        document.getElementById('lista-ventas')

    try {

        const respuesta = await fetch(API_URL)
        const datos = await respuesta.json()

        if (!respuesta.ok) {
            contenedor.innerHTML = `
                <p class="error-api">
                    ${datos.mensaje || 'No se pudieron cargar las ventas'}
                </p>
            `
            return
        }

        if (!Array.isArray(datos)) {
            contenedor.innerHTML = `
                <p class="error-api">
                    Respuesta inválida del servidor
                </p>
            `
            return
        }

        contenedor.innerHTML = ''

        if (datos.length === 0) {
            contenedor.innerHTML = '<p>No hay ventas registradas</p>'
            return
        }

        datos.forEach(venta => {

            const fecha = venta.fecha_venta
                ? String(venta.fecha_venta).slice(0, 10)
                : ''

            contenedor.innerHTML += `

                <div class="card-venta">

                    <h2>Venta #${venta.id_venta}</h2>

                    <p><strong>Fecha:</strong> ${fecha}</p>

                    <p class="total">
                        Q.${venta.total}
                    </p>

                    <p><strong>Pago:</strong> ${venta.metodo_pago}</p>

                    <p><strong>Cliente:</strong> ${venta.nombre_cliente || '—'}</p>

                    <p><strong>Empleado:</strong> ${venta.nombre_empleado || '—'}</p>

                    <p><strong>Producto:</strong> ${venta.nombre_producto || '—'}</p>

                    <button
                        onclick="editarVenta(${venta.id_venta})">

                        Editar

                    </button>

                    <button
                        onclick="eliminarVenta(${venta.id_venta})">

                        Eliminar

                    </button>

                </div>
            `
        })

    } catch (error) {

        console.error(error)
        contenedor.innerHTML = `
            <p class="error-api">
                Error de conexión con el servidor
            </p>
        `
    }
}

async function guardarVenta(e) {

    e.preventDefault()

    const id =
        document.getElementById('id_venta').value

    const datos = {

        fecha_venta:
            document.getElementById('fecha_venta').value,

        metodo_pago:
            document.getElementById('metodo_pago').value,

        id_cliente:
            Number(document.getElementById('id_cliente').value),

        id_empleado:
            Number(document.getElementById('id_empleado').value),

        id_producto:
            Number(document.getElementById('id_producto').value)
    }

    const opciones = {
        method: id ? 'PUT' : 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datos)
    }

    const url = id ? `${API_URL}/${id}` : API_URL

    const respuesta = await fetch(url, opciones)
    const resultado = await respuesta.json()

    if (!respuesta.ok) {
        alert(resultado.mensaje || 'Error al guardar la venta')
        return
    }

    limpiarFormulario()
    obtenerVentas()
}

async function editarVenta(id) {

    const respuesta =
        await fetch(`${API_URL}/${id}`)

    const venta = await respuesta.json()

    if (!respuesta.ok) {
        alert(venta.mensaje || 'No se pudo cargar la venta')
        return
    }

    document.getElementById('id_venta').value =
        venta.id_venta

    document.getElementById('fecha_venta').value =
        String(venta.fecha_venta).slice(0, 10)

    document.getElementById('metodo_pago').value =
        venta.metodo_pago

    document.getElementById('id_cliente').value =
        venta.id_cliente

    document.getElementById('id_empleado').value =
        venta.id_empleado

    document.getElementById('id_producto').value =
        venta.id_producto
}

async function eliminarVenta(id) {

    const respuesta = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    })

    if (!respuesta.ok) {
        const resultado = await respuesta.json()
        alert(resultado.mensaje || 'Error al eliminar')
        return
    }

    obtenerVentas()
}

function limpiarFormulario() {

    document.getElementById('venta-form').reset()

    document.getElementById('id_venta').value = ''
}
