gsap.registerPlugin(ScrollTrigger);

gsap.from("#cofee",{
    scale:0,
    delay:1,
    duration:2,
    rotate:360
})
gsap.from(".weltext",{
    opacity:0,
    duration:2,
    x:500,
    scrollTrigger:{
        trigger:".weltext h2",
        scroller:"body",
        markers:true,
        start:"top 50%"
    }
})
gsap.from("#wel",{
    opacity:0,
    duration:2,
    x:500,
    scrollTrigger:{
        trigger:"#wel h2",
        scroller:"body",
        markers:true,
        start:"top 50%"
    }
})

if(document.querySelector("#cofee2")){
    gsap.from("#cofee2",{
        scale:0,
        duration:2,
        rotate:360
    });
}
var curser = document.querySelector("#scroll");
document.addEventListener("mousemove", function(dets) {
    gsap.to(curser, {
        x: dets.x - 25,
        y: dets.y - 20,
        duration: 0.2
    });
});


let track = document.querySelector(".menu-track");

if(track){

    track.innerHTML += track.innerHTML;

    let animation = gsap.to(".menu-track",{
        xPercent:-50,
        duration:30,
        ease:"none",
        repeat:-1
    });

    let slider = document.querySelector(".menu-slider");

    if(slider){
        slider.addEventListener("mouseenter",()=>{
            animation.pause();
        });

        slider.addEventListener("mouseleave",()=>{
            animation.resume();
        });
    }
}
gsap.registerPlugin(ScrollTrigger);

gsap.from(".divvariety", {
    opacity: 0,
    duration: 2,
    x: 500,
    scrollTrigger: {
        trigger: ".divvariety",
        scroller: "body",
        markers: true,
        start: "top 50%"
    }
});
function book(){
    alert("Order booked successfully!")
}

let h1=document.querySelector("h1");
        let webname = h1.textContent;
          let clutter ="";
          webname.split("").forEach(function(char){
            if(char === " ")
          {
            clutter+=`<span>&nbsp;</span>`;
          }
          else{
            clutter+=`<span>${char}</span>`;
          }
          });
            h1.innerHTML=clutter;
            gsap.from("h1 span",{
                y:50,
                opacity:0,
                duration:0.6,
                delay:0.5,
                stagger:0.3
            });
            console.log(clutter);
            
function showData()
{
    let name = document.getElementById("nameinput").value;

    document.getElementById("outputinput").innerHTML =
"😊 Thank you "+name+"<br> <br>for sharing your feedback!<br><br>Your thoughts help <br><br>us make Leo Cup<br><br> Café even better.";
}