var users=[
    {
        "name": "john Doe",
        "gender":"male",
        "image":"john.png",
    },
    {
        "name": "jane Doe",
        "gender":"Female",
        "image":"jane.png",

    }

]
var curid=0;
function toggleuser() {
    curid=1-curid;
    var username=document.getElementById("user-name");
    var usergender=document.getElementById("user-gender");
    var userimage=document.getElementById("user-image");
    username.innerHTML=users[curid].name;
    usergender.innerHTML=users[curid].gender;
    userimage.src=users[curid].image;
}
function randomuser(){
    fetch("https://randomuser.me/api/")
        .then(function(res){
            return res.json();  
        })
        .then(function (data){
            var username = document.getElementById("user-name");
            var usergender = document.getElementById("user-gender");
            var userimage = document.getElementById("user-image");
            username.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            usergender.innerHTML = data.results[0].gender;
            userimage.src = data.results[0].picture.large;
        })
        .catch(function (err) {
            console.log("Error occures :"+err);
        })


}