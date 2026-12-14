let profileName = document.getElementById("profileName");
let profileRole = document.getElementById("profileRole");
let profileImage = document.getElementById("profileImage");
let profileCard = document.getElementById("profileCard");

let updateNameBtn = document.getElementById("updateNameBtn");
let updateRoleBtn = document.getElementById("updateRoleBtn");
let toggleStatusBtn = document.getElementById("toggleStatusBtn");
let changeImageBtn = document.getElementById("changeImageBtn");

updateNameBtn.addEventListener("click", function(){

    let newName = prompt("Enter a new name:");

    if(newName != ""){
        profileName.textContent = newName;
    }

});

updateRoleBtn.addEventListener("click", function(){

    let newRole = prompt("Enter a new role:");

    if(newRole != ""){
        profileRole.textContent = newRole;
    }

});

toggleStatusBtn.addEventListener("click", function(){

    profileCard.classList.toggle("active-status");

});

changeImageBtn.addEventListener("click", function(){

    let newImage = prompt("Enter a new image URL:");

    if(newImage != ""){
        profileImage.src = newImage;
    }

});