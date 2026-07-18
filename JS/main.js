let category_nav_list = document.querySelector('.category_nav_list');

// Function show Category List 
function open_categ_list(){
    category_nav_list.classList.toggle('active'); //add and remove class 'active' in css
}

var cart = document.querySelector('.cart');

// Function show Cart List 
function open_close_cart(){
    cart.classList.toggle('active'); //add and remove class 'active' in css
}


