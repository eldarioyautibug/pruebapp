const cargarImagen = (entradas, observador) => {
    entradas.forEach((entrada) => {
        if(entrada.isIntersecting){
            entrada.target.classList.add('visible');
        }
    });
}

const observador = new IntersectionObserver(cargarImagen, {
    root: null,
    rootMargin: '0px 0px 0px 0px',
    threshold: 0.3
});

const elementosAnimados = document.querySelectorAll('.efecto-entrada');
elementosAnimados.forEach( elemento => {
    observador.observe(elemento);
});
let seccionActual = 'inicio';

function navegar(seccion, boton) {
    seccionActual = seccion; 

    if (boton) {
        document.querySelectorAll('.menu-link, .dropdown-content a').forEach(link => link.classList.remove('activo'));
        boton.classList.add('activo');
    }

    const vidInicio = document.getElementById('videoPrincipal');
    const vidDesc = document.getElementById('videoDescriptiva');
    const header = document.getElementById('main-header');

    
    const todasLasSecciones = document.querySelectorAll('.vista-seccion, .seccion-interna, .vista');
    todasLasSecciones.forEach(el => {
        el.classList.add('oculto');
    });

    if(vidInicio) vidInicio.pause();
    if(vidDesc) vidDesc.pause();

    const seccionDestino = document.getElementById('vista-' + seccion);
    if (seccionDestino) {
        seccionDestino.classList.remove('oculto');
    } else {
        console.error("No se encontró la sección: vista-" + seccion);
    }


    if (seccion === 'inicio') {
        if(vidInicio) vidInicio.play(); 
        checkScroll(); 
    } else if (seccion === 'descriptiva') {
        if(vidDesc) vidDesc.play(); 
        checkScroll(); 
    } else {

        if(header) header.classList.add("nav-scroll");
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function checkScroll() {
    const header = document.getElementById("main-header");
    if (!header) return;

    if (window.scrollY > 50) {
        header.classList.add("nav-scroll");
    } else {
        header.classList.remove("nav-scroll");
    }
}

window.addEventListener("scroll", function() {

    if (seccionActual === 'inicio' || seccionActual === 'descriptiva') {
        checkScroll();
    }
});

function toggleInfo(id) {
    const elemento = document.getElementById(id);
    if(elemento) {
        elemento.classList.toggle('mostrar');
    }
}


function filtrarTabla() {
    const texto = document.getElementById('filtroTexto').value.toLowerCase();
    const tipo = document.getElementById('filtroTipo').value.toLowerCase();
    const tabla = document.getElementById('tablaVariables');
    
    if (!tabla) return;

    const filas = tabla.getElementsByTagName('tbody')[0].getElementsByTagName('tr');

    for (let i = 0; i < filas.length; i++) {
        const nombreOriginal = filas[i].getElementsByTagName('td')[0].textContent.toLowerCase();
        const nombre = filas[i].getElementsByTagName('td')[1].textContent.toLowerCase();
        const tipoVariable = filas[i].getElementsByTagName('td')[3].textContent.toLowerCase();

        let cumpleTexto = nombreOriginal.includes(texto) || nombre.includes(texto);
        let cumpleTipo = (tipo === "") || (tipoVariable.includes(tipo));

        if (cumpleTexto && cumpleTipo) {
            filas[i].style.display = "";
        } else {
            filas[i].style.display = "none";
        }
    }
}
function ordenarTabla(n) {
    const tabla = document.getElementById("tablaVariables");
    if (!tabla) return;

    let rows, switching, i, x, y, shouldSwitch, dir, switchcount = 0;
    switching = true;
    dir = "asc"; 
    
    while (switching) {
        switching = false;
        rows = tabla.rows;
        for (i = 1; i < (rows.length - 1); i++) {
            shouldSwitch = false;
            x = rows[i].getElementsByTagName("TD")[n];
            y = rows[i + 1].getElementsByTagName("TD")[n];
            
            if (dir == "asc") {
                if (x.innerHTML.toLowerCase() > y.innerHTML.toLowerCase()) {
                    shouldSwitch = true;
                    break;
                }
            } else if (dir == "desc") {
                if (x.innerHTML.toLowerCase() < y.innerHTML.toLowerCase()) {
                    shouldSwitch = true;
                    break;
                }
            }
        }
        
        if (shouldSwitch) {
            rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
            switching = true;
            switchcount ++; 
        } else {
            if (switchcount == 0 && dir == "asc") {
                dir = "desc";
                switching = true;
            }
        }
    }
}
document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById('modalAviso');
    const btnEntendido = document.getElementById('btnEntendido');
    const btnCerrar = document.querySelector('.close-modal-btn');
    function mostrarModal() {
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.classList.add('mostrar');
        }, 10);
    }

    function cerrarModal() {
        modal.classList.remove('mostrar');

        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }

        setTimeout(mostrarModal, 1000);

    btnEntendido.addEventListener('click', cerrarModal);
    btnCerrar.addEventListener('click', cerrarModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            cerrarModal();
        }
    });
});