// ============================================
// MAESTROS.JS - Sistema de Capacitación Docente
// Página principal de maestros
// ============================================

// ============================================
// INICIALIZACIÓN
// ============================================

window.addEventListener('DOMContentLoaded', () => {
    setupUserMenu();
    cargarAnuncios();
});

// ============================================
// MENÚ DE USUARIO
// ============================================

function setupUserMenu() {
    const userButton = document.getElementById('userButton');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const cerrarSesionBtn = document.getElementById('cerrarSesionBtn');
    const perfilBtn = document.getElementById('perfilBtn');

    // Toggle dropdown menu
    userButton.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle('active');
    });

    // Cerrar sesión
    cerrarSesionBtn.addEventListener('click', () => {
        if (confirm('¿Estás seguro de cerrar sesión?')) {
            // Aquí iría la lógica de cerrar sesión con el backend
            console.log('Cerrando sesión...');
            window.location.href = 'index.html';
        }
    });

    // Perfil (por implementar)
    perfilBtn.addEventListener('click', () => {
        alert('Funcionalidad de perfil por implementar');
    });

    // Cerrar dropdown si se hace clic fuera
    document.addEventListener('click', (e) => {
        if (!userButton.contains(e.target) && !dropdownMenu.contains(e.target)) {
            dropdownMenu.classList.remove('active');
        }
    });
}

// ============================================
// CARGAR ANUNCIOS
// ============================================

function cargarAnuncios() {
    // Datos simulados - En producción vendrán del backend
    const anuncios = [
        {
            id: 1,
            titulo: '¡Nueva encuesta disponible!',
            contenido: 'Ya está disponible la encuesta de satisfacción para el curso "Inteligencia Artificial en la Educación". Por favor, complétala antes del 20 de diciembre.',
            fecha: '2025-12-10',
            tipo: 'encuesta'
        },
        {
            id: 2,
            titulo: 'Recordatorio de asistencia',
            contenido: 'Recuerda que la asistencia mínima requerida para aprobar los cursos es del 80%. Verifica tu asistencia en la sección "Mis Cursos".',
            fecha: '2025-12-08',
            tipo: 'importante'
        },
        {
            id: 3,
            titulo: 'Nuevos cursos disponibles',
            contenido: 'Se han agregado 5 nuevos cursos para el próximo periodo. Revisa la sección "Cursos" para más información.',
            fecha: '2025-12-05',
            tipo: 'info'
        }
    ];

    const container = document.getElementById('anunciosContainer');
    const emptyState = document.getElementById('emptyAnuncios');

    if (anuncios.length === 0) {
        emptyState.classList.add('show');
        return;
    }

    emptyState.classList.remove('show');
    container.innerHTML = '';

    anuncios.forEach(anuncio => {
        const anuncioCard = crearAnuncioCard(anuncio);
        container.appendChild(anuncioCard);
    });
}

// ============================================
// CREAR TARJETA DE ANUNCIO
// ============================================

function crearAnuncioCard(anuncio) {
    const card = document.createElement('div');
    card.className = 'anuncio-card';

    const badgeText = {
        'encuesta': '📋 ENCUESTA',
        'importante': '⚠️ IMPORTANTE',
        'info': 'ℹ️ INFORMACIÓN'
    };

    card.innerHTML = `
        <div class="anuncio-header">
            <h4 class="anuncio-titulo">${anuncio.titulo}</h4>
            <span class="anuncio-fecha">${formatearFecha(anuncio.fecha)}</span>
        </div>
        <p class="anuncio-contenido">${anuncio.contenido}</p>
        <span class="anuncio-badge">${badgeText[anuncio.tipo] || 'INFO'}</span>
    `;

    return card;
}

// ============================================
// FORMATEAR FECHA
// ============================================

function formatearFecha(fechaStr) {
    const fecha = new Date(fechaStr + 'T00:00:00');
    const opciones = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return fecha.toLocaleDateString('es-MX', opciones);
}

// ============================================
// FUNCIONES AUXILIARES
// ============================================

// Función para obtener anuncios del backend (para implementar después)
async function obtenerAnunciosDelServidor() {
    try {
        // const response = await fetch('api/anuncios/listar.php');
        // const data = await response.json();
        // return data.anuncios;
        return [];
    } catch (error) {
        console.error('Error al obtener anuncios:', error);
        return [];
    }
}