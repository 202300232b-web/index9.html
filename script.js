document.addEventListener("DOMContentLoaded", () => {
    
    // Evento para el botón de reproducción radial en vivo
    const btnLive = document.getElementById("btn-en-vivo");
    if (btnLive) {
        btnLive.addEventListener("click", () => {
            alert("📻 Conectando con los servidores de Audio de Agenda Política... ¡Sintonía Exitosa!");
        });
    }

    // Validación y captura del Formulario de Contacto
    const formContacto = document.getElementById("form-contacto");
    if (formContacto) {
        formContacto.addEventListener("submit", (evento) => {
            evento.preventDefault(); 
            alert("📩 ¡Mensaje enviado con éxito! Nos comunicaremos contigo a la brevedad.");
            formContacto.reset(); 
        });
    }

    // Transición suave corregida (Solo aplica a enlaces internos de la MISMA página)
    const linksInternos = document.querySelectorAll('.menu a[href^="#"]');
    linksInternos.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
});