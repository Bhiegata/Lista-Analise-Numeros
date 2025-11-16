function adicionarNumero() {
    let numeroInserido = Number(document.getElementById('numero').value)
    let lista = document.getElementById('numeroFinalizar');
    if (numeroInserido < 1 || numeroInserido > 100){
        window.alert('Insira um número válido entre 1 a 100')
        return
    } 

    for (let i = 0; i < lista.length; i++){
        if(Number(lista.options[i].value) == numeroInserido){
            window.alert('Número já inserido, tente outro')
            return
        }
    }

    let item = document.createElement('option')
    item.innerHTML = `Valor ${numeroInserido} adicionado`
    item.value = numeroInserido
    numeroFinalizar.appendChild(item)

    document.getElementById("numero").value = ""
}

function finalizarLista(){
    let lista = document.getElementById('numeroFinalizar')
    let resultado = document.getElementById('resultado')
    resultado.innerHTML = ""

    let valores = Array.from(lista.options).map(opt => Number(opt.value))

    let soma = valores.reduce((total, valor) => total + valor, 0)

    let media = soma / valores.length

    if(valores == 0){
        resultado.innerHTML = "<p>Nenhum número foi cadastrado</p>"
        return;
    }

    let resultadoQtde = document.createElement("p")
    resultadoQtde.innerHTML = `Ao todo, temos ${Number(lista.length)} números cadastrados.`
  
    let resultadoMaior = document.createElement("p")
    resultadoMaior.innerHTML = `O maior valor informado foi ${Math.max(...valores)}.`

    let resultadoMenor = document.createElement("p")
    resultadoMenor.innerHTML = `O menor valor informado foi ${Math.min(...valores)}.`

    let resultadoSoma = document.createElement("p")
    resultadoSoma.innerHTML = `Somando todos os valores, temos ${soma}`

    let resultadoMedia = document.createElement("p")
    resultadoMedia.innerHTML = `A média dos valores digitados é ${media}`

    resultado.appendChild(resultadoQtde)
    resultado.appendChild(resultadoMaior)
    resultado.appendChild(resultadoMenor)
    resultado.appendChild(resultadoSoma)
    resultado.appendChild(resultadoMedia)

}

function limparCampos(){
    let lista = document.getElementById("numeroFinalizar")
    let resultado = document.getElementById("resultado")

    lista.innerHTML = ""
    resultado.innerHTML = ""
}


document.getElementById('submit').addEventListener('click', adicionarNumero)
document.getElementById('finalizar').addEventListener('click', finalizarLista)
document.getElementById('limpar').addEventListener('click', limparCampos)