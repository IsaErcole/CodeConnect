//funcionalidade de upload de imagem
const uploadBtn = document.getElementById('upload-btn'); //pega o elemento do botão de upload usando seu ID
const inputUpload = document.getElementById('imagem-upload');

uploadBtn.addEventListener('click',() => { //quando o botão for clicado, faz upload da imagem
    inputUpload.click() //dispara um clique no input de upload, permitindo que o usuário selecione um arquivo para enviar. Isso é útil para estilizar o botão de upload, já que o input de upload padrão pode ser difícil de personalizar.
})

function lerConteudoDoArquivo(arquivo) {
    return new Promise((resolve, reject) => {
        const leitor = new FileReader();
        leitor.onload = () => { //se a leitura do arquivo for bem-sucedida, resolve a promessa com um objeto contendo a URL da imagem e o nome do arquivo
            resolve({ url: leitor.result, nome: arquivo.name })
        }

        leitor.onerror = () => { //se ocorrer um erro na leitura do arquivo, rejeita a promessa com uma mensagem de erro
            reject(`Erro na leitura do arquivo ${arquivo.name}`)
        }

        leitor.readAsDataURL(arquivo) //lê o conteúdo do arquivo como uma URL de dados, que pode ser usada para exibir a imagem no navegador. O resultado da leitura será passado para a função de resolução da promessa, permitindo que a imagem seja exibida e o nome do arquivo seja atualizado.
    })
}

const imagemPrincipal = document.querySelector('.main-imagem') //pega a imagem principal para mostrar a imagem enviada pelo usuário
const nomeDaImagem = document.querySelector('.container-imagem-nome p') //pega o parágrafo dentro do container de nome da imagem para mostrar o nome do arquivo

inputUpload.addEventListener('change', async (evento) => { //quando o input de upload for alterado, ou seja, quando um arquivo for selecionado, executa a função assíncrona para ler o conteúdo do arquivo e atualizar a imagem principal e o nome da imagem
    const arquivo = evento.target.files[0]; //pega o primeiro arquivo enviado

    if (arquivo) { //verifica se um arquivo foi selecionado
        try { //tenta ler o conteúdo do arquivo usando a função lerConteudoDoArquivo, que retorna uma promessa. Se a leitura for bem-sucedida, atualiza a imagem principal e o nome da imagem com os dados obtidos.
            const ConteudoDoArquivo = await lerConteudoDoArquivo(arquivo)
            imagemPrincipal.src = ConteudoDoArquivo.url;
            nomeDaImagem.textContent = ConteudoDoArquivo.nome;
        } catch (erro) { //se ocorrer um erro na leitura do arquivo, exibe uma mensagem de erro no console
            console.error("Erro na leitura do arquivo:", erro);
        }
    }
});

//inserção de tags
const inputTags = document.getElementById('input-tags');
const listaTags = document.getElementById('lista-tags');

listaTags.addEventListener('click', (evento) => {
    if (evento.target.classList.contains("remove-tag")) { //verifica se o elemento clicado tem a classe "remove-tag", que é o ícone de remoção da tag
        const tagQueQueremosRemover = evento.target.parentElement; //pega o elemento pai do ícone de remoção, que é a tag que queremos remover'
        listaTags.removeChild (tagQueQueremosRemover); //remove a tag da lista de tags
    }
})

const tagsDisponiveis = ['Front-end', 'programação', 'Data Science', 'Full-stack', 'HTML', 'CSS', 'JavaScript'] //array de tags disponíveis para validação

async function verificaTagsDisponiveis(tagTexto) { 
    return new Promise((resolve) => {
        setTimeout (() => {
            resolve(tagsDisponiveis.includes(tagTexto)); //verifica se a tag inserida pelo usuário está presente no array de tags disponíveis. 
        }, 1000) //simula um atraso de 1 segundo para imitar uma consulta a um banco de dados ou a uma API, o que é comum em operações assíncronas. A função retorna uma promessa que é resolvida com um valor booleano indicando se a tag é válida ou não.
    })
}

inputTags.addEventListener('keypress', async (evento) => { //adiciona uma nova tag quando a tecla Enter for pressionada
    if (evento.key === 'Enter') { //verifica se a tecla pressionada é Enter
        evento.preventDefault(); //impede o comportamento padrão do Enter, que seria enviar um formulário ou adicionar uma nova linha
        const tagTexto = inputTags.value.trim(); //remove espaços em branco no início e no fim do valor do input de tags 
        if (tagTexto !== '') { //verifica se o valor do input não está vazio
            try { 
                const tagExiste = await verificaTagsDisponiveis (tagTexto);
                if (tagExiste) {
                    const tagNova = document.createElement('li'); //cria um novo elemento de lista para a tag
                    tagNova.innerHTML = `<p>${tagTexto}</p> <img src = "./img/close-black.svg" class="remove-tag">`; //adiciona o texto da tag e um ícone de remoção à nova tag
                    listaTags.appendChild(tagNova); //adiciona a nova tag à lista de tags
                    inputTags.value = ''; //limpa o valor do input de tags
                } else {
                    alert('Tag não foi encontrada.')
                }
            } catch (error) { 
                console.error('Erro ao verificar a existência da tag');
                alert('Erro ao verificar a existência da tag. Verifique o console.');
            }
        }
    }
})

const botaoPublicar = document.querySelector('.botao-publicar');


async function publicarProjeto (nomeDoProjeto, descricaoProjeto, tagsProjeto) {
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            const deuCerto = Math.random() > 0.5; //simula um resultado aleatório para a publicação do projeto, onde há uma chance de 50% de sucesso (deuCerto é true) e 50% de falha (deuCerto é false)

            if (deuCerto) { 
                resolve('Projeto publicado com sucesso!')
            } else {
                reject('Erro ao publicar o projeto.')
            }
        },2000)
    })
}

botaoPublicar.addEventListener('click', async (evento) => { //quando o botão de publicar for clicado, executa a função assíncrona para coletar os dados do projeto e tentar publicá-lo usando a função publicarProjeto, que retorna uma promessa. O resultado da publicação é tratado com um bloco try-catch para exibir mensagens de sucesso ou erro.
    evento.preventDefault();

    const nomeDoProjeto = document.getElementById ('nome').value; //pega o valor do input de nome do projeto usando seu ID
    const descricaoDoProjeto = document.getElementById ('descricao').value; //pega o valor do textarea de descrição do projeto usando seu ID
    const tagsProjeto = Array.from(listaTags.querySelectorAll('p')).map((tag) => tag.textContent); //pega o texto de cada tag presente na lista de tags, criando um array de strings com os nomes das tags do projeto. Isso é feito usando querySelectorAll para selecionar todos os elementos <p> dentro da lista de tags, e depois usando map para extrair o texto de cada tag e criar um novo array com esses valores.

    try { //tenta publicar o projeto usando a função publicarProjeto, que simula uma operação assíncrona de publicação. O resultado da publicação é aguardado usando await, e se for bem-sucedido, exibe uma mensagem de sucesso no console e um alerta para o usuário. Se ocorrer um erro durante a publicação, o erro é capturado no bloco catch, exibindo uma mensagem de erro no console e um alerta para o usuário.
        const resultado = await publicarProjeto(nomeDoProjeto, descricaoDoProjeto, tagsProjeto);
        console.log(resultado);
        alert('Deu tudo certo!')
    } catch (error) {
        console.log('Deu errado:', error)
        alert('Deu tudo errado!');
    }
})

const botaoDescartar = document.querySelector('botao-descartar'); //pega o elemento do botão de descartar usando seu seletor de classe

botaoDescartar.addEventListener('click', (evento) => { //quando o botão de descartar for clicado, executa a função para limpar o formulário e resetar a imagem e as tags
    evento.preventDefault(); //impede o comportamento padrão do botão, que seria enviar um formulário ou recarregar a página

    const formulario = document.querySelector('form'); //pega o elemento do formulário usando seu seletor de tag. 
    formulario.reset(); //O método reset() é chamado para limpar todos os campos do formulário, retornando-os ao seu estado inicial. Isso é útil para permitir que o usuário comece a preencher o formulário novamente sem precisar recarregar a página.

    imagemPrincipal.src = './img/imagem1.png';  //reseta a imagem principal para a imagem padrão, que é "imagem1.png" localizada na pasta "img". Isso garante que, ao descartar o projeto, a imagem seja revertida para a imagem original, em vez de manter a imagem que o usuário havia enviado.
    nomeDaImagem.textContent = 'imagem_projeto.png'; //reseta o nome da imagem para "imagem_projeto.png", que é o nome padrão exibido no parágrafo dentro do container de nome da imagem. Isso garante que, ao descartar o projeto, o nome da imagem seja revertido para o valor original, em vez de manter o nome do arquivo que o usuário havia enviado.

    listaTags.innerHTML = ''; //limpa a lista de tags, removendo todas as tags que foram adicionadas pelo usuário. Isso é feito definindo o conteúdo HTML da lista de tags como uma string vazia, o que efetivamente remove todos os elementos de tag da lista.
})