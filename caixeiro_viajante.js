// Criando a matriz das distâncias entre as cidades.
// É um array 2D onde cada sub-array representa as distâncias de uma cidade para todas as outras.
const matriz_distancias = [
    // Cidades de Destino (Colunas): Cid. 1, Cid. 2, Cid. 3, Cid. 4, Cid. 5
    [0, 2, 1, 4, 9],  // Distâncias a partir da Cidade de Origem: Cid. 1 (índice 0) para as outras. A distância para ela mesma é 0.
    [2, 0, 5, 9, 7],  // Distâncias a partir da Cidade de Origem: Cid. 2 (índice 1) para as outras.
    [1, 5, 0, 3, 8],  // Distâncias a partir da Cidade de Origem: Cid. 3 (índice 2) para as outras.
    [4, 9, 3, 0, 2],  // Distâncias a partir da Cidade de Origem: Cid. 4 (índice 3) para as outras.
    [9, 7, 8, 2, 0],  // Distâncias a partir da Cidade de Origem: Cid. 5 (índice 4) para as outras.
];

// O número de cidades é determinado pela quantidade de elementos (linhas) na matriz de distâncias.
// A propriedade .length retorna o tamanho do array externo.
const num_cidades = matriz_distancias.length;

// Imprimindo o número de cidades no console para testar (opcional, equivalente a um print em python)
console.log("Número de cidades:", num_cidades);
