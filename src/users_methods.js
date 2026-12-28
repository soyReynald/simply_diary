// Login event
document.getElementById("submit_login_").addEventListener("click", function(event) {
        var user_name_ = document.getElementById("username").value;
        var password_ = document.getElementById("password").value;

        const url = "/simply_diary/api/process_login_.php"; // Not being used yet.

        // Encryptating
        const myData = { username: user_name_, password: password_, salt: 720};
        const encrypt_psw = myData.password + myData.salt;
        const myDataTOSend = myData; // We should create the generated cookie to add in here.
        
        console.log(JSON.stringify(myData.username)); 
});
// Creating an user to be retrieve on our database easier as JSON

    
    // event.preventDefault(); // Prevent the default form submission behavior
    
    // // -- division

    // try {
    //     const response = await fetch(url, {
    //             method: 'POST',
    //             headers: {
    //             'Content-Type': 'application/json'
    //         },
    //             body: JSON.stringify(myDataTOSend)  // Convert the JS object to a JSON string
    //         });
        
    //     if (!response.ok) {
    //             throw new Error(`Response status: ${response.status}`);
    //     }
    
    //     const result = await response.json();    
    //     if (result.response == "true") {
    //         alert("User is equal");
    //     }
    // } catch (error) {
    //     console.error(error.message);
    // }
// };

/*
document.getElementById("myForm").addEventListener("click", function(event){
  event.preventDefault();
  document.getElementById("myForm").style.display = "none";
});
*/

		
		// TO SEND the formulary trough HERE.
    
//     function getRandomDigitsCookie(limit) {
//         var cuadratic_increaser_random_variable_ = 0;

//         var counter_to_limit = limit;

//         function getRandomInt(max) {
//         return Math.floor(Math.random() * max);
//         }
        
//         for (var i = 0; i < counter_to_limit; i++) {
//         if (i < counter_to_limit) {
//             var number_random_gotten_ = getRandomInt(50);

//             // Sanguineal SAMPLE (coding context SAMPLE)...
//             if (number_random_gotten_ <= 10 && number_random_gotten_ <= 30){
//             cuadratic_increaser_random_variable_ = number_random_gotten_.toString() + i;
//             }
//             // Melancholic SAMPLE (coding context SAMPLE)...
//             if (number_random_gotten_ <= 20 && number_random_gotten_ <= 35){
//             number_random_gotten_ = getRandomInt(50);
//             cuadratic_increaser_random_variable_ += number_random_gotten_.toString() + i;
//             }
//             // Phlematic SAMPLE (coding context SAMPLE)...
//             if (number_random_gotten_ <= 35 && number_random_gotten_ <= 45){
//             number_random_gotten_ = getRandomInt(50);
//             cuadratic_increaser_random_variable_ += number_random_gotten_.toString() + i;
//             }
//             // Choleric SAMPLE (coding context SAMPLE)...
//             if (number_random_gotten_ <= 0 && number_random_gotten_ <= 15){
//             number_random_gotten_ = getRandomInt(50);
//             cuadratic_increaser_random_variable_ += number_random_gotten_.toString() + i;
//             }
//         }
//         }

//         return cuadratic_increaser_random_variable_;
//     };


//   console.log(getRandomDigitsCookie(1));