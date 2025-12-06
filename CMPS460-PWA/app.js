let deferredPrompt;
const installBtn=document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", e=>{
    e.preventDefault();
    deferredPrompt=e;
    installBtn.classList.remove("hidden");
});

installBtn.addEventListener("click", async ()=>{
    if(!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt=null;
    installBtn.classList.add("hidden");
});

if("serviceWorker" in navigator){
    navigator.serviceWorker.register("service-worker.js");
}
