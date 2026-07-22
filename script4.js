const loadBtn = document.getElementById("loadBtn");
const userList = document.getElementById("userList");
const message = document.getElementById("message");

loadBtn.addEventListener("click", loadUsers);

async function loadUsers() {
    userList.innerHTML = "";
    message.textContent = "Loading...";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch users.");
        }

        const users = await response.json();

        message.textContent = "";

        users.forEach(user => {
            const li = document.createElement("li");

            li.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
                <p><strong>Website:</strong> ${user.website}</p>
            `;

            userList.appendChild(li);
        });

    } catch (error) {
        message.textContent = "Error: Unable to load users.";
        message.style.color = "red";
    }
}