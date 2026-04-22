function trocarTexto(){
    let textoInput = document.getElementById("textoInput").value
    let textoPreview = document.getElementById("textoPreview")
    let charCount = document.getElementById("charCount")

    textoPreview.innerText = textoInput
    charCount.innerText = `Caracteres: ${textoInput.length}`
    
}