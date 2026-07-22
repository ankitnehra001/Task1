let add=document.getElementById("addbtn");
let task=document.getElementById("taskadd");
let listcontainer=document.getElementById("tasklist");


add.addEventListener("click",function(){
    let t=task.value;
    if(t===""){
        alert("Please enter a valid task!");

    }
    else{
        console.log("task added");
        let newtask=document.createElement("li");
        newtask.innerHTML = t + " <button class='delbtn'>Delete</button>";
        listcontainer.appendChild(newtask);
        

        let del=newtask.querySelector(".delbtn");
        del.addEventListener("click", function(event){

            let clicked=event.target;
            let nearesttask=clicked.closest("li");
            nearesttask.remove();
            console.log("task deleted")
            
        })

        task.value="";
    }
})