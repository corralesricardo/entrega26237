class MiHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
   <header>
      <a href="../index.html">
         <img src="../assets/img/minilogoBlack.png" alt="Mini Logo principal" loading="lazy" class="logo"><!--  -->
      </a>
         <nav class="menu"><!--class="menu"  -->             
         <ul class="menu-principal"><!--  -->
            <li><button id="theme-toggle" type="button" style="text-align: left;">Modo Claro</button></li>
            <!--<li><a href="../" class="material-symbols-outlined">home</a></li> -->
            <li><a href="../index.html">Inicio</a></li>
            <li><a href="../index.html#productCategory">Categoria de Productos</a></li>
            <li><a href="../#review">Reseña</a></li>
            <li><a href="../pages/contacto.html">Contacto</a></li>
            <li class="shopping-cart">
                <a href="../pages/shopping-cart.html">
                <i class="fa-solid fa-cart-shopping"></i>
                <div class="count"  id="count">9</div>
                </a>
            </li>
         </ul>
      </nav>
   </header>
    `;
  }
}
customElements.define('mi-header', MiHeader);
//////////////////////////////////////////////
class MiFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<footer class="container-review">
    <br><br><br>
    <p>&copy;2026 Mi sitio Web E-commerce. Todos los derechos reservados.</p>
    <p><i class="fa-solid fa-user"></i>Corrales Ricardo - <i class="fa-brands fa-linkedin"></i><a href="https://www.linkedin.com/in/corralesricardo/">www.linkedin.com/in/corralesricardo</a></p>
    <p><i class="fa-solid fa-envelope"></i> corrales.ricardoalejandro@gmail.com</p>
    <p><i class="fa-solid fa-landmark"></i> Talento Tech - Curso Front-End JS</p>
    <p><i class="fa-solid fa-code fa-beat"></i> Version 2.1</p>
</footer>
    `;
  }
}
customElements.define('mi-footer', MiFooter);
//////////////////////////////////////////////