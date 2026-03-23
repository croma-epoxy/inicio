// Esperar a que toda la página cargue
window.addEventListener('load', () => {
    // Remover preloader
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => preloader.style.display = 'none', 500);
});

// Cambiar Navbar al hacer scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Efecto de Movimiento Parallax con el Mouse (Suave)
document.addEventListener('mousemove', (e) => {
    // Solo en escritorio
    if (window.innerWidth < 1024) return;

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // Mover sutilmente los blobs de fondo
    const blobs = document.querySelectorAll('.liquid-blob');
    blobs.forEach((blob, index) => {
        const speed = (index + 1) * 0.02;
        const x = (window.innerWidth - mouseX * speed) / 100;
        const y = (window.innerHeight - mouseY * speed) / 100;
        blob.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Animación al hacer Scroll (Intersection Observer)
const revealElements = document.querySelectorAll('.scroller-reveal');

const options = {
    threshold: 0.1, // Al menos 10% del elemento visible
    rootMargin: "0px 0px -100px 0px" // Dispara un poco antes
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('scrolled-in');
            observer.unobserve(entry.target); // Dejar de observar una vez animado
        }
    });
}, options);

revealElements.forEach(element => {
    // Añadir clase inicial de CSS para la animación
    element.style.opacity = '0';
    element.style.transform = 'translateY(50px)';
    element.style.transition = '1s cubic-bezier(0.23, 1, 0.32, 1)';
    observer.observe(element);
});

// Añadir clase CSS dinámicamente para la animación de scroll
const style = document.createElement('style');
style.innerHTML = `
    .scrolled-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);


// Mensaje de éxito en el formulario (Simulación)
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('¡Gracias! Tu solicitud para Croma Epoxy ha sido enviada. Nos pondremos en contacto pronto para cotizar tu proyecto.');
});