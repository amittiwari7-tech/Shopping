 function showDetail() {
            let product = JSON.parse(localStorage.getItem("product"));

            if (product) {
                let img = document.getElementById('image');

                // SET IMAGE + ZOOM IMAGE
                img.src = product.image;
                img.setAttribute("data-zoom-image", product.image);

                document.getElementById('Category').innerHTML = product.category;
                document.getElementById('pname').innerHTML = product.name;
                document.getElementById('rate').innerHTML = product.rate;
                document.getElementById('detail').innerHTML = product.desc;


                img.onload = function () {


                    $('.zoomContainer').remove();
                    $('#image').removeData('elevateZoom');


                    $("#image").elevateZoom({
                        zoomType: "lens",
                        lensShape: "round",
                        lensSize: 200
                    });
                }
            }
        }

        showDetail();

        let cartValue = document.getElementById('cartValue');

        cartValue.addEventListener('blur', () => {
            let inputVal = cartValue.value
            console.log(inputVal)
            if (inputVal <= 0) {
                cartValue.value = 1
            }
        });


        // add & Show data in Cart

        let cart = document.getElementById('cart')
        let cartContainer = document.querySelector('.cartformcontainer')
        let productDetail = document.querySelector(".productdetail")
        let closeButton = document.getElementById('close')
        let addCart = document.getElementById('addCart')
        let cartItem = document.getElementById('cartitem')
        let cartInfoContainer = document.querySelector(".cartinfocont")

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

        //update cart Item While Click Add to cart

        addCart.addEventListener("click", (e) => {
            let productContainer = e.target.closest(".productpage1");

            let rightElm = productContainer.querySelector(".productpage1right");
            let leftElm = productContainer.querySelector(".productpage1left");

     

            if (e.target.innerText === "Add To Cart") {

                // cart count
                cartItem.innerText = parseInt(cartItem.innerText) + 1;
                addCart.innerText = "Go To Cart";

                let cartItems = JSON.parse(localStorage.getItem("item")) || [];

                let name = rightElm.children[1].innerText;
                let qty = Number(rightElm.children[4].children[0].value);

                let existing = cartItems.find(item => item.productName === name);

                

                if (existing) {
                    existing.qty += qty;   //quantity update
                    console.log('else part run1')
                } else {
                    cartItems.push({
                        productImage: leftElm.children[0].src,
                        productName: name,
                        productRate: rightElm.children[2].innerText,
                        qty: qty
                    });

                    console.log('else part run')
                }

                localStorage.setItem("item", JSON.stringify(cartItems));

                // 🔄 Render Cart
                cartInfoContainer.innerHTML = "";

                cartItems.forEach(element => {
                    let cartData = `
                                    <div class="cartinfo">
                                    <div class="cartinfoleft">
                                        <img src="${element.productImage}">
                                    </div>
                                    <div class="cartinforight">
                                        <p>${element.productName}</p>
                                        <p><span>${element.qty}</span> × ${element.productRate}</p>
                                    </div>
                                    <div class="cartclose">
                                        <i class="fa-solid fa-xmark"></i>
                                    </div>
                                    </div>
                                `;
                    cartInfoContainer.insertAdjacentHTML("beforeend", cartData);
                    updatePrice()
                });

            }
            else if (e.target.innerText === "Go To Cart") {
                cartContainer.classList.toggle("active");
                productDetail.classList.toggle("active");
            }

        });

//update cart if data Store in localStorage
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