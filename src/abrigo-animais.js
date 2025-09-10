class AbrigoAnimais {

//
//    1. O programa deve receber três parâmetros de texto: os brinquedos da primeira pessoa, os da segunda pessoa e a ordem em que os animais deve ser considerados
//    2. Cada um desses parâmetros deve conter os itens separados por vírgula
//    3. O programa deve retornar uma estrutura contendo a lista em ordem alfabética dos animais e com quem ficaram ou a mensagem de erro, se houver
//    4. O formato de saída deve ser "nome animal - pessoa número" ou "nome animal - abrigo"
//    5. Caso animal seja inválido ou duplicado, apresentar erro "Animal inválido"
//    6. Caso brinquedo seja inválido ou duplicado, apresentar erro "Brinquedo inválido"
//

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const ANIMAIS = { //Salva os brinquedos favoritos de cada animal em um array
      Rex:  ['RATO','BOLA'],
      Mimi: ['BOLA','LASER'],
      Fofo: ['BOLA','RATO','LASER'],
      Zero: ['RATO','BOLA'],
      Bola: ['CAIXA','NOVELO'],
      Bebe: ['LASER','RATO','BOLA'],
      Loco: ['SKATE','RATO'],
    };

    let pessoa1 = [];
    if (typeof brinquedosPessoa1 === 'string') { //verifica se o brinquedo é um texto
      const partes = brinquedosPessoa1.split(','); //usa a virgula pra separar o texto dos brinquedos
      for (let i = 0; i < partes.length; i++) { //faz um loop na quantidade de brinquedos
        const brinquedos = partes[i]; //salva os brinquedos numa variável
        pessoa1.push(brinquedos); //adiciona os brinquedos na array pessoa1
      }
      console.log("Brinquedos pessoa1:", pessoa1); //mostra o conteúdo
    }

    let pessoa2 = [];
    if (typeof brinquedosPessoa2 === 'string') { //verifica se o brinquedo é um texto
      const partes = brinquedosPessoa2.split(','); //usa a virgula pra separar o texto dos brinquedos
      for (let i = 0; i < partes.length; i++) { //faz um loop na quantidade de brinquedos
        const brinquedos = partes[i]; //salva os brinquedos numa variável
        pessoa2.push(brinquedos); //adiciona os brinquedos na array pessoa1
      }
      console.log("Brinquedos pessoa2:", pessoa2); //mostra o conteúdo
    }

    let ordem = [];
    if (typeof ordemAnimais === 'string') { //verifica se a ordem é um texto
      const partes = ordemAnimais.split(','); //usa a virgula pra separar o texto da ordem
      for (let i = 0; i < partes.length; i++) { //faz um loop na quantidade de animais
        const ordens = partes[i]; //salva a ordem numa variável
        ordem.push(ordens); //adiciona a ordem na array ordem
      }
      console.log("Ordem dos animais:", ordem); //mostra o conteúdo
    }

    const validaAnimais = {}; // valida ANIMAIS (duplicado ou inexistente)
    for (let i = 0; i < ordem.length; i++) { //loop na lista com as ordens
      const nome = ordem[i]; //salva o animal numa variável
      if (!ANIMAIS[nome] || validaAnimais[nome]) { //verifica se o nome do animal NÃO está na lista de animais OU se ele ja existe na lista de duplicados
        return { erro: 'Animal inválido' }; //em qualquer um dos casos retorna erro
      }
      validaAnimais[nome] = true; //se não existir, adiciona na lista como válido
      console.log("Lista de animais válidos:", validaAnimais); //mostra o conteúdo
    }

    const brinquedosValidos = {};
    for (const nome in ANIMAIS) { //faz loop com os nomes dos animais
      const favoritos = ANIMAIS[nome]; //salva os brinquedos favoritos do animal
      for (let i = 0; i < favoritos.length; i++) { //faz outro loop com os brinquedos do animal
        brinquedosValidos[favoritos[i]] = true; //salva cada brinquedo válido
        console.log("Brinquedos de " + nome + ":", favoritos[i]); //mostra o conteúdo
      }
    }
    console.log("Todos os brinquedos válidos: ", brinquedosValidos); //mostra o conteúdo

    // verifica brinquedos duplicados ou inválidos da pessoa 1
    let vistosB = {};
    for (let i = 0; i < pessoa1.length; i++) {
      const brinquedo = pessoa1[i];
      if (vistosB[brinquedo]) return { erro: 'Brinquedo inválido' }; //se o brinquedo ja existe da erro
      vistosB[brinquedo] = true; // se não der erro salva como ok
      if (!brinquedosValidos[brinquedo]) return { erro: 'Brinquedo inválido' }; //se o brinquedo não existir na lista de válido, é inválido
    }

    // verifica brinquedos duplicados ou inválidos da pessoa 2
    vistosB = {};
    for (let i = 0; i < pessoa2.length; i++) {
      const brinquedo = pessoa2[i];
      if (vistosB[brinquedo]) return { erro: 'Brinquedo inválido' }; //se o brinquedo ja existe da erro
      vistosB[brinquedo] = true; // se não der erro salva como ok
      if (!brinquedosValidos[brinquedo]) return { erro: 'Brinquedo inválido' }; //se o brinquedo não existir na lista de válido, é inválido
    }

    // adoções geral
    const destino = {}; // variavel que vai salvar o destino: { 'Rex': 'pessoa 1' | 'pessoa 2' | 'abrigo', ... }
    let adotados1 = 0; // contador de quantos animais a pessoa 1 já adotou
    let adotados2 = 0; // contador de quantos animais a pessoa 2 já adotou
    for (let k = 0; k < ordem.length; k++) {  // for de animais na ordem informada de avaliação
      const nome = ordem[k]; // nome do animal atual
      const fav = ANIMAIS[nome]; // array com os brinquedos favoritos do animal na ordem exigida (ex.: ['RATO','BOLA'])
    
      // adoções para pessoa 1
      let i = 0;  // indica qual brinquedo favorito estamos tentando casar
      for (let j = 0; j < pessoa1.length && i < fav.length; j++) { // for na lista de brinquedos da pessoa 1 enquanto ainda faltarem favoritos
        if (pessoa1[j] === fav[i]) i++; // se o brinquedo atual da pessoa 1 bate com o próximo favorito exigido, avança para o próximo favorito
      }
      let ok1 = (i === fav.length) && (adotados1 < 3); // pessoa 1 é apta se casou todos os favoritos (i chegou ao fim) e ainda não atingiu o limite de 3 adoções
    
      // adoções para pessoa 2
      i = 0; // reinicia o índice para verificar a pessoa 2
      for (let j = 0; j < pessoa2.length && i < fav.length; j++) { // percorre a lista de brinquedos da pessoa 2
        if (pessoa2[j] === fav[i]) i++;  // mesmo critério: precisa achar os favoritos em ordem, podendo intercalar outros
      }
      let ok2 = (i === fav.length) && (adotados2 < 3); // pessoa 2 é apta se casou todos os favoritos e não passou de 3 adoções
    
      if (ok1 && ok2) { // se as duas pessoas atendem às condições…
        destino[nome] = 'abrigo'; // …ninguém leva (empate manda pro abrigo)
      } else if (ok1) { // só a pessoa 1 atende?
        destino[nome] = 'pessoa 1'; // animal vai para a pessoa 1
        adotados1++; // incrementa o contador de adoções da pessoa 1
      } else if (ok2) { // só a pessoa 2 atende?
        destino[nome] = 'pessoa 2'; // animal vai para a pessoa 2
        adotados2++;// incrementa o contador de adoções da pessoa 2
      } else { // nenhuma atende
        destino[nome] = 'abrigo'; // animal permanece no abrigo
      }
    }

    // ordem alfabética
    const nomesOrdenados = ordem.slice().sort((a, b) => a.localeCompare(b)); // cria uma cópia de 'ordem' e ordena alfabeticamente os nomes
    const lista = []; // array final de strings no formato "nome - destino"
    for (let i = 0; i < nomesOrdenados.length; i++) { // for nos nomes ordenados
      const nome = nomesOrdenados[i]; // nome do animal nesta posição
      lista.push(`${nome} - ${destino[nome]}`); // monta a string "Animal - pessoa X" ou "Animal - abrigo" e adiciona à lista
    }

    return { lista }; // retorna o objeto com a lista final (ou erro em outros caminhos do código)





  }
}

export { AbrigoAnimais as AbrigoAnimais };
