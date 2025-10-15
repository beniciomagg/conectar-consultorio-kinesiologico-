// Smooth scrolling para los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Función para scroll a sección específica
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Manejo del formulario de turnos
document.getElementById('turnoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validación básica
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const servicio = document.getElementById('servicio').value;
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;
    
    if (!nombre || !email || !telefono || !servicio || !fecha || !hora) {
        alert('Por favor, complete todos los campos obligatorios (*)');
        return;
    }
    
    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, ingrese un email válido');
        return;
    }
    
    // Validación de fecha (no permitir fechas pasadas)
    const hoy = new Date().toISOString().split('T')[0];
    if (fecha < hoy) {
        alert('Por favor, seleccione una fecha futura');
        return;
    }
    
    // Simulación de envío exitoso
    const datosTurno = {
        nombre,
        email,
        telefono,
        servicio,
        fecha,
        hora,
        mensaje: document.getElementById('mensaje').value
    };
    
    console.log('Datos del turno:', datosTurno);
    
    // Mostrar mensaje de éxito
    alert('¡Turno solicitado exitosamente! Nos contactaremos con usted para confirmar la reserva.');
    
    // Limpiar formulario
    this.reset();
});

// Configurar fecha mínima en el input de fecha
document.getElementById('fecha').min = new Date().toISOString().split('T')[0];

// Efecto de scroll en el navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(44, 62, 80, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#2c3e50';
        navbar.style.backdropFilter = 'none';
    }
});

// Animación de aparición de elementos al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animación
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.servicio-card, .turno-form, .turno-info, .contacto-info, .mapa');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
// Configurar envío a WhatsApp
document.getElementById('turnoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validación básica
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const servicio = document.getElementById('servicio').value;
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;
    const mensaje = document.getElementById('mensaje').value;
    
    if (!nombre || !email || !telefono || !servicio || !fecha || !hora) {
        alert('Por favor, complete todos los campos obligatorios (*)');
        return;
    }
    
    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, ingrese un email válido');
        return;
    }
    
    // Validación de fecha (no permitir fechas pasadas)
    const hoy = new Date().toISOString().split('T')[0];
    if (fecha < hoy) {
        alert('Por favor, seleccione una fecha futura');
        return;
    }
    
    // Crear mensaje para WhatsApp
    const texto = crearMensajeWhatsApp(nombre, email, telefono, servicio, fecha, hora, mensaje);
    
    // Número de WhatsApp (CAMBIA ESTE NÚMERO POR EL TUYO)
    const numeroWhatsApp = "5493407403549"; // Ejemplo: +54 9 11 1234-5678
    
    // Codificar el mensaje para URL
    const mensajeCodificado = encodeURIComponent(texto);
    
    // Crear URL de WhatsApp
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;
    
    // Abrir WhatsApp
    window.open(urlWhatsApp, '_blank');
    
    // Mostrar confirmación
    alert('Se abrirá WhatsApp para que envíe el turno. Por favor, complete el envío del mensaje.');
    
    // Opcional: Limpiar formulario después de 2 segundos
    setTimeout(() => {
        this.reset();
    }, 2000);
});

// Función para crear el mensaje de WhatsApp
function crearMensajeWhatsApp(nombre, email, telefono, servicio, fecha, hora, mensajeAdicional) {
    // Mapear códigos de servicio a nombres completos
    const servicios = {
        'ortopedica': 'Rehabilitación Ortopédica',
        'respiratoria': 'Kinesiología Respiratoria',
        'deportiva': 'Rehabilitación Deportiva',
        'dolor': 'Terapia del Dolor',
        'consulta': 'Consulta General'
    };
    
    const nombreServicio = servicios[servicio] || servicio;
    
    // Formatear fecha para mejor legibilidad
    const fechaFormateada = new Date(fecha).toLocaleDateString('es-AR');
    
    let mensaje = `¡Hola! Solicito un turno en el consultorio:\n\n`;
    mensaje += `*Nombre:* ${nombre}\n`;
    mensaje += `*Email:* ${email}\n`;
    mensaje += `*Teléfono:* ${telefono}\n`;
    mensaje += `*Servicio:* ${nombreServicio}\n`;
    mensaje += `*Fecha preferida:* ${fechaFormateada}\n`;
    mensaje += `*Horario preferido:* ${hora}\n`;
    
    if (mensajeAdicional) {
        mensaje += `*Mensaje adicional:* ${mensajeAdicional}\n`;
    }
    
    mensaje += `\nPor favor, confirmar disponibilidad. ¡Gracias!`;
    
    return mensaje;
}

// Configurar fecha mínima en el input de fecha
document.getElementById('fecha').min = new Date().toISOString().split('T')[0];

// El resto del código (scroll, animaciones, etc.) se mantiene igual...
// Configurar envío a WhatsApp y Email
document.getElementById('turnoForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Validación básica
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const servicio = document.getElementById('servicio').value;
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;
    const mensaje = document.getElementById('mensaje').value;
    
    if (!nombre || !email || !telefono || !servicio || !fecha || !hora) {
        alert('Por favor, complete todos los campos obligatorios (*)');
        return;
    }
    
    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, ingrese un email válido');
        return;
    }
    
    // Validación de fecha (no permitir fechas pasadas)
    const hoy = new Date().toISOString().split('T')[0];
    if (fecha < hoy) {
        alert('Por favor, seleccione una fecha futura');
        return;
    }
    
    // Actualizar campo hidden del email
    document.getElementById('emailHidden').value = email;
    
    // Mostrar loading
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;
    
    try {
        // PRIMERO: Enviar a Formspree (Email)
        const formData = new FormData(this);
        
        const emailResponse = await fetch(this.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (!emailResponse.ok) {
            throw new Error('Error en el envío del email');
        }
        
        // SEGUNDO: Preparar y enviar a WhatsApp
        const textoWhatsApp = crearMensajeWhatsApp(nombre, email, telefono, servicio, fecha, hora, mensaje);
        
        // Número de WhatsApp (CAMBIA ESTE NÚMERO POR EL TUYO)
        const numeroWhatsApp = "5491112345678"; // Ejemplo: +54 9 11 1234-5678
        
        // Codificar el mensaje para URL
        const mensajeCodificado = encodeURIComponent(textoWhatsApp);
        
        // Crear URL de WhatsApp
        const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;
        
        // Mostrar confirmación
        alert('¡Turno enviado exitosamente! Se abrirá WhatsApp para confirmar.');
        
        // Abrir WhatsApp después de un breve delay
        setTimeout(() => {
            window.open(urlWhatsApp, '_blank');
        }, 1000);
        
        // Limpiar formulario
        this.reset();
        
    } catch (error) {
        console.error('Error:', error);
        
        // Si falla el email, al menos intentar WhatsApp
        const textoWhatsApp = crearMensajeWhatsApp(nombre, email, telefono, servicio, fecha, hora, mensaje);
        const numeroWhatsApp = "5491112345678";
        const mensajeCodificado = encodeURIComponent(textoWhatsApp);
        const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;
        
        alert('El turno se envió por WhatsApp, pero hubo un error con el email. Por favor, contáctenos también por teléfono.');
        
        window.open(urlWhatsApp, '_blank');
        
    } finally {
        // Restaurar botón
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

// Función para crear el mensaje de WhatsApp
function crearMensajeWhatsApp(nombre, email, telefono, servicio, fecha, hora, mensajeAdicional) {
    // Mapear códigos de servicio a nombres completos
    const servicios = {
        'ortopedica': 'Rehabilitación Ortopédica',
        'respiratoria': 'Kinesiología Respiratoria',
        'deportiva': 'Rehabilitación Deportiva',
        'dolor': 'Terapia del Dolor',
        'consulta': 'Consulta General'
    };
    
    const nombreServicio = servicios[servicio] || servicio;
    
    // Formatear fecha para mejor legibilidad
    const fechaFormateada = new Date(fecha).toLocaleDateString('es-AR');
    
    let mensaje = `¡Hola! Solicito un turno en el consultorio:\n\n`;
    mensaje += `*Nombre:* ${nombre}\n`;
    mensaje += `*Email:* ${email}\n`;
    mensaje += `*Teléfono:* ${telefono}\n`;
    mensaje += `*Servicio:* ${nombreServicio}\n`;
    mensaje += `*Fecha preferida:* ${fechaFormateada}\n`;
    mensaje += `*Horario preferido:* ${hora}\n`;
    
    if (mensajeAdicional) {
        mensaje += `*Mensaje adicional:* ${mensajeAdicional}\n`;
    }
    
    mensaje += `\nPor favor, confirmar disponibilidad. ¡Gracias!`;
    
    return mensaje;
}

// Configurar fecha mínima en el input de fecha
document.getElementById('fecha').min = new Date().toISOString().split('T')[0];

// El resto del código (scroll, animaciones, etc.) se mantiene igual...