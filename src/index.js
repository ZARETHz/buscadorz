import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../public/css/main.css'; 
import SweetAlert2 from 'sweetalert2';

const bloqueTexto = document.getElementById('bloque-texto');
const inputPalabra = document.getElementById('in_palabra');
const inputRemplazar = document.getElementById('in_remplazar');
const botonBuscar = document.getElementById('btn_buscar');
const botonRemplazar = document.getElementById('btn_remplazar');
const resultado = document.getElementById('resultado');
const botonLimpiar = document.getElementById('btn_limpiar');
const contadorCoincidencias = document.getElementById('contador-coincidencias');


function escapeHTML(str) {
    return str.replace(/[&<>"']/g, function(m) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[m];
    });
}

/**
 * 
 * @param {string} original 
 * @param {string} modificado 
 */
function mostrarResultados(original, modificado) {

    resultado.innerHTML = `
        <h5 class="fs-6 fw-bold" style="color: #fff;">Texto Original:</h5>
        <pre class="small" style="white-space: pre-wrap; word-wrap: break-word; color: #aeb5b8; background-color: rgba(0,0,0,0.1); padding: 10px; border-radius: 4px;">${escapeHTML(original)}</pre>
        
        <hr class="my-3" style="border-color: #555;">
        
        <h5 class="fs-6 fw-bold" style="color: #fff;">Texto Modificado:</h5>
        <div>
            ${modificado.replace(/\n/g, '<br>')}
        </div>
    `;
}

botonBuscar.addEventListener('click', () => {
    const frase = bloqueTexto.value;
    const palabra = inputPalabra.value;

    if (frase === '' || palabra === '') {
        SweetAlert2.fire({
            icon: 'error',
            title: 'Error',
            text: 'Por favor, ingresa una frase y una palabra para buscar.',
        });
        return;
    }

    const regex = new RegExp(`(${palabra})`, 'gi');
    
    const matches = frase.match(new RegExp(palabra, 'gi'));
    const numeroCoincidencias = matches ? matches.length : 0;
    contadorCoincidencias.textContent = numeroCoincidencias;

    const fraseRemarcada = frase.replace(regex, '<mark>$1</mark>');
    
    mostrarResultados(frase, fraseRemarcada);
});

botonRemplazar.addEventListener('click', () => {
    const frase = bloqueTexto.value;
    const palabraBuscar = inputPalabra.value;
    const palabraRemplazo = inputRemplazar.value;

    if (frase === '' || palabraBuscar === '' || palabraRemplazo === '') {
        SweetAlert2.fire({
            icon: 'error',
            title: 'Error',
            text: 'Ingresa el texto, la palabra a buscar y la palabra de remplazo.',
        });
        return;
    }

    const regex = new RegExp(palabraBuscar, 'gi');

    const matches = frase.match(regex);
    const numeroCoincidencias = matches ? matches.length : 0;
    contadorCoincidencias.textContent = numeroCoincidencias;

    const fraseRemplazada = frase.replace(regex, `<mark class="remplazo">${palabraRemplazo}</mark>`);
    
    mostrarResultados(frase, fraseRemplazada);
});


const limpiarResultado = () => {
    resultado.innerHTML = '<p class="text-muted" style="color: var(--color-terminal-placeholder, #777) !important; font-style: italic;">Aquí aparecerá la comparación del texto.</p>';
    contadorCoincidencias.textContent = '0';
};

inputPalabra.addEventListener('input', limpiarResultado);
bloqueTexto.addEventListener('input', limpiarResultado);
inputRemplazar.addEventListener('input', limpiarResultado);

botonLimpiar.addEventListener('click', () => {
    bloqueTexto.value = '';
    inputPalabra.value = '';
    inputRemplazar.value = '';
    limpiarResultado();
});



inputPalabra.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        if (inputRemplazar.value.trim() !== '') {
            botonRemplazar.click();
        } else {
            botonBuscar.click();
        }
    }
});

inputRemplazar.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        botonRemplazar.click();
    }
});

bloqueTexto.addEventListener('keypress', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        if (inputRemplazar.value.trim() !== '') {
            botonRemplazar.click();
        } else {
            botonBuscar.click();
        }
    }
});