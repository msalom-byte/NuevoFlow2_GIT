import { createNavbar, createContent, createButton } from './components.js';

// Función para cambiar el fondo del navbar
function changeNavbarBackground() {
  const navbar = document.querySelector('#navbar');
  if (navbar) {
    const colors = ['#007bff', '#28a745', '#dc3545', '#ff6f00', '#8b00ff'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    navbar.style.backgroundColor = randomColor;
    navbar.style.transition = 'background-color 0.3s ease';
  }
}

function render(title, text) {
    const app = document.querySelector('#app');
    if (app) {
        // Combinamos los componentes generando el HTML completo de la vista
        const navbarHTML = createNavbar(title);
        const contentHTML = createContent(text);
        const buttonHTML = createButton('Haz clic aquí');

        app.innerHTML = `${navbarHTML}${contentHTML}${buttonHTML}`;
        
        // Agregar evento click al botón
        const button = document.querySelector('#changeNavbarBtn');
        if (button) {
            button.addEventListener('click', changeNavbarBackground);
        }
    }
}
    
function main() {
    const title = 'NuevoFlow SPA';
    const description = 'Bienvenido a la aplicación minimalista generada siguiendo el patrón MVC y componentes funcionales puros. Esta estructura separa la lógica de los componentes de la orquestación de la vista.';

    // Ejecutamos el renderizado inicial
    render(title, description);
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', main);
