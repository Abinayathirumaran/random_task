let search = document.getElementById("searchBox");
let output = document.getElementById("result");

search.addEventListener("keypress", (event) => {
    if (event.key === "Enter" && search.value !== "") {
        output.innerText = "Searching for" + " " + search.value;
    }
})


// for future clarification

// keypress: keypress triggers the event listener
// event: Browser creates an object, event captures the object value from browsers.
//     event = {
//     key: "Enter",
//     type: "keypress",
//     target: input#searchBox
// }