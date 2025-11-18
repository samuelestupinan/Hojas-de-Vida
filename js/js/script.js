/* =========================================================
   EFECTO DE DESPLAZAMIENTO SUAVE ENTRE SECCIONES
========================================================= */

document.querySelectorAll('.cv-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();

        const targetID = btn.getAttribute("href");
        const target = document.querySelector(targetID);

        if (target) {
            target.scrollIntoView({ 
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

/* =========================================================
   EFECTO FADE-IN AL CARGAR LA PÁGINA
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");
});
