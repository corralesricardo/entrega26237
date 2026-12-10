
//variable local storage del carrito: obtengo lo que hay si no existe cargo vacio([])
const shoppingCard = JSON.parse(localStorage.getItem('shoppingCard')) || [];

//console.log("////all shoppingCard::")
//console.log(shoppingCard);
//console.log("/////////////////")
/////////////////////////

//obtengo ,si no existe lo seteo en cero, del local storage el contador de CARRITO
const productCount = JSON.parse(localStorage.getItem('productCount')) || 0;
//parseo que viene de un char ,lo paso a int
let countP = parseInt(productCount);

function updateCount() {
//para que no muestre un cero en el carrito,si es cero le pone NULL
//countP !== 0 ? document.querySelector('#count').textContent = countP : null;
//La diferencia una busca por clase .count y la otra por ID #count.
//countP !== 0 ? document.querySelector('.count').textContent = countP : null;//funciona por que solo lo usoi en usna sola linea el count css
document.querySelector('#count').textContent = countP !== 0 ? countP : '';
}

updateCount();



////////////////////////// Agregar carrito
//saco los productos de html donde se uso la clase 'product-card'
const cardArticles = document.querySelectorAll('.product-card');

cardArticles.forEach( product => {//recorro
    //console.log(product);

   const btnAdd = product.querySelector('.product-button');//?

   product.addEventListener('click', () => {//escucha activa,click 
      
      const productTitle = product.querySelector('.product-title').textContent;
      const productPrice = product.querySelector('.product-price span:last-child').textContent;

      const productData = {//armo en formato json ,sumo count
         title: productTitle,
         price: productPrice,
         count: 1
      };

      const existingItem = shoppingCard.find(item => item.title === productData.title);
      
      if (existingItem) {//como ya existe le sumo uno
         existingItem.count += 1;
      }
      else {
         shoppingCard.push(productData);//guardo el nuevo producto para que se sume al carrito
      }
      
      countP += 1;//sumo para el contador total de producto
      updateCount();
      //console.log("############ cada click")
      //console.log(shoppingCard);
      //console.log("############")


      //guardo en el localstorage...
      localStorage.setItem('shoppingCard', JSON.stringify(shoppingCard));
      localStorage.setItem('productCount', JSON.stringify(countP));
   });


});
/////////////////////////////////////////////////////////////////////////