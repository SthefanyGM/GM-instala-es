// Carrossel

document.querySelectorAll(".carrossel").forEach(carrossel => {
    const imagens = carrossel.querySelectorAll("img")

    let indice = 0

    function mostrarImagem() {
        imagens.forEach(img => {img.classList.remove("ativa")})
        imagens[indice].classList.add("ativa")
    }

    carrossel.querySelector(".proximo").addEventListener("click", () => {
        indice++
        if(indice >= imagens.length){
            indice = 0
        }
        mostrarImagem()
    })

    carrossel.querySelector(".anterior").addEventListener("click", () => {
        indice--
        if(indice < 0){
            indice = imagens.length-1
        }
        mostrarImagem()
    })
})

// Botão

const botao = document.querySelector(".orcamento-btt")

botao.addEventListener("click", () => {
    document
    .getElementById("contato")
    .scrollIntoView({
        behavior: "smooth"
    })
})

// ViaCEP

const cep = document.getElementById("cep")

cep.addEventListener("blur", buscarCEP)

async function buscarCEP() {
    try {
        const valor = cep.value.replace(/\D/g, "")

        if(valor.length !== 8) {
            alert("CEP invalido!")
            cep.focus()

            return
        }
        

        const resposta = await fetch(`https://viacep.com.br/ws/${valor}/json/`)

        const dados = await resposta.json()

        if(dados.erro) {
            alert("CEP não encontrado.")

            return
        }

        document.getElementById("rua").value = dados.logradouro
        document.getElementById("bairro").value = dados.bairro
        document.getElementById("cidade").value = dados.localidade
    } catch (erro) {
        alert("Não foi possivel consultar o CEP. Tente novamente mais tarde.")
        console.error(erro)
    }
}

// Mensagem ao enviar

const formulario = document.getElementById("form-contato")

formulario.addEventListener("submit", enviarFormulario)

function enviarFormulario(evento) {
    evento.preventDefault()
    alert(`Bem-vindo(a). Consulte nossas redes sociais e envie uma mensagem em nosso Whatsapp.`)

    formulario.reset()
}