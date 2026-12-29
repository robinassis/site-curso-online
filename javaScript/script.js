let count = 1;
document.getElementById("radio1").checked = true;

setInterval( function(){
  nextImage();  
}, 5000)

function nextImage(){
    count++;
    if(count>6){
        count = 1;
    }

    document.getElementById("radio"+count).checked = true;
}

/*menu hamburguer - responsividade*/

var menuIcon = document.querySelector('.menuIcon');
var ul=document.querySelector('.ul');

menuIcon.addEventListener('click', ()=>{
    
     if (ul.classList.contains ('ativo')){
           ul.classList.remove('ativo');
           document.querySelector('.menuIcon img').src = 'img/menu.png';

     }else{
         ul.classList.add('ativo');
         document.querySelector('.menuIcon img').src = 'img/close.png';


     }
})
