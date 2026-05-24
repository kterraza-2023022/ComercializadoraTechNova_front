const API_URL = 'http://localhost:3000/api/empleados'

document.addEventListener(
    'DOMContentLoaded',
    obtenerEmpleados
)

document
    .getElementById('empleado-form')
    .addEventListener('submit', guardarEmpleado)

async function obtenerEmpleados() {

    try {

        const respuesta = await fetch(API_URL)

        const empleados = await respuesta.json()

        const contenedor =
            document.getElementById('lista-empleados')

        contenedor.innerHTML = ''

        empleados.forEach(empleado => {

            const fecha = empleado.fecha_contratacion
                ? String(empleado.fecha_contratacion).slice(0, 10)
                : ''

            contenedor.innerHTML += `

                <div class="card-empleado">

                    <h2>${empleado.nombre}</h2>

                    <p><strong>Puesto:</strong> ${empleado.puesto}</p>

                    <p><strong>Teléfono:</strong> ${empleado.telefono}</p>

                    <p><strong>Correo:</strong> ${empleado.correo}</p>

                    <p><strong>Contratación:</strong> ${fecha}</p>

                    <p><strong>Departamento:</strong> ${empleado.departamento}</p>

                    <p class="estado">
                        ${empleado.estado}
                    </p>

                    <button
                        onclick="editarEmpleado(${empleado.id})">

                        Editar

                    </button>

                    <button
                        onclick="eliminarEmpleado(${empleado.id})">

                        Eliminar

                    </button>

                </div>
            `
        })

    } catch (error) {

        console.log(error)

    }
}

async function guardarEmpleado(e) {

    e.preventDefault()

    const id =
        document.getElementById('id').value

    const datos = {

        puesto:
            document.getElementById('puesto').value,

        nombre:
            document.getElementById('nombre').value,

        telefono:
            document.getElementById('telefono').value,

        correo:
            document.getElementById('correo').value,

        fecha_contratacion:
            document.getElementById('fecha_contratacion').value,

        departamento:
            document.getElementById('departamento').value,

        estado:
            document.getElementById('estado').value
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

    obtenerEmpleados()
}

async function editarEmpleado(id) {

    const respuesta =
        await fetch(`${API_URL}/${id}`)

    const empleado = await respuesta.json()

    document.getElementById('id').value =
        empleado.id

    document.getElementById('puesto').value =
        empleado.puesto

    document.getElementById('nombre').value =
        empleado.nombre

    document.getElementById('telefono').value =
        empleado.telefono

    document.getElementById('correo').value =
        empleado.correo

    document.getElementById('fecha_contratacion').value =
        String(empleado.fecha_contratacion).slice(0, 10)

    document.getElementById('departamento').value =
        empleado.departamento

    document.getElementById('estado').value =
        empleado.estado
}

async function eliminarEmpleado(id) {

    await fetch(`${API_URL}/${id}`, {

        method: 'DELETE'
    })

    obtenerEmpleados()
}

function limpiarFormulario() {

    document.getElementById('empleado-form').reset()

    document.getElementById('id').value = ''
}
