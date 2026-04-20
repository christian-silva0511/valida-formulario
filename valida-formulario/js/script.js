// pegar os values dos inputs
// pegar botao Enviar
// pegar div resultado
// mostrar values em resultado

const nome = document.getElementById('nome')
const email = document.getElementById('email')
const resultado = document.getElementById('resultado')
const celular = document.getElementById('celular')

// Máscara para celular com DDD
celular.addEventListener('input', function() {
    let valor = celular.value.replace(/\D/g, '') // remove não números

    if (valor.length === 0) {
        celular.value = "" // se não há dígitos, deixa vazio
        return
    }

    if (valor.length > 11) {
        valor = valor.slice(0, 11) // limita a 11 dígitos
    }

    if (valor.length <= 2) {
        celular.value = `(${valor}`
    } else if (valor.length <= 7) {
        celular.value = `(${valor.slice(0,2)}) ${valor.slice(2)}`
    } else {
        celular.value = `(${valor.slice(0,2)}) ${valor.slice(2,7)}-${valor.slice(7)}`
    }
})

function enviar() {
    // limpa bordas vermelhas antes de validar
    nome.classList.remove('erro-campo')
    email.classList.remove('erro-campo')
    celular.classList.remove('erro-campo')

    let camposVazios = []

    if (nome.value.trim() === "") {
        camposVazios.push("Nome")
        nome.classList.add('erro-campo')
    }
    if (email.value.trim() === "") {
        camposVazios.push("E-mail")
        email.classList.add('erro-campo')
    }
    if (celular.value.trim() === "") {
        camposVazios.push("Celular")
        celular.classList.add('erro-campo')
    }

    if (camposVazios.length > 0) {
        resultado.innerHTML = `Preencha todos os campos!`
        resultado.classList.add('erro')
        resultado.classList.remove('sucesso')
    } else {
        resultado.innerHTML = "Dados enviados com sucesso!"
        resultado.classList.add('sucesso')
        resultado.classList.remove('erro')

        setTimeout(() => {
            resultado.innerHTML = ""
            resultado.classList.remove('sucesso')
        }, 5000)
    }
}
