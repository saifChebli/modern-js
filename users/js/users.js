var button = document.getElementById("loadBtn")
var loading = document.getElementById("loading")
var result = document.getElementById("result")



loading.style.display = "none"


button.addEventListener("click" , function () {
    
    loading.style.display = "block"

    fetch("https://jsonplaceholder.typicode.com/users") // fetch method returns a Promise
    .then(function (response) {
        return response.json()
    }).then(function(users) {
        console.log(users)
        // result.textContent = users.length + " users loaded"
        for (let i = 0; i < users.length; i++) {
            // result.innerHTML = "<div><h1> + ' + users[i].name + '  + </h1></div> "
            result.innerHTML += `<h1>${users[i].name}</h1>` // template literals
            
        }
    }).catch(function(error) {
        console.log(error)
    }).finally(function(){
        loading.style.display = "none"
    })

})