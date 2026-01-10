function createCard(title, cName, v, monthsOld, duration, thumbnail)
{   
    views=numChanger(v);
    const main_container=document.querySelector('.container');
    const div= document.createElement('div')
    div.className='card';
  
    
    const carddiv=document.createElement('div');
    carddiv.style.display='absolute';
    const img=document.createElement('img');
    img.setAttribute('src',thumbnail);
    img.setAttribute('style','height:auto')
    carddiv.appendChild(img);
    const d=document.createElement('p')
    d.innerHTML=`${duration}`;
    d.setAttribute('id','duration');
    d.style.backgroundColor='black'
    d.style.color='white';
    d.style.padding='2px'
    d.style.display='inline-block'
    d.style.position='fixed'
    d.style.position='relative'
    d.style.right='51px'
    d.style.bottom='7px'
    

    carddiv.appendChild(d);
    const textdiv=document.createElement('div');
    const t=document.createElement('h2');
    t.innerHTML=`${title}`
    t.style.padding='0';
   

    textdiv.appendChild(t);
    div.appendChild(carddiv);
    main_container.appendChild(div);
    div.appendChild(textdiv);
    div.style.display='flex';
    const text=document.createElement('p');
    text.innerHTML=`${cName} . ${views} views . ${monthsOld} months ago`;
    textdiv.append(text);
    text.style.margin='0';
    text.style.padding='0';
    div.style.marginBottom='5px'
    div.style.backgroundColor='antiquewhite';
    

}

function numChanger(num)
{
    if(num>=1000 && num<1000000)
    {
        num=num/1000
        
        str=num+'K'
        return str
    }
    else if(num>=1000000 &&num<100000000)
    {
        num=num/1000000
         str=num+'M'
        return str
    }
    return num;
}
createCard("Introduction to Backend | Sigma Web Dev video #2", "CodeWithHarry", 560000, 7, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")

createCard("Intro to Hooks in React | Sigma Web Dev video #3", "CodeWithHarry", 5600000, 7, "34:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")