var menuIcon  = document.querySelector('.menu-icone');
var ul = document.querySelector('.ul');

menuIcon.addEventListener('click', ()=>{
     
    if(ul.classList.contains('ativo')){
        ul.classList.remove('ativo');
        document.querySelector('.menu-icone img').src = 'img/image-removebg-preview.png';
    }else{
        ul.classList.add('ativo')
        document.querySelector('.menu-icone img').src = 'img/icone-x.png';
    }
});