let son = 0;
let price = 125;
let son1 = 1;
let softnum = 250;



const minus = document.querySelector('.min'),
      plus = document.querySelector('.plus'),
      cost = document.querySelector('.narxi'),
      softcost = document.querySelector('.softcost'),
      num = document.querySelector('.sanoq');






      
plus.addEventListener('click', ()=>{
          
    cost.textContent = '$'+ price  * son1
    son1++

    softcost.textContent =  '$' + Math.floor(softnum * son);

   

    son++
    num.textContent = son;
    
    itogo.textContent = '$' + (price * son);
});

minus.addEventListener('click', ()=>{

    if (son > 0 && son1 > 1) {
    son1--;
    cost.textContent = '$' + price * (son1 - 1); 
    num.textContent = son;
    son--
    num.textContent = son; 
    softcost.textContent =  '$' + Math.floor(softnum * son);

    
        itogo.textContent = '$' + (price * son); 
  }
});


const sneakcard = document.querySelector(".sneakcard"),
      opacity1 = document.querySelector(".opacity1"),
      img2 = document.querySelector(".img2"),
      img3 = document.querySelector(".img3"),
      img4 = document.querySelector(".img4"),

      // image1 = document.querySelector(".image1"),
      // image2 = document.querySelector(".image2"),
      // image3 = document.querySelector(".image3"),
      // image4 = document.querySelector(".image4"),

      firstimg = document.querySelector(".firstimg"),
      hoverimg = document.querySelector(".hoverimg"),
      backbtn = document.querySelector(".backbtn"),
      image = document.querySelector("#clickimg");
      
      
      
// image1.addEventListener('click', ()=>{
      
//      hoverimg.src = "./images/bigsneakers.svg"
//      hoverimg.style.width = '445px'
      
//   })


// image2.addEventListener('click', ()=>{

//   hoverimg.src = "/images/Rectangle Copy 2.svg"
//   hoverimg.style.width = '445px'

// })

// image3.addEventListener('click', ()=>{

//   hoverimg.src = "/images/Rectangle Copy 3.svg"
//   hoverimg.style.width = '445px'

// })

// image4.addEventListener('click', ()=>{

//   hoverimg.src = "./images/Rectangle Copy 4.svg"
//   hoverimg.style.width = '445px'

// })




backbtn.addEventListener('click', ()=>{
  sneakcard.classList.remove("activesneak");
  opacity1.classList.remove('opacity');

})


img2.addEventListener('click', ()=>{

  image.src = "/images/Rectangle Copy 2.svg"
  image.style.width = '445px'

})

img3.addEventListener('click', ()=>{

  image.src = "/images/Rectangle Copy 3.svg"
  image.style.width = '445px'

})

img4.addEventListener('click', ()=>{

  image.src = "./images/Rectangle Copy 4.svg"
  image.style.width = '445px'

})

firstimg.addEventListener('click', ()=>{

  image.src = "./images/bigsneakers.svg"
  image.style.width = '445px'

})


image.addEventListener('click', ()=>{

  sneakcard.classList.add("activesneak");
  opacity1.classList.add('opacity');



})


let deadline = new Date("2025-06-01T12:00:00").getTime();

let countdown = setInterval(function () {
    let now = new Date().getTime();
    let distance = deadline - now;

    let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerHTML =
        String(hours).padStart(2, '0') + ":" +
        String(minutes).padStart(2, '0') + ":" +
        String(seconds).padStart(2, '0');

    if (distance < 0) {
        clearInterval(countdown);
        document.getElementById("countdown").innerHTML = "Chegirma tugadi!";
    }
}, 1000);







const naarx = document.querySelector(".narx"),
      itogo = document.querySelector(".itogo"),
      addbtn = document.querySelector(".addbtn");


addbtn.addEventListener('click',()=>{




})


let cart = 0;

addbtn.addEventListener('click', () => {
   cart += son;
    naarx.textContent = `$${price}.00 x ${cart}   $${price * cart}`;
    
    // Reset values
    son = 0;
    son1 = 1;
    num.textContent = son;
    cost.textContent = '$' + (price * son1);
    softcost.textContent = '$' + (softnum * son);
    itogo.textContent = '$0';
});


const korzinkacard = document.querySelector('.korzinkacard'),
      korzinka = document.querySelector('.kozin');


korzinkacard.addEventListener('click', ()=>{

  korzinka.classList.toggle('deactive');

})




