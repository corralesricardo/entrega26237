  ////// boton toogle cambio modo oscuro/claro /////
  const btn = document.getElementById('theme-toggle');
  const imgHeader = document.querySelector('header img');

  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    btn.textContent = 'Modo Oscuro';

    imgHeader.src = '../assets/img/minilogoWhite.png';
  }

  btn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');// togle -> añade la clase si no existía previamente o elimina la clase si existía previamente.

    const isLight = document.body.classList.contains('light-mode');//Con el método .classList.contains() podemos comprobar si existe una clase en un elemento HTML, ya que nos devuelve un  indicandonos si está presente o no
    btn.textContent = isLight ? 'Modo Oscuro' : 'Modo Claro';
    
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    
    // cambio minilogoBlack   
    imgHeader.src = '../assets/img/minilogoWhite.png'
    isLight ? imgHeader.src = '../assets/img/minilogoWhite.png' : imgHeader.src = '../assets/img/minilogoBlack.png';

  });
///////////////////////
















