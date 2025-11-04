let homeText=document.getElementById("home")
let homeHeading=document.getElementById("heroHeading")

let aboutText=document.getElementById("About")
let homeContact=document.getElementById("contact")
let heroParagraph=document.getElementById("heroPara")

console.log(homeText)

function Home(){
   homeHeading.innerText="Home"
   heroParagraph.innerText="Manage your smart home, all in one place. Turn on the lights or adjust the thermostat whether you're at home or on the go."
}
homeText.addEventListener('click',Home)

function About(){
   homeHeading.innerText="About"
   heroParagraph.innerText="Home First Finance Company (HFFC) is an affordable home financing company. Home First Finance is also registered with NHB. We believe in Home for All."
}
aboutText.addEventListener('click',About)
function Contact(){
   homeHeading.innerText="Contact"
   heroParagraph.innerHTML=`<div><span style="font-weight:600;">Email</span> : jay@gmail.com</div><div><span style="font-weight:600;">Mob No</span> : 8848484848</div> <div><span style="font-weight:600;">Address</span> : Karve nagar ,pune 445202  </div> `
}
homeContact.addEventListener('click',Contact)
