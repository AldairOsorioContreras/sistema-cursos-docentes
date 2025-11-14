// ============================================
// LOGIN.JS - Sistema de Capacitación Docente
// Validaciones y funcionalidad del login
// ============================================

let activeTab = 'maestros';

// ============================================
// INICIALIZACIÓN
// ============================================

window.addEventListener('DOMContentLoaded', () => {
    switchTab('maestros');
    setupValidations();
    setupFormSubmit();
});

// ============================================
// CAMBIO DE PESTAÑAS
// ============================================

window.switchTab = function(tab) {
    const title = document.getElementById('access-title');
    const tabs = document.querySelectorAll('.tab');
    const tipoAdminContainer = document.getElementById('tipoAdminContainer');
    const tipoAdminSelect = document.getElementById('tipoAdmin');

    tabs.forEach(t => t.classList.remove('active'));

    // Limpiar errores al cambiar de pestaña
    clearAllErrors();

    if (tab === 'maestros') {
        title.textContent = 'Acceso Maestros';
        tabs[0].classList.add('active');
        tipoAdminContainer.style.display = 'none';
        tipoAdminSelect.removeAttribute('required');
        activeTab = 'maestros';
    } else {
        title.textContent = 'Acceso Administrativos';
        tabs[1].classList.add('active');
        tipoAdminContainer.style.display = 'block';
        tipoAdminSelect.setAttribute('required', '');
        activeTab = 'admin';
    }
}

// ============================================
// CONFIGURAR VALIDACIONES EN TIEMPO REAL
// ============================================

function setupValidations() {
    const rfcInput = document.getElementById('rfcInput');
    const passwordInput = document.getElementById('passwordInput');
    const tipoAdminSelect = document.getElementById('tipoAdmin');

    // Validación en tiempo real del RFC
    rfcInput.addEventListener('input', function() {
        // Convertir a mayúsculas automáticamente
        this.value = this.value.toUpperCase();
        
        // Solo permitir letras y números
        this.value = this.value.replace(/[^A-Z0-9]/g, '');
        
        // Limitar a 13 caracteres
        if (this.value.length > 13) {
            this.value = this.value.substring(0, 13);
        }

        validateRFC(false);
    });

    // Validación al perder el foco
    rfcInput.addEventListener('blur', function() {
        validateRFC(true);
    });

    // Validación de contraseña
    passwordInput.addEventListener('input', function() {
        validatePassword(false);
    });

    passwordInput.addEventListener('blur', function() {
        validatePassword(true);
    });

    // Validación tipo de admin
    tipoAdminSelect.addEventListener('change', function() {
        validateTipoAdmin();
    });
}

// ============================================
// VALIDACIÓN DE RFC
// ============================================

function validateRFC(showError) {
    const rfcInput = document.getElementById('rfcInput');
    const rfcError = document.getElementById('rfcError');
    const rfc = rfcInput.value.trim();

    // Limpiar error anterior
    rfcError.classList.remove('show');
    rfcInput.classList.remove('error', 'success');

    if (rfc === '') {
        if (showError) {
            rfcError.textContent = 'El RFC es obligatorio';
            rfcError.classList.add('show');
            rfcInput.classList.add('error');
        }
        return false;
    }

    if (rfc.length < 13) {
        if (showError) {
            rfcError.textContent = `Faltan ${13 - rfc.length} caracteres. El RFC debe tener 13 caracteres`;
            rfcError.classList.add('show');
            rfcInput.classList.add('error');
        }
        return false;
    }

    // Validar formato: 4 letras + 6 números + 3 caracteres alfanuméricos
    const rfcPattern = /^[A-Z]{4}\d{6}[A-Z0-9]{3}$/;
    
    if (!rfcPattern.test(rfc)) {
        rfcError.textContent = 'Formato de RFC inválido. Debe ser: 4 letras + 6 números + 3 caracteres';
        rfcError.classList.add('show');
        rfcInput.classList.add('error');
        return false;
    }

    // RFC válido
    rfcInput.classList.add('success');
    return true;
}

// ============================================
// VALIDACIÓN DE CONTRASEÑA
// ============================================

function validatePassword(showError) {
    const passwordInput = document.getElementById('passwordInput');
    const passwordError = document.getElementById('passwordError');
    const password = passwordInput.value;

    // Limpiar error anterior
    passwordError.classList.remove('show');
    passwordInput.classList.remove('error', 'success');

    if (password === '') {
        if (showError) {
            passwordError.textContent = 'La contraseña es obligatoria';
            passwordError.classList.add('show');
            passwordInput.classList.add('error');
        }
        return false;
    }

    if (password.length < 6) {
        if (showError) {
            passwordError.textContent = `Faltan ${6 - password.length} caracteres. Mínimo 6 caracteres`;
            passwordError.classList.add('show');
            passwordInput.classList.add('error');
        }
        return false;
    }

    // Contraseña válida
    passwordInput.classList.add('success');
    return true;
}

// ============================================
// VALIDACIÓN TIPO DE ADMINISTRATIVO
// ============================================

function validateTipoAdmin() {
    const tipoAdminSelect = document.getElementById('tipoAdmin');
    const tipoAdminError = document.getElementById('tipoAdminError');
    const tipo = tipoAdminSelect.value;

    // Limpiar error anterior
    tipoAdminError.classList.remove('show');
    tipoAdminSelect.classList.remove('error', 'success');

    if (activeTab === 'admin' && tipo === '') {
        tipoAdminError.textContent = 'Debes seleccionar un tipo de administrativo';
        tipoAdminError.classList.add('show');
        tipoAdminSelect.classList.add('error');
        return false;
    }

    if (activeTab === 'admin') {
        tipoAdminSelect.classList.add('success');
    }
    return true;
}

// ============================================
// LIMPIAR ERRORES
// ============================================

function clearAllErrors() {
    const inputs = document.querySelectorAll('input, select');
    const errors = document.querySelectorAll('.error-message');

    inputs.forEach(input => {
        input.classList.remove('error', 'success');
    });

    errors.forEach(error => {
        error.classList.remove('show');
    });
}

// ============================================
// ENVÍO DEL FORMULARIO
// ============================================

function setupFormSubmit() {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Validar todos los campos
        const rfcValid = validateRFC(true);
        const passwordValid = validatePassword(true);
        let tipoAdminValid = true;

        if (activeTab === 'admin') {
            tipoAdminValid = validateTipoAdmin();
        }

        // Si alguna validación falla, detener
        if (!rfcValid || !passwordValid || !tipoAdminValid) {
            alert('Por favor, corrige los errores en el formulario antes de continuar');
            return;
        }

        // Obtener valores
        const rfc = document.getElementById('rfcInput').value.trim();
        const password = document.getElementById('passwordInput').value;

        // Simulación: En producción esto se validaría con el backend
        console.log('Login exitoso:', {
            rfc: rfc,
            tipo: activeTab,
            tipoAdmin: activeTab === 'admin' ? document.getElementById('tipoAdmin').value : null
        });

        // Redirigir según tipo de usuario
        if (activeTab === 'maestros') {
            window.location.href = 'index-maestros.html';
        } else if (activeTab === 'admin') {
            const tipo = document.getElementById('tipoAdmin').value;

            if (tipo === 'desarrollo') {
                window.location.href = 'desarrollo.html';
            } else if (tipo === 'academia') {
                window.location.href = 'academias.html';
            } else if (tipo === 'instructor') {
                window.location.href = 'instructor.html';
            }
        }
    });
}