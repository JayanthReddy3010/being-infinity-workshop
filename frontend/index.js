var users = [
    {
        "name":"John Dee",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "name":"Jane",
        "gender":"Female",
        "image":"jane.png"
    }
]
var currId = 0;
function toggleUser(){
    currId=(currId+1) % users.length;
    var username=document.getElementById("userName"); 
    var usergender=document.getElementById("userGender"); 
    var userimage=document.getElementById("userImage");
    
    userimage.src = users[currId].image;
    username.innerHTML = users[currId].name;
    usergender.innerHTML = users[currId].gender;
}
function randomUser(){

fetch("https://randomuser.me/api/")
.then ( function ( res) {
return res.json();
})
.then ( function (data) {
var userImage = document.getElementById("userImage");
var userName = document.getElementById("userName");
var userGender = document.getElementById("userGender");

userImage.src = data. results [0].picture.large;
userName.innerHTML = data.results[0].name.first + " "+ data.results [0].name.last;
userGender.innerHTML = data.results[0].gender;
})
.catch(function(err){
console. log(err) ;
})
}