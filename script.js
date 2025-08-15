function copiarPix() {
    const chavePix = "meu-pix-aqui@banco.com";
    navigator.clipboard.writeText(chavePix).then(() => {
        alert("Chave PIX copiada!");
    });
}