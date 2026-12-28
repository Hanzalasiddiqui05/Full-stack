function checkname() {
    const name = document.getElementById("fullName").value.trim();
    const result = document.getElementById("result");
    const letter = "abcdefghijklmnopqrstuvwxyz";

    if(isvalid){
        result.innerText = "valid";
        result.style.color = "green";
    }

    else{
        result.innerText =" "
    }
}