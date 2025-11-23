console.log('Halo dari main.js');

document.addEventListener("DOMContentLoaded", function() {
    const btn = document.querySelector(".btn");
    if(btn){
        btn.addEventListener("click", function(){
            alert("Selamat belajar!");
        });
    }
});
