async function cargarComponentes(){

    const navbar = document.getElementById('navbar')

    if(navbar){

        const rutaNavbar = window.location.pathname.includes('/admin/')
            ? '../components/navbar.html'
            : './components/navbar.html'

        const respuesta = await fetch(rutaNavbar)

        navbar.innerHTML = await respuesta.text()

        const enAdmin = window.location.pathname.includes('/admin/')
        const base = enAdmin ? '..' : '.'

        const linkNosotros = document.getElementById('nav-nosotros')
        const linkProductos = document.getElementById('nav-productos')
        const linkAdmin = document.getElementById('nav-admin')

        if (linkNosotros) {
            linkNosotros.href = `${base}/nosotros.html`
        }

        if (linkProductos) {
            linkProductos.href = `${base}/inicio.html`
        }

        if (linkAdmin) {
            linkAdmin.href = enAdmin
                ? './productos.html'
                : './admin/productos.html'
        }
    }

    const footer = document.getElementById('footer')

    if(footer){

        const rutaFooter = window.location.pathname.includes('/admin/')
            ? '../components/footer.html'
            : './components/footer.html'

        const respuesta = await fetch(rutaFooter)

        footer.innerHTML = await respuesta.text()
    }

    const sidebar = document.getElementById('sidebar')

    if(sidebar){

        const rutaSidebar = window.location.pathname.includes('/admin/')
            ? '../components/sidebar.html'
            : './components/sidebar.html'

        const respuesta = await fetch(rutaSidebar)

        sidebar.innerHTML = await respuesta.text()
    }
}

cargarComponentes()