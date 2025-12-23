        let cart = document.getElementById('cart')
        let cartContainer = document.querySelector('.cartformcontainer')
        let productDetail = document.querySelector(".productdetail")
        let closeButton = document.getElementById('close')
        let addCart = document.getElementById('addCart')
        let cartItem = document.getElementById('cartitem')
        let cartInfoContainer = document.querySelector(".cartinfocont")



function inti(){
   
const swiper = new Swiper(".mySwiper", {
  slidesPerView: 5,      
  spaceBetween: 40,     
  slidesPerGroup: 1,     
  loop: true,            
  speed: 300,           

  autoplay: {
    delay: 2000,         
    disableOnInteraction: true,
  },
});


}

inti()


// update cart


function updateCart(){
  let images = document.querySelectorAll('.image');

images.forEach(imgBox => {
  imgBox.addEventListener('dblclick', (e) => {

    let children = e.currentTarget.children;

    let data = {
      image: children[0].src,
      name: children[1].innerHTML,
      category: children[2].innerHTML,
      desc: children[3].innerHTML,
      rate: children[4].innerHTML
    };

    // Store data
    localStorage.setItem("product", JSON.stringify(data));

    // Go to detail page
    window.location.href = "detail.html";
  });
});


}

updateCart()


//call load Cart from detail.js
 function loadCart(){
    let cartItems = JSON.parse(localStorage.getItem("item"));
    let totalValue = cartItems.length
    cartItem.innerText = parseInt(totalValue) ;
    console.log(typeof totalValue)
    if(cartItems){
                     cartItems.forEach(element => {
                    let cartData = `
                                    <div class="cartinfo">
                                    <div class="cartinfoleft">
                                        <img src="${element.productImage}">
                                         <div class="cartinforight">
                                        <p>${element.productName}</p>
                                        <p><span>${element.qty}</span> × <span> ${element.productRate}</span></p>
                                    </div>
                                    </div>
                                   
                                    <div class="cartclose">
                                        <i class="fa-solid fa-xmark"></i>
                                    </div>
                                    </div>
                                `;
                    cartInfoContainer.insertAdjacentHTML("beforeend", cartData);
                });
    }
}

loadCart()


function updatePrice(){
    let cartRates =  document.querySelectorAll('.cartinfoleft');
    
    let sum = 0
    cartRates.forEach(rate =>{
    let itemInfo = rate.querySelector('.cartinforight').children[1];
    let qty = itemInfo.children[0].innerText
     let price = itemInfo.children[1].innerText.split("$")[1]
     let mainPrice = (qty * price)
    sum += parseInt(mainPrice)
    

 })
 
 document.getElementById('grossAmt').innerHTML =`$${sum}`
}

updatePrice()

function showCart() {
            cart.addEventListener('click', () => {

                cartContainer.classList.toggle('active')
                productDetail.classList.toggle('active')
            })
        }
    showCart()

        //close cart
        closeButton.addEventListener('click', () => {
            cartContainer.classList.remove('active')
            productDetail.classList.remove('active')
        })