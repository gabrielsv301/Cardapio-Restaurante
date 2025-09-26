const nextButton=document.querySelector('.next')
const prevButton=document.querySelector('.prev')
const conteinerPratos=document.getElementById('pratos')

let indice=0
let arrayPratos=conteinerPratos.querySelectorAll('.prato')
let arrayTextos=document.querySelectorAll('.texto')

function passarSlider(){
    conteinerPratos.style.transform = `translateX(calc(${indice} * -25%))`
}

function trocarActive(){
    // pratos
    let pratoAtivo=document.querySelector('.prato.active');
    pratoAtivo.classList.remove('active')
    arrayPratos[indice].classList.add('active')

    // div Textos
    let textAtvo=document.querySelector('.texto.active')
    textAtvo.classList.remove('active');
    arrayTextos[indice].classList.add('active')

}

nextButton.addEventListener('click',()=>{
    if(indice < 3 ){
        indice++
        trocarActive()
        passarSlider()
    }else{
        indice = 0
        trocarActive()
        passarSlider()
    }

})

prevButton.addEventListener('click',()=>{
    if(indice > 0 ){
        indice--
        trocarActive()
        passarSlider()
    }else{
        indice = 0
        trocarActive()
        passarSlider()
    }
})