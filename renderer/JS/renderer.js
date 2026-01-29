document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("input-box");
    const outputs = {
        "SHA-256": document.getElementById("SHA-256-box"),
        "SHA-512": document.getElementById("SHA-512-box"),
        "SHA-1": document.getElementById("SHA-1-box"),
        // MD5: document.getElementById("MD5-box") // şimdilik kalsın  
    }

    input.addEventListener("input",async ()=>{
        const text = input.value;
        if (!text) {
            Object.values(outputs).forEach(o => o.textContent = "");
            return;
        }
        for(const current_output in outputs){
            outputs[current_output].textContent= await hash(current_output,text);
        }

    });
    
});// document.addEventListener("DOMContentLoaded",

document.addEventListener("click", (e) => {

    if (!e.target.classList.contains("copy-btn")) return;

    const targetId = e.target.dataset.target;
    const text = document.getElementById(targetId).textContent;

    if (!text) return;

    navigator.clipboard.writeText(text);
});//document.addEventListener("click", (e)


async function hash(algo,text) {
    try{
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const hashBuffer = await crypto.subtle.digest(algo,data) ; 
        return [... new Uint8Array(hashBuffer)]
                    .map(b=>b.toString(16).padStart(2,"0"))
                    .join("");
    }catch(error){
        console.log(error);
    }
}//async function hash(algo,text)










/*
bu alana tek bir döngü gelecek 
tercihen foreach 
bulduğu nesnesnin addını input olrak alcak ör: HSA256  
daha sonrra yukarıdaki text areayı alcak nesne adı inputuna göre hashleycek 
ve o isimdeki dom nesnesıne output olarak yerelsştirtecek 
    */
