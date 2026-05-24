const API_URL = 'http://localhost:3000/api/clientes'

document.addEventListener(
    'DOMContentLoaded',
    listarClientes
)

document
    .getElementById('cliente-form')
    .addEventListener('submit', guardarCliente)

async function listarClientes() {

    const respuesta = await fetch(API_URL)

    const clientes = await respuesta.json()

    const tabla = document.getElementById('tabla-clientes')

    tabla.innerHTML = ''

    clientes.forEach(cliente => {

        tabla.innerHTML += `
            <tr>

                <td>${cliente.id}</td>
                <td>${cliente.nit}</td>
                <td>${cliente.nombre}</td>
                <td>${cliente.correo}</td>
                <td>${cliente.telefono}</td>

                <td>

                    <button
                        onclick="editarCliente(${cliente.id})">

                        Editar

                    </button>

                    <button
                        onclick="eliminarCliente(${cliente.id})">

                        Eliminar

                    </button>

                </td>

            </tr>
        `
    })
}

async function guardarCliente(e) {

    e.preventDefault()

    const id =
        document.getElementById('cliente-id').value

    const datos = {

        nit:
            document.getElementById('nit').value,

        nombre:
            document.getElementById('nombre').value,

        correo:
            document.getElementById('correo').value,

        telefono:
            document.getElementById('telefono').value
    }

    if (id) {

        await fetch(`${API_URL}/${id}`, {

            method: 'PUT',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify(datos)
        })

    } else {

        await fetch(API_URL, {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify(datos)
        })
    }

    limpiarFormulario()

    listarClientes()
}

async function editarCliente(id) {

    const respuesta =
        await fetch(`${API_URL}/${id}`)

    const cliente = await respuesta.json()

    document.getElementById('cliente-id').value =
        cliente.id

    document.getElementById('nit').value =
        cliente.nit

    document.getElementById('nombre').value =
        cliente.nombre

    document.getElementById('correo').value =
        cliente.correo

    document.getElementById('telefono').value =
        cliente.telefono
}

async function eliminarCliente(id) {

    await fetch(`${API_URL}/${id}`, {

        method: 'DELETE'
    })

    listarClientes()
}

function limpiarFormulario() {

    document.getElementById('cliente-form').reset()

    document.getElementById('cliente-id').value = ''
}