let x = 5; // Global scope

// Function scope
function teste() {
    let x = 10;
    console.log(x); 
}

teste();
console.log(x); // ReferenceError: x is not defined