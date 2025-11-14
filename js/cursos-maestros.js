// ============================================
// CURSOS-MAESTROS.JS - Sistema de Capacitación Docente
// Página de cursos disponibles
// ============================================

let semanaActual = 1;
let cursosInscritos = {
    semana1: null,
    semana2: null
};

// ============================================
// INICIALIZACIÓN
// ============================================

window.addEventListener('DOMContentLoaded', () => {
    setupUserMenu();
    setupSemanaBotones();
    cargarCursos(1);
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
// BOTONES DE SEMANA
// ============================================

function setupSemanaBotones() {
    const botones = document.querySelectorAll('.semana-btn');

    botones.forEach(boton => {
        boton.addEventListener('click', () => {
            // Remover active de todos
            botones.forEach(b => b.classList.remove('active'));
            // Agregar active al clickeado
            boton.classList.add('active');

            const semana = parseInt(boton.dataset.semana);
            semanaActual = semana;
            cargarCursos(semana);
        });
    });
}

// ============================================
// CARGAR CURSOS
// ============================================

function cargarCursos(semana) {
    // Datos simulados - En producción vendrán del backend
    const cursosDisponibles = {
        1: [ // Semana 1
            {
                id: 1,
                nombre: 'Inteligencia Artificial en la Educación',
                descripcion: 'Aprende sobre IA y sus aplicaciones actuales en el ámbito educativo.',
                instructor: 'Dra. Ana Ramírez',
                fechaInicio: '2025-01-15',
                fechaFin: '2025-01-19',
                horario: '16:00 - 20:00',
                modalidad: 'Presencial',
                salon: 'B-202',
                edificio: 'Edificio de Innovación',
                horas: 30,
                cupoDisponible: 5,
                cupoTotal: 30,
                semana: 1
            },
            {
                id: 2,
                nombre: 'Introducción a la Robótica',
                descripcion: 'Fundamentos de la robótica moderna y su aplicación en la educación técnica.',
                instructor: 'Ing. Juan Pérez',
                fechaInicio: '2025-01-15',
                fechaFin: '2025-01-19',
                horario: '09:00 - 13:00',
                modalidad: 'Presencial',
                salon: 'A-101',
                edificio: 'Edificio Principal',
                horas: 30,
                cupoDisponible: 15,
                cupoTotal: 25,
                semana: 1
            }
        ],
        2: [ // Semana 2
            {
                id: 3,
                nombre: 'Metodologías Ágiles para Docentes',
                descripcion: 'Implementación de metodologías ágiles en la gestión educativa.',
                instructor: 'Mtro. Carlos López',
                fechaInicio: '2025-01-22',
                fechaFin: '2025-01-26',
                horario: '14:00 - 18:00',
                modalidad: 'Mixto',
                salon: 'C-305',
                edificio: 'Centro de Cómputo',
                horas: 30,
                cupoDisponible: 20,
                cupoTotal: 30,
                semana: 2
            }
        ]
    };

    const cursos = cursosDisponibles[semana] || [];
    const container = document.getElementById('cursosContainer');
    const emptyState = document.getElementById('emptyState');

    if (cursos.length === 0) {
        container.innerHTML = '';
        emptyState.classList.add('show');
        return;
    }

    emptyState.classList.remove('show');
    container.innerHTML = '';

    cursos.forEach(curso => {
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

    const yaInscrito = (curso.semana === 1 && cursosInscritos.semana1) || 
                       (curso.semana === 2 && cursosInscritos.semana2);
    
    const btnRegistrarDisabled = yaInscrito || curso.cupoDisponible === 0;
    const btnRegistrarText = yaInscrito ? 'Ya inscrito en esta semana' : 
                             curso.cupoDisponible === 0 ? 'Sin cupo' : 'Registrarse';

    card.innerHTML = `
        <h3>${curso.nombre}</h3>
        <p>${curso.descripcion}</p>
        <div class="curso-info">
            <p><strong>Instructor:</strong> ${curso.instructor}</p>
            <p><strong>Fecha:</strong> ${formatearFecha(curso.fechaInicio)} al ${formatearFecha(curso.fechaFin)}</p>
            <p><strong>Horario:</strong> ${curso.horario}</p>
            <p><strong>Modalidad:</strong> ${curso.modalidad}</p>
            <span class="badge-cupo">Cupo disponible: ${curso.cupoDisponible}/${curso.cupoTotal}</span>
        </div>
        <div class="curso-actions">
            <button class="btn-detalle" onclick="verDetalle(${curso.id})">Ver Detalles</button>
            <button class="btn-registrar" 
                    onclick="registrarseEnCurso(${curso.id}, ${curso.semana})" 
                    ${btnRegistrarDisabled ? 'disabled' : ''}>
                ${btnRegistrarText}
            </button>
        </div>
    `;

    return card;
}

// ============================================
// VER DETALLE DEL CURSO
// ============================================

window.verDetalle = function(cursoId) {
    // Por ahora usar datos simulados
    const cursos = [
        {
            id: 1,
            nombre: 'Inteligencia Artificial en la Educación',
            descripcion: 'Aprende sobre IA y sus aplicaciones actuales en el ámbito educativo.',
            objetivo: 'Capacitar a los docentes en el uso de herramientas de IA para mejorar el proceso de enseñanza-aprendizaje.',
            instructor: 'Dra. Ana Ramírez',
            fechaInicio: '2025-01-15',
            fechaFin: '2025-01-19',
            horario: '16:00 - 20:00',
            modalidad: 'Presencial',
            salon: 'B-202',
            edificio: 'Edificio de Innovación',
            horas: 30,
            requisitos: 'Conocimientos básicos de computación',
            materiales: 'Laptop personal',
            semana: 1
        },
        {
            id: 2,
            nombre: 'Introducción a la Robótica',
            descripcion: 'Fundamentos de la robótica moderna.',
            objetivo: 'Introducir a los docentes en los conceptos básicos de robótica educativa.',
            instructor: 'Ing. Juan Pérez',
            fechaInicio: '2025-01-15',
            fechaFin: '2025-01-19',
            horario: '09:00 - 13:00',
            modalidad: 'Presencial',
            salon: 'A-101',
            edificio: 'Edificio Principal',
            horas: 30,
            requisitos: 'Ninguno',
            materiales: 'Material incluido',
            semana: 1
        },
        {
            id: 3,
            nombre: 'Metodologías Ágiles para Docentes',
            descripcion: 'Implementación de metodologías ágiles.',
            objetivo: 'Aplicar metodologías ágiles en la gestión de proyectos educativos.',
            instructor: 'Mtro. Carlos López',
            fechaInicio: '2025-01-22',
            fechaFin: '2025-01-26',
            horario: '14:00 - 18:00',
            modalidad: 'Mixto',
            salon: 'C-305',
            edificio: 'Centro de Cómputo',
            horas: 30,
            requisitos: 'Interés en metodologías innovadoras',
            materiales: 'Acceso a internet',
            semana: 2
        }
    ];

    const curso = cursos.find(c => c.id === cursoId);

    if (!curso) {
        mostrarAlerta('Curso no encontrado', 'error');
        return;
    }

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="detalle-item">
            <label>Nombre del Curso:</label>
            <p>${curso.nombre}</p>
        </div>
        <div class="detalle-item">
            <label>Descripción:</label>
            <p>${curso.descripcion}</p>
        </div>
        <div class="detalle-item">
            <label>Objetivo:</label>
            <p>${curso.objetivo}</p>
        </div>
        <div class="detalle-item">
            <label>Instructor:</label>
            <p>${curso.instructor}</p>
        </div>
        <div class="detalle-item">
            <label>Fechas:</label>
            <p>Del ${formatearFecha(curso.fechaInicio)} al ${formatearFecha(curso.fechaFin)}</p>
        </div>
        <div class="detalle-item">
            <label>Horario:</label>
            <p>${curso.horario}</p>
        </div>
        <div class="detalle-item">
            <label>Modalidad:</label>
            <p>${curso.modalidad}</p>
        </div>
        <div class="detalle-item">
            <label>Ubicación:</label>
            <p>${curso.salon}, ${curso.edificio}</p>
        </div>
        <div class="detalle-item">
            <label>Número de Horas:</label>
            <p>${curso.horas} horas</p>
        </div>
        <div class="detalle-item">
            <label>Requisitos:</label>
            <p>${curso.requisitos}</p>
        </div>
        <div class="detalle-item">
            <label>Materiales:</label>
            <p>${curso.materiales}</p>
        </div>
    `;

    const modal = document.getElementById('modalDetalle');
    modal.classList.add('active');
}

// ============================================
// REGISTRARSE EN CURSO
// ============================================

window.registrarseEnCurso = function(cursoId, semana) {
    if (confirm('¿Deseas inscribirte a este curso?')) {
        // Aquí iría la lógica con el backend
        
        // Marcar como inscrito
        if (semana === 1) {
            cursosInscritos.semana1 = cursoId;
        } else {
            cursosInscritos.semana2 = cursoId;
        }

        mostrarAlerta('¡Inscripción exitosa! Puedes ver tus cursos en "Mis Cursos"', 'success');
        
        // Recargar cursos para actualizar botones
        cargarCursos(semanaActual);
    }
}

// ============================================
// CERRAR MODAL
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const closeModalBtn = document.getElementById('closeModal');
    const modal = document.getElementById('modalDetalle');

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    // Cerrar al hacer clic fuera del modal
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});

// ============================================
// ALERTAS
// ============================================

function mostrarAlerta(mensaje, tipo) {
    const container = document.getElementById('alertContainer');
    const alerta = document.createElement('div');
    alerta.className = `alert alert-${tipo}`;
    alerta.textContent = mensaje;
    
    container.innerHTML = '';
    container.appendChild(alerta);

    setTimeout(() => {
        alerta.remove();
    }, 5000);
}

// ============================================
// FORMATEAR FECHA
// ============================================

function formatearFecha(fechaStr) {
    const fecha = new Date(fechaStr + 'T00:00:00');
    const opciones = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    };
    return fecha.toLocaleDateString('es-MX', opciones);
}