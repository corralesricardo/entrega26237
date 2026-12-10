////// boton toggle cambio modo oscuro/claro /////
const btn = document.getElementById('theme-toggle');
const imgHeader = document.querySelector('header img');

// Detecta si estás dentro de la carpeta /pages/ para ajustar la ruta automáticamente
const rutaBase = window.location.pathname.includes('/pages/') ? '..' : '.';

// verifico que el tema estaba guardado
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    btn.textContent = 'Modo Oscuro';
    imgHeader.src = `${rutaBase}/assets/img/minilogoWhite.png`;
} else {
    // Asegura que arranque con el logo correcto si está en modo oscuro
    imgHeader.src = `${rutaBase}/assets/img/minilogoBlack.png`;
}

//  Al hacer clic en el botón, alterna los estilos y el logo
btn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');

    const isLight = document.body.classList.contains('light-mode');
    btn.textContent = isLight ? 'Modo Oscuro' : 'Modo Claro';
    
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    
    // Cambia el logo usando la rutaBase que corresponde a la página actual
    imgHeader.src = isLight 
        ? `${rutaBase}/assets/img/minilogoWhite.png` 
        : `${rutaBase}/assets/img/minilogoBlack.png`;
});
//////////////////////////////////////////////////
















