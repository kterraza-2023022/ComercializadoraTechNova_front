const API_URL = 'http://localhost:3000/productos'

document.addEventListener(
    'DOMContentLoaded',
    obtenerProductos
)

async function obtenerProductos(){

    try{

        const respuesta =
            await fetch(API_URL)

        const productos =
            await respuesta.json()

        const contenedor =
            document.getElementById('listaProductos')

        contenedor.innerHTML = ''

        productos.forEach(producto => {

            contenedor.innerHTML += `

                <div class="card-producto">

                    <div class="card-top">

                        <span class="categoria">
                            ${producto.categoria}
                        </span>

                    </div>

                    <div class="card-contenido">

                        <h2>
                            ${producto.nombre}
                        </h2>

                        <p class="descripcion">
                            ${producto.descripcion}
                        </p>

                        <p class="precio">
                            Q.${producto.precio}
                        </p>

                        <span class="stock">
                            Stock: ${producto.stock}
                        </span>

                    </div>

                </div>

            `
        })

    }catch(error){

        console.log(error)
    }
}