function goProducts(){

    document.getElementById("products").scrollIntoView({
        behavior:"smooth"
    });
}

/* CART */

let cart = 0;

function addCart(){

    cart++;

    document.querySelector(".cart-count").innerHTML = cart;
}

/* WISHLIST */

let wishlist = 0;

function addWishlist(){

    wishlist++;

    document.querySelector(".wishlist-count").innerHTML = wishlist;
}