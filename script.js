class Paquimetro {
    #saldo
    constructor() {
        this.#saldo = 0;
    }
    calcularTempo() {


        const tempo1 = 1.00;
        const tempo2 = 1.75;
        const tempo3 = 3.00;

        const resposta = document.getElementById("resposta");
        
        let valor = parseFloat(document.getElementById("valorDeposito").value);
        let tempoNoPaquimetro = 0;
        let valorPaquimetro = 0;

        if(valor >= tempo1 && valor < tempo2){
            tempoNoPaquimetro = 30;
            valor = tempo1;
        } else if(valor >= tempo2 && valor < tempo3){
            tempoNoPaquimetro = 60;
            valorPaquimetro = tempo2;
        } else if(valor >= tempo3){
            tempoNoPaquimetro = 120;
            valorPaquimetro = tempo3;
        } else{
            resposta.textContent = "Valor Insuficiente";
            return;
        }

        const troco = valor - valorPaquimetro;
        resposta.textContent = `Você tem ${tempoNoPaquimetro} restantes, seu troco é ${troco}`
        document.getElementById("valorDeposito").value = "";


    }
}
const paquimetroNovo = new Paquimetro();