
// Javascript by default runs code Line by Line (Synchronous Behavior)

// console.log("First")
// console.log("Second")
// console.log("Third")

// How can Javascript make an API request without blocking entire website while waiting for the server ?
// Operations take time : API requests , Reading files , Database operations on a server , User interactions and events ...
// => Asynchronous Programming/execution

// console.log("First")

// setTimeout schedules a callback function to run later (based on ms delay/timeout). It doesn't make Javascript wait for 2 seconds
// setTimeout(function(){
//     console.log("Second")
// } , 2000)

// console.log("Third")


// console.log("A")

// setTimeout(function(){
//     console.log("B")
// },3000)

// console.log("C")

// setTimeout(function(){
//     console.log("D")
// },1000)

// console.log("E")

// A -> C -> D -> E -> B


// console.log("Start")

// setTimeout(function(){
//     console.log("Timeout")
// } , 5000)

// setTimeout(function(){
//     console.log("Timeout 2")
// } , 2000)

// console.log("End")


// setInterval calls the function at specified intervals (ms)
// setInterval(function(){
//     console.log("Hello")
// },10000)




// Example with setInterval

setInterval(function(){
    var date = new Date()
    document.getElementById("date").innerHTML = date.toLocaleTimeString()
},1000)


// Callbacks

// => A callback is a function passed as an argument to another function to be executed later.

function getUser(callback) {
    setTimeout(function(){
        var user = {
            name : "David",
            age : 25
        }
        callback(user)
    },2000)
}

function displayUser(user) {
    console.log("User " + user.name)
}

getUser(displayUser)

// 1 - getUser() is called
// 2 - A timer is scheduled 
// 3 - After the timer , the user object is created
// 4 - displayUser() is executed with the user object


// The problem ====> Callback Hell
// It is hard to read , maintain and handle errors with nested callbacks
getPerson(function(person){
    getPosts(person.id , function(posts){
        getComments(posts[0].id , function(comments){
            displayComments(comments)
        })
    })
})



// Promises (Core Concept)

// A Promise is an object representing the failure or completion of an asynchronous operation

// Promise states : PENDING (Initial state) | FULFILLED (Operation succeeded) | REJECTED (Operation failed)

// Creating a Promise

var myPromise = new Promise(function (resolve , reject) {
    
    setTimeout(function () {
        var success = true
        if (success) {
            resolve("Operation succeeded")
        } else {
            reject("Something went wrong")
        }
    },2000)
})

// Consuming a Promise