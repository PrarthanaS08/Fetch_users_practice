let button = document.getElementById("btn");

button.addEventListener("click", function() {
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(data => {
            let output = "";
            data.forEach(user => {
                output += `
                <h3>${user.name}</h3>
                <p>${user.email}</p>
                <p>${user.address.city}</p>
            `;
    
            });
            document.getElementById("users").innerHTML = output;
        })
        .catch(error => {
            console.log("Error:", error);
        });
});