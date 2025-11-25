var img = document.querySelector("img")
var icon = document.querySelector("i")


img.addEventListener('click',()=>{
   
    icon.style.opacity = 1
    icon.style.transform = 'translate(-50%,-50%) scale(1) rotate(0deg)'
    
    setTimeout(function(){
        icon.style.transform = "translate(-50%,-300%) scale(.95) rotate(0)"
        
       
    },800)
    setTimeout(function(){
        icon.style.opacity = 0
        // icon.style.transform = "translate(-50%,-50%) scale(.95) rotate(0)"
    },1000)
    setTimeout(function () {
       icon.style.transform = 'translate(-50%,-50%) scale(0) rotate(-60deg)'
    }, 1200)
})