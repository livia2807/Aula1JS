function alteraTexto() {
    const texto = document.getElementById('texto');
    texto.textContent = "Alterei o texto uhuuuuuuuu!";
}
    //Entrada
    function calcular() {
    const valor1 = document.getElementById('vl1').value;
    const valor2 = document.getElementById('vl2').value;
    //Processamento
    let soma = parseInt(valor1) + parseInt(valor2);
    //Saída
    alert(soma);
}

