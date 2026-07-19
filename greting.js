let button = document.getElementById("btn");

button.onclick = function () {

    let username = document.getElementById("name").value;

    if (username === "") {
        document.getElementById("result").textContent = "Please enter your name";
    } else {
        document.getElementById("result").textContent = "Hello " + username;
    }

};