const products = [
    "Laptop",
    "Keyboard",
    "Mouse",
    "Monitor",
    "Headphones",
    "Speaker",
    "Mobile",
    "Tablet",
    "Camera",
    "Printer"
];

const searchInput= document.getElementById("searchInput");
const productList= document.getElementById("productList");

function displayProducts(productArray){
    productList.innerHTML= "";
    if(productArray.length===0){
        const li=document.createElement("li");
        li.textContent= "No product";
        productList.appendChild(li);
        return;
    }

    productArray.forEach(funtion(product){
        const li = document.createElement("li");
        li.textContent= product;
        productList.appendChild(li);

    });
}

displayProducts(products);

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(function(product){

        return product.toLowerCase().includes(searchText);

    });

    displayProducts(filteredProducts);

});