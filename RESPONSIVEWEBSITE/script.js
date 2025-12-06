function toggleMenu(){
  let menu=document.getElementById("mobileMenu");
  menu.style.right = menu.style.right === "0px" ? "-100%" : "0px";
}

// subtle parallax movement
document.addEventListener("mousemove", e=>{
  document.querySelectorAll('.parallax-card').forEach(card=>{
    let x = (e.clientX / window.innerWidth - 0.5) * 10;
    let y = (e.clientY / window.innerHeight - 0.5) * 10;
    card.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
  });
});
