let prodlist=document.getElementById("unolist");
let box=document.getElementById("searchbox");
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


products.forEach(product=>{
  let newitem=document.createElement("li");
  newitem.innerText=product;
  prodlist.appendChild(newitem);
})

box.addEventListener("input", function(){
  prodlist.innerHTML="";
  let query=event.target.value;
  let matchcount=0;
  products.forEach(product=>{
    let prodlower=product.toLowerCase();
    if(prodlower.includes(query)){
      let newitem=document.createElement("li");
      newitem.innerText=product;
      prodlist.append(newitem);

      matchcount++;
    }

  });

  if(matchcount===0){
    let nomatch=document.createElement("li");
    nomatch.innerText="No products found";
    prodlist.append(nomatch);
  }
})