// ============================================
// INSTRUCTOR.JS - Sistema de Capacitación Docente
// Página principal del instructor
// ============================================

// ============================================
// INICIALIZACIÓN
// ============================================

window.addEventListener('DOMContentLoaded', () => {
    setupUserMenu();
    cargarCursosAsignados();
});

// ============================================
// MENÚ DE USUARIO
// ============================================

function setupUserMenu() {
    const userButton = document.getElementById('userButton');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const cerrarSesionBtn = document.getElementById('cerrarSesionBtn');
    const perfilBtn = document.getElementById('perfilBtn');

    userButton.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle('active');
    });

    cerrarSesionBtn.addEventListener('click', () => {
        if (confirm('¿Estás seguro de cerrar sesión?')) {
            window.location.href = 'index.html';
        }
    });

    perfilBtn.addEventListener('click', () => {
        alert('Funcionalidad de perfil por implementar');
    });

    document.addEventListener('click', (e) => {
        if (!userButton.contains(e.target) && !dropdownMenu.contains(e.target)) {
            dropdownMenu.classList.remove('active');
        }
    });
}

// ============================================
// CARGAR CURSOS ASIGNADOS
// ============================================

function cargarCursosAsignados() {
    // Datos simulados - En producción vendrán del backend
    const cursosAsignados = [
        {
            id: 1,
            clave: 'IA-2025-01',
            nombre: 'Inteligencia Artificial en la Educación',
            periodo: 'Enero - Febrero 2025',
            fechaInicio: '2025-01-15',
            fechaFin: '2025-01-19',
            horario: '16:00 - 20:00',
            duracion: '30 horas',
            modalidad: 'Presencial',
            inscritos: 25
        },
        {
            id: 2,
            clave: 'ROB-2025-01',
            nombre: 'Introducción a la Robótica',
            periodo: 'Enero - Febrero 2025',
            fechaInicio: '2025-01-15',
            fechaFin: '2025-01-19',
            horario: '09:00 - 13:00',
            duracion: '30 horas',
            modalidad: 'Presencial',
            inscritos: 18
        }
    ];

    const container = document.getElementById('cursosContainer');
    const emptyState = document.getElementById('emptyState');

    if (cursosAsignados.length === 0) {
        container.innerHTML = '';
        emptyState.classList.add('show');
        return;
    }

    emptyState.classList.remove('show');
    container.innerHTML = '';

    cursosAsignados.forEach(curso => {
        const cursoCard = crearCursoCard(curso);
        container.appendChild(cursoCard);
    });
}

// ============================================
// CREAR TARJETA DE CURSO
// ============================================

function crearCursoCard(curso) {
    const card = document.createElement('div');
    card.className = 'curso-card';

    card.innerHTML = `
        <h3>${curso.nombre}</h3>
        <div class="curso-info">
            <div class="curso-info-item">
                <strong>Clave:</strong>
                <span>${curso.clave}</span>
            </div>
            <div class="curso-info-item">
                <strong>Periodo:</strong>
                <span>${curso.periodo}</span>
            </div>
            <div class="curso-info-item">
                <strong>Fechas:</strong>
                <span>${formatearFecha(curso.fechaInicio)} - ${formatearFecha(curso.fechaFin)}</span>
            </div>
            <div class="curso-info-item">
                <strong>Horario:</strong>
                <span>${curso.horario}</span>
            </div>
            <div class="curso-info-item">
                <strong>Duración:</strong>
                <span>${curso.duracion}</span>
            </div>
            <div class="curso-info-item">
                <strong>Modalidad:</strong>
                <span>${curso.modalidad}</span>
            </div>
        </div>
        <span class="badge-inscritos">👥 ${curso.inscritos} maestros inscritos</span>
        <button class="btn-gestionar" onclick="irADetalleCurso(${curso.id})">
            Gestionar Asistencia y Calificaciones
        </button>
    `;

    return card;
}

// ============================================
// IR A DETALLE DEL CURSO
// ============================================

window.irADetalleCurso = function(cursoId) {
    // Guardar ID del curso en localStorage para la siguiente página
    localStorage.setItem('cursoSeleccionado', cursoId);
    window.location.href = 'curso-detalle-instructor.html';
}

// ============================================
// FORMATEAR FECHA
// ============================================

function formatearFecha(fechaStr) {
    const fecha = new Date(fechaStr + 'T00:00:00');
    const opciones = { 
        day: 'numeric',
        month: 'short'
    };
    return fecha.toLocaleDateString('es-MX', opciones);
}