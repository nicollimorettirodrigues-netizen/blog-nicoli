/* =========================
   MODO ESCURO
========================= */

const temaBtn =
    document.getElementById("temaBtn");

temaBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (
        document.body.classList.contains("dark")
    ) {
        temaBtn.textContent = "☀️";
    } else {
        temaBtn.textContent = "🌙";
    }

});


/* =========================
   LIVROS INTERATIVOS
========================= */

const livros = [

    {
        emoji: "📕",

        titulo: "O Jardim Secreto",

        descricao:
            "Uma história encantadora sobre amizade, descobertas e um jardim cheio de mistérios."
    },

    {
        emoji: "📗",

        titulo: "O Pequeno Príncipe",

        descricao:
            "Uma história delicada sobre amizade, sentimentos, descobertas e a maneira como enxergamos o mundo."
    },

    {
        emoji: "📘",

        titulo: "Alice no País das Maravilhas",

        descricao:
            "Uma aventura fantástica em um mundo cheio de personagens curiosos e situações inesperadas."
    },

    {
        emoji: "📙",

        titulo: "Anne de Green Gables",

        descricao:
            "Uma personagem cheia de imaginação que transforma acontecimentos simples em grandes aventuras."
    },

    {
        emoji: "📔",

        titulo: "Uma Aventura Mágica",

        descricao:
            "Uma jornada divertida repleta de descobertas, amizades e momentos inesquecíveis."
    }

];


let indiceLivro = 0;


const livroEmoji =
    document.getElementById("livroEmoji");

const tituloLivro =
    document.getElementById("tituloLivro");

const descricaoLivro =
    document.getElementById("descricaoLivro");

const proximoLivro =
    document.getElementById("proximoLivro");


function atualizarLivro() {

    const livro =
        livros[indiceLivro];

    livroEmoji.textContent =
        livro.emoji;

    tituloLivro.textContent =
        livro.titulo;

    descricaoLivro.textContent =
        livro.descricao;

}


function mudarLivro() {

    indiceLivro++;

    if (
        indiceLivro >= livros.length
    ) {
        indiceLivro = 0;
    }

    atualizarLivro();

}


livroEmoji.addEventListener(
    "click",
    mudarLivro
);

proximoLivro.addEventListener(
    "click",
    mudarLivro
);


/* =========================
   FRASES
========================= */

const frases = [

    "Um livro é uma porta para outro mundo. ✨",

    "Cada página pode esconder uma nova aventura. 🌸",

    "Ler é viajar sem precisar sair do lugar. 🦋",

    "Uma boa história pode morar para sempre no coração. 💗",

    "Livros são pequenos universos esperando para serem descobertos. 🌙",

    "A imaginação começa quando abrimos uma página. 📖"

];


const fraseTexto =
    document.getElementById("fraseTexto");

const novaFrase =
    document.getElementById("novaFrase");


novaFrase.addEventListener(
    "click",
    function () {

        const numero =
            Math.floor(
                Math.random() *
                frases.length
            );

        fraseTexto.textContent =
            frases[numero];

    }
);


/* =========================
   QUIZ
========================= */

const perguntas =
    document.querySelectorAll(".pergunta");

let pontos = 0;


perguntas.forEach(function (pergunta) {

    const opcoes =
        pergunta.querySelectorAll(".opcao");


    opcoes.forEach(function (opcao) {

        opcao.addEventListener(
            "click",
            function () {

                opcoes.forEach(
                    function (item) {

                        item.disabled = true;

                    }
                );


                if (
                    opcao.dataset.correta
                    === "true"
                ) {

                    opcao.classList.add(
                        "correta"
                    );

                    pontos++;

                } else {

                    opcao.classList.add(
                        "errada"
                    );


                    const correta =
                        pergunta.querySelector(
                            '[data-correta="true"]'
                        );


                    correta.classList.add(
                        "correta"
                    );

                }

            }
        );

    });

});


const resultadoBtn =
    document.getElementById(
        "resultadoBtn"
    );

const resultado =
    document.getElementById(
        "resultado"
    );


resultadoBtn.addEventListener(
    "click",
    function () {

        if (pontos === 3) {

            resultado.textContent =
                "👑 Perfeito! Você é uma verdadeira leitora! 💗";

        } else if (pontos === 2) {

            resultado.textContent =
                "🌸 Muito bem! Você acertou 2 de 3!";

        } else if (pontos === 1) {

            resultado.textContent =
                "📖 Você acertou 1 de 3. Continue lendo!";

        } else {

            resultado.textContent =
                "🌷 Que tal tentar novamente?";

        }

    }
);


/* =========================
   INDICAÇÃO DE LIVROS
========================= */

const campoLivro =
    document.getElementById(
        "campoLivro"
    );

const enviarLivro =
    document.getElementById(
        "enviarLivro"
    );

const resposta =
    document.getElementById(
        "resposta"
    );


enviarLivro.addEventListener(
    "click",
    function () {

        const texto =
            campoLivro.value.trim();


        if (texto === "") {

            resposta.style.display =
                "block";

            resposta.textContent =
                "🌸 Escreva o nome de um livro primeiro!";

            return;

        }


        resposta.style.display =
            "block";

        resposta.innerHTML =
            "💗 Que indicação linda! " +
            "Você recomendou: <strong>" +
            texto +
            "</strong> 📚✨";


        campoLivro.value = "";

    }
);