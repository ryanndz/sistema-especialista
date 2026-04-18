let possiveisRespostas = [
    "Futebol",
    "Basquete",
    "Volei",
    "Surf",
    "Ciclismo",
    "Corrida",
    "Jiu Jitsu",
    "Boxe",
    "Tiro com arco",
    "Natacao"
];

let arrayPerguntas = [
    {
        "id": "gostaArLivre",
        "pergunta": "Voce prefere praticar esportes ao ar livre?",
        "sim": {"redireciona": "gostaEquipe"},
        "nao": {"redireciona": "gostaContato"}
    },
    {
        "id": "gostaEquipe",
        "pergunta": "Voce gosta de esportes em equipe?",
        "sim": {"redireciona": "usaPes"},
        "nao": {"redireciona": "gostaAgua"}
    },
    {
        "id": "usaPes",
        "pergunta": "Voce prefere usar os pes ao inves das maos?",
        "sim": {"resposta": "Futebol"},
        "nao": {"redireciona": "gostaPular"}
    },
    {
        "id": "gostaPular",
        "pergunta": "Voce gosta de pular bastante durante o jogo?",
        "sim": {"resposta": "Basquete"},
        "nao": {"resposta": "Volei"}
    },
    {
        "id": "gostaAgua",
        "pergunta": "Voce gosta de atividades na agua?",
        "sim": {"resposta": "Surf"},
        "nao": {"redireciona": "gostaVelocidade"}
    },
    {
        "id": "gostaVelocidade",
        "pergunta": "Voce prefere esportes com mais velocidade?",
        "sim": {"resposta": "Ciclismo"},
        "nao": {"resposta": "Corrida"}
    },
    {
        "id": "gostaContato",
        "pergunta": "Voce gosta de esportes com contato fisico?",
        "sim": {"redireciona": "prefereAgarrada"},
        "nao": {"redireciona": "gostaPrecisao"}
    },
    {
        "id": "prefereAgarrada",
        "pergunta": "Voce prefere luta agarrada ao inves de strike?",
        "sim": {"resposta": "Jiu Jitsu"},
        "nao": {"resposta": "Boxe"}
    },
    {
        "id": "gostaPrecisao",
        "pergunta": "Voce gosta de atividades que exigem precisao e foco?",
        "sim": {"resposta": "Tiro com arco"},
        "nao": {"resposta": "Natacao"}
    }
];

const readline = require('readline').createInterface({ input: process.stdin, output: process.stdout });
const lerEntrada = (msg) => new Promise(resolve => readline.question(msg, resolve));

async function main() {
    console.log("Sistema Especialista: vou recomendar um esporte para voce praticar!");
    console.log("Esportes possiveis:");
    console.log(possiveisRespostas);

    let descobriuAResposta = false;
    let indicePergunta = 'gostaArLivre';

    while (!descobriuAResposta) {
        for (const pergunta of arrayPerguntas) {
            if (pergunta.id == indicePergunta) {
                console.log("Digite 1 = sim ou 2 = nao");
                let resposta = await lerEntrada(pergunta.pergunta + " ");
                if (resposta == 1 || resposta == "1") {
                    if ('resposta' in pergunta.sim) {
                        console.log("Esporte recomendado: " + pergunta.sim.resposta);
                        descobriuAResposta = true;
                    } else {
                        indicePergunta = pergunta.sim.redireciona;
                    }
                } else {
                    if ('resposta' in pergunta.nao) {
                        console.log("Esporte recomendado: " + pergunta.nao.resposta);
                        descobriuAResposta = true;
                    } else {
                        indicePergunta = pergunta.nao.redireciona;
                    }
                }
                break;
            }
        }
    }

    process.exit(0);
}

main();
