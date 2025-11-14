// ============================================
// MISCURSOS-MAESTROS.JS - Sistema de Capacitación Docente
// Historial de cursos del maestro
// ============================================

let filtroActual = 'todos';
let cursosMaestro = [];

// ============================================
// INICIALIZACIÓN
// ============================================

window.addEventListener('DOMContentLoaded', () => {
    setupUserMenu();
    setupFiltros();
    cargarMisCursos();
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
// FILTROS
// ============================================

function setupFiltros() {
    const botones = document.querySelectorAll('.filtro-btn');

    botones.forEach(boton => {
        boton.addEventListener('click', () => {
            botones.forEach(b => b.classList.remove('active'));
            boton.classList.add('active');

            filtroActual = boton.dataset.filtro;
            mostrarCursosFiltrados();
        });
    });
}

// ============================================
// CARGAR MIS CURSOS
// ============================================

function cargarMisCursos() {
    // Datos simulados - En producción vendrán del backend
    cursosMaestro = [
        {
            id: 1,
            nombre: 'Inteligencia Artificial en la Educación',
            instructor: 'Dra. Ana Ramírez',
            periodo: 'Ene - Feb 2025',
            fechaInicio: '2025-01-15',
            fechaFin: '2025-01-19',
            estatus: 'proceso',
            asistencia: 85,
            encuestaDisponible: true,
            encuestaRespondida: false,
            calificacion: null
        },
        {
            id: 2,
            nombre: 'Introducción a la Robótica',
            instructor: 'Ing. Juan Pérez',
            periodo: 'Nov - Dic 2024',
            fechaInicio: '2024-11-10',
            fechaFin: '2024-11-14',
            estatus: 'finalizado',
            asistencia: 100,
            encuestaDisponible: false,
            encuestaRespondida: true,
            calificacion: 95,
            aprobado: true
        },
        {
            id: 3,
            nombre: 'Metodologías Ágiles',
            instructor: 'Mtro. Carlos López',
            periodo: 'Oct 2024',
            fechaInicio: '2024-10-15',
            fechaFin: '2024-10-19',
            estatus: 'finalizado',
            asistencia: 70,
            encuestaDisponible: false,
            encuestaRespondida: true,
            calificacion: 75,
            aprobado: true
        }
    ];

    mostrarCursosFiltrados();
}

// ============================================
// MOSTRAR CURSOS FILTRADOS
// ============================================

function mostrarCursosFiltrados() {
    let cursosFiltrados = cursosMaestro;

    if (filtroActual === 'proceso') {
        cursosFiltrados = cursosMaestro.filter(c => c.estatus === 'proceso');
    } else if (filtroActual === 'finalizados') {
        cursosFiltrados = cursosMaestro.filter(c => c.estatus === 'finalizado');
    }

    const tbody = document.getElementById('tablaCursosBody');
    const emptyState = document.getElementById('emptyState');

    if (cursosFiltrados.length === 0) {
        tbody.innerHTML = '';
        emptyState.classList.add('show');
        return;
    }

    emptyState.classList.remove('show');
    tbody.innerHTML = '';

    cursosFiltrados.forEach(curso => {
        const tr = crearFilaCurso(curso);
        tbody.appendChild(tr);
    });
}

// ============================================
// CREAR FILA DE CURSO
// ============================================

function crearFilaCurso(curso) {
    const tr = document.createElement('tr');

    const estatusBadge = curso.estatus === 'proceso' ? 
        '<span class="badge proceso">En Proceso</span>' :
        '<span class="badge finalizado">Finalizado</span>';

    const asistenciaClass = curso.asistencia >= 80 ? 'alta' : 
                           curso.asistencia >= 60 ? 'media' : 'baja';

    let accionesHTML = '';
    
    if (curso.encuestaDisponible && !curso.encuestaRespondida) {
        accionesHTML = `
            <button class="btn-encuesta" onclick="abrirEncuesta(${curso.id})">
                Realizar Encuesta
            </button>
        `;
    } else if (curso.encuestaRespondida) {
        accionesHTML = `
            <button class="btn-encuesta" disabled>
                ✓ Encuesta Completada
            </button>
        `;
    } else {
        accionesHTML = `
            <button class="btn-encuesta" disabled>
                Sin encuesta disponible
            </button>
        `;
    }

    tr.innerHTML = `
        <td>${curso.periodo}</td>
        <td><strong>${curso.nombre}</strong></td>
        <td>${curso.instructor}</td>
        <td>${estatusBadge}</td>
        <td>
            <span class="asistencia-porcentaje ${asistenciaClass}">
                ${curso.asistencia}%
            </span>
        </td>
        <td>${accionesHTML}</td>
    `;

    return tr;
}

// ============================================
// ABRIR ENCUESTA
// ============================================

window.abrirEncuesta = function(cursoId) {
    const curso = cursosMaestro.find(c => c.id === cursoId);

    if (!curso) return;

    if (curso.encuestaRespondida) {
        alert('Ya has respondido la encuesta para este curso');
        return;
    }

    const modalBody = document.getElementById('modalEncuestaBody');
    modalBody.innerHTML = crearFormularioEncuesta(curso);

    const modal = document.getElementById('modalEncuesta');
    modal.classList.add('active');
}

// ============================================
// CREAR FORMULARIO DE ENCUESTA
// ============================================

function crearFormularioEncuesta(curso) {
    return `
        <div class="encuesta-info">
            <p><strong>Curso:</strong> ${curso.nombre}</p>
            <p><strong>Instructor:</strong> ${curso.instructor}</p>
            <p><strong>Periodo:</strong> ${curso.periodo}</p>
        </div>

        <form id="formEncuesta" onsubmit="enviarEncuesta(event, ${curso.id})">
            <div class="pregunta-container">
                <div class="pregunta-titulo">
                    1. ¿Cómo calificarías el contenido del curso?
                </div>
                <div class="opciones-container">
                    <div class="opcion-radio">
                        <input type="radio" id="p1_excelente" name="pregunta1" value="excelente" required>
                        <label for="p1_excelente">Excelente</label>
                    </div>
                    <div class="opcion-radio">
                        <input type="radio" id="p1_bueno" name="pregunta1" value="bueno">
                        <label for="p1_bueno">Bueno</label>
                    </div>
                    <div class="opcion-radio">
                        <input type="radio" id="p1_regular" name="pregunta1" value="regular">
                        <label for="p1_regular">Regular</label>
                    </div>
                    <div class="opcion-radio">
                        <input type="radio" id="p1_malo" name="pregunta1" value="malo">
                        <label for="p1_malo">Malo</label>
                    </div>
                </div>
            </div>

            <div class="pregunta-container">
                <div class="pregunta-titulo">
                    2. ¿El instructor dominaba el tema?
                </div>
                <div class="opciones-container">
                    <div class="opcion-radio">
                        <input type="radio" id="p2_si" name="pregunta2" value="si" required>
                        <label for="p2_si">Totalmente de acuerdo</label>
                    </div>
                    <div class="opcion-radio">
                        <input type="radio" id="p2_parcial" name="pregunta2" value="parcial">
                        <label for="p2_parcial">De acuerdo</label>
                    </div>
                    <div class="opcion-radio">
                        <input type="radio" id="p2_neutral" name="pregunta2" value="neutral">
                        <label for="p2_neutral">Neutral</label>
                    </div>
                    <div class="opcion-radio">
                        <input type="radio" id="p2_no" name="pregunta2" value="no">
                        <label for="p2_no">En desacuerdo</label>
                    </div>
                </div>
            </div>

            <div class="pregunta-container">
                <div class="pregunta-titulo">
                    3. Comentarios adicionales (opcional)
                </div>
                <textarea class="textarea-respuesta" name="comentarios" 
                         placeholder="Escribe tus comentarios aquí..."></textarea>
            </div>

            <button type="submit" class="btn-enviar-encuesta">
                Enviar Encuesta
            </button>
        </form>
    `;
}

// ============================================
// ENVIAR ENCUESTA
// ============================================

window.enviarEncuesta = function(event, cursoId) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const respuestas = {
        cursoId: cursoId,
        pregunta1: formData.get('pregunta1'),
        pregunta2: formData.get('pregunta2'),
        comentarios: formData.get('comentarios')
    };

    console.log('Respuestas de encuesta:', respuestas);

    // Aquí iría la lógica con el backend

    // Marcar como respondida
    const curso = cursosMaestro.find(c => c.id === cursoId);
    if (curso) {
        curso.encuestaRespondida = true;
    }

    alert('¡Gracias por completar la encuesta!');
    
    const modal = document.getElementById('modalEncuesta');
    modal.classList.remove('active');

    // Recargar cursos
    mostrarCursosFiltrados();
}

// ============================================
// CERRAR MODAL
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const closeModalBtn = document.getElementById('closeModalEncuesta');
    const modal = document.getElementById('modalEncuesta');

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});