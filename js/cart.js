// Actualiza o muestra los productos del carrito de compras
function handleAddToCart() {

   //cargamos todos los productos
   const articles = JSON.parse(localStorage.getItem('shoppingCard')) || [];
   //carga la cantidad total de productos
   const counts = JSON.parse(localStorage.getItem('productCount')) || 0;
   ///
   let precioTotal = 0; // Tenia definido el precio total como const por eso era el error
   

   ////////////////////
   const carrito = document.getElementById('item-products');

   if (counts == 0) {
      carrito.innerHTML = '<p>El carrito está vacío</p>';
      return;
   }

   //#################   Armo la tabla
   const tabla = document.createElement('table');

   tabla.classList.add('shoppingTabla');

   //encabezado
   let encabezado = `
            <thead>
               <tr>
                  <th>Cantidad</th>
                  <th>Producto</th>
                  <th>Precio</th>
               </tr>
            </thead>
   `;
   //---Cuerpo
   let cuerpo = '<tbody>';//inicio
   ///-- Itero
   articles.forEach( article => {
      cuerpo += `
         <tr>
            <td>${article.count}</td>
            <td>${article.title}</td>
            <td>$${article.price}</td>
         </tr>
      `
      //acumulo el precio total
      precioTotal += article.price * article.count;
   });
   cuerpo += '</tbody>';//cierre

   //pie o ultimas fila
   let pie = `
            <tfoot>
               <tr>
                  <th colspan="3">Total: $ ${precioTotal.toFixed(2)}</th>
               </tr>
            </tfoot>
   `;

   tabla.innerHTML = encabezado + cuerpo + pie;
   carrito.appendChild(tabla);
}
//////////////////////
////ejecuta la funcion ,en cada evento
//document.addEventListener(...): Le indica al navegador que esté atento a un evento específico dentro de toda la página web (document).
//'DOMContentLoaded': Es el nombre del evento. Se dispara en el momento exacto en que el navegador termina de leer y construir la estructura HTML (el DOM), sin esperar a que terminen de descargarse las imágenes o hojas de estilo pesadas.
document.addEventListener('DOMContentLoaded', () => {
   handleAddToCart();
   clearToCart();
});
//////////////////////

///////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////// vaciar carrito
function clearToCart() {
// 1. Seleccionamos el botón por su clase
const btnVaciar = document.querySelector('#product-button-clear');

// 2. Agregamos el evento click
btnVaciar.addEventListener('click', () => {
    // Reiniciamos las variables en memoria 
    //shoppingCard = []; 
    //countP = 0;

    // Opción A: Eliminar las claves por completo del localStorage (Recomendado)
   localStorage.removeItem('shoppingCard');
   localStorage.removeItem('productCount');
   
   handleAddToCart();
   //seteo en vacio, en el contador de carrito
   document.querySelector('#count').textContent = '';

});

}












