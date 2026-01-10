setInterval(function(){
    const clock=document.getElementById('clock');

    let date=new Date();
    clock.innerHTML=date.toLocaleTimeString()
},1000)

