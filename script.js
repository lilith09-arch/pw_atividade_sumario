let pessoas = [];

function adicionarPessoa(){

    let entrada = document.getElementById("dados").value.trim();

    if (entrada === ""){
        alert("Digite Nome, Idade");
        return;
    }

    let partes = entrada.split(",");

    if (partes.length !== 2){
        alert("Use o formato: Nome, Idade");
        return;
    }

    let nome = partes[0];
    let idade = Number(partes[1]);

    if (isNaN(idade)){
        alert("A idade deve ser um número");
        return;
    }

    pessoas.push({
        nome: nome,
        idade: idade
    });

    document.getElementById("dados").value = "";

    exibirDados();
}

function exibirDados(){

    let resultado = document.getElementById("resultado");

    let soma = 0;
    let maiores = [];

    for(let pessoa of pessoas){

        soma += pessoa.idade;

        if(pessoa.idade >= 18){
            maiores.push(pessoa.nome);
        }
    }

    let media = soma / pessoas.length;

    resultado.innerHTML = `
        <h3>Nomes e Idades</h3>
        ${pessoas.map(p => `${p.nome} - ${p.idade} anos`).join("<br>")}
        <hr>
        <strong>Média das idades:</strong> ${media.toFixed(2)}
        <br><br>
        <strong>Maiores de 18:</strong> ${maiores.join(", ")}
    `;
}

function testarTipo() {
    let valor = document.getElementById("valorTeste").value;

    if (!isNaN(valor) && valor !== "") {
        document.getElementById("tipoResultado").innerHTML =
            "Tipo identificado: Número";
    } else {
        document.getElementById("tipoResultado").innerHTML =
            "Tipo identificado: String";
    }
}

function mostrarDia() {
    let dia = Number(document.getElementById("diaSemana").value);
    let resultado = "";

    switch (dia) {
        case 1: resultado = "Domingo"; break;
        case 2: resultado = "Segunda-feira"; break;
        case 3: resultado = "Terça-feira"; break;
        case 4: resultado = "Quarta-feira"; break;
        case 5: resultado = "Quinta-feira"; break;
        case 6: resultado = "Sexta-feira"; break;
        case 7: resultado = "Sábado"; break;
        default: resultado = "Número inválido";
    }

    document.getElementById("resultadoSwitch").innerHTML = resultado;
}

function bocaDeUrna() {
    alert("Função Boca de Urna ainda não implementada.");
}