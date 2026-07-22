function showDetails() {

    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let course = document.getElementById("course").value.trim();

    if (name === "" || age === "" || course === "") {
        alert("Please fill all fields.");
        return;
    }

    document.getElementById("displayName").innerHTML = "<strong>Name:</strong> " + name;
    document.getElementById("displayAge").innerHTML = "<strong>Age:</strong> " + age;
    document.getElementById("displayCourse").innerHTML = "<strong>Course:</strong> " + course;

    document.getElementById("studentCard").style.display = "block";

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}