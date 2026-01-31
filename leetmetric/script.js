document.addEventListener("DOMContentLoaded", function () {

    const userInput = document.getElementById("user-name");

    const searchButton = document.getElementById("search-btn");
    searchButton.addEventListener("click", function () {
        const userinput = userInput.value;

        console.log("entered username:", userinput);
        if (validateuserName(userinput)) {
            getData(userinput);
        }
    })


    function validateuserName(userinput) {
        if (userinput.trim() === "") {
            alert("Username should not be empty");
            return false;
        }
        const regex = /^[a-zA-Z0-9_]+$/;
        const matchingcheck = regex.test(userinput);
        if (!matchingcheck) {
            alert("invalid username");
        }
        return matchingcheck;
    }

    async function getData(userinput) {
       
       try{ 
        
        searchButton.textContent="SEARCHING!...";
        
           searchButton.disabled = true;
        let response = await fetch(`https://alfa-leetcode-api.onrender.com/${userinput}/profile`);

        if(!response.ok){
            console.log("error:",response.status);
            return;
      
    }
        let data = await response.json();
        console.log(data);
        
}
catch(error){
    console.log("error:",error);
}
finally {
    setTimeout(()=>{
    searchButton.disabled=false;
    //button is enabled after 3 sec  as well as text to search as previously it was. 
    searchButton.innerText="Search";},4000);
}
userInput.value="";
// empty so that i dont have to refresh evry time to clear the enter the username.
    }
})
