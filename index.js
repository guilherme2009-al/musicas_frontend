
const urlBackend = "https://musicasbackend-sigma.vercel.app"

const listaMusicas = document.getElementById("listaMusicas")

async function buscarMusicas() {
    try {
        const resposta = await fetch(urlBackend)
        const musicas = await resposta.json()

        listaMusicas.innerHTML = ""

        musicas.forEach((musica) => {
            listaMusicas.innerHTML += `
                <article class="musica">
                    <h2>${musica.titulo}</h2>
                    <p class="artista">${musica.artista}</p>
                    <p class="detalhes">
                        ${musica.genero} | ${musica.ano} | ${musica.duracao} min
                    </p>

                    <div class="acoes">
                        <a class="editar" href="editar.html?id=${musica.id}">
                            Editar
                        </a>

                        <button class="apagar" onclick="apagarMusica('${musica.id}')">
                            Apagar
                        </button>
                    </div>
                </article>
            `
        })

    } catch (erro) {
        console.error("Erro ao buscar músicas:", erro)
        alert("Não foi possível carregar as músicas.")
    }
}

async function apagarMusica(id) {
    const confirmou = confirm("Tem certeza que quer apagar essa música?")

    if (!confirmou) {
        return
    }

    try {
        const resposta = await fetch(`${urlBackend}/apagar/${id}`, {
            method: "DELETE"
        })

        const respostaTransformada = await resposta.json()

        if (!resposta.ok) {
            alert(respostaTransformada.mensagem || "Erro ao apagar música.")
            return
        }

        alert(respostaTransformada.mensagem || "Música apagada com sucesso!")

        buscarMusicas()

    } catch (erro) {
        console.error("Erro ao apagar música:", erro)
        alert("Não foi possível apagar a música.")
    }
}

buscarMusicas()
