const API_URL = 'http://localhost:3000/productos'

document.addEventListener(
    'DOMContentLoaded',
    obtenerProductos
)

document
    .getElementById('producto-form')
    .addEventListener('submit', guardarProducto)

async function obtenerProductos() {

    try {

        const respuesta = await fetch(API_URL)

        const productos = await respuesta.json()

        const contenedor =
            document.getElementById('lista-productos')

        contenedor.innerHTML = ''

        productos.forEach(producto => {

            contenedor.innerHTML += `

                <div class="card-producto">

                    <h2>${producto.nombre}</h2>

                    <p>${producto.descripcion}</p>

                    <p class="precio">
                        Q.${producto.precio}
                    </p>

                    <p>
                        Stock: ${producto.stock}
                    </p>

                    <p>
                        Categoría: ${producto.categoria}
                    </p>

                    <button
                        onclick="editarProducto(${producto.id_producto})">

                        Editar

                    </button>

                    <button
                        onclick="eliminarProducto(${producto.id_producto})">

                        Eliminar

                    </button>

                </div>
            `
        })

    } catch (error) {

        console.log(error)

    }
}

async function guardarProducto(e){

    e.preventDefault()

    const id =
        document.getElementById('id_producto').value

    const datos = {

        nombre:
            document.getElementById('nombre').value,

        descripcion:
            document.getElementById('descripcion').value,

        precio:
            document.getElementById('precio').value,

        stock:
            document.getElementById('stock').value,

        categoria:
            document.getElementById('categoria').value
    }

    if(id){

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

    obtenerProductos()
}

async function editarProducto(id){

    const respuesta =
        await fetch(`${API_URL}/${id}`)

    const producto = await respuesta.json()

    const p = producto[0]

    document.getElementById('id_producto').value =
        p.id_producto

    document.getElementById('nombre').value =
        p.nombre

    document.getElementById('descripcion').value =
        p.descripcion

    document.getElementById('precio').value =
        p.precio

    document.getElementById('stock').value =
        p.stock

    document.getElementById('categoria').value =
        p.categoria
}

async function eliminarProducto(id){

    await fetch(`${API_URL}/${id}`, {

        method: 'DELETE'
    })

    obtenerProductos()
}
function limpiarFormulario(){

    document.getElementById('producto-form').reset()

    document.getElementById('id_producto').value = ''
}