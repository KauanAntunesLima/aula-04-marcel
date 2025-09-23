/**********************************************************************************************************************
 * Objetivo: Arquivo responsável pelas funções para criar a API de estados e cidades
 * Data: 15/09/2025
 * Autor: Kauan
 * Versão 1.0
 **********************************************************************************************************************/
// Import do arquivo estados e cidade
const dados = require('./estados_cidades.js')
const MESSAGE_ERROR = {status : false, statuscode: 500, development: 'Kauan Antunes Lima'}

//Retorna a lista de estados 
const getAllEstados = function(){
    // Padrão do JSON que será o retorno da função
    let message = {status: true, statuscode: 200, development: 'Kauan Antunes Lima', uf: []}
    
    dados.listaDeEstados.estados.forEach(function(item){
        message.uf.push(item.sigla)
    })
    // Adiciona um novo elemento no JSON
    message.quantidade = message.uf.length

    // Apaga um elemento existente no JSON
    // delete message.status
    if(message.uf.length > 0)
        return message //Resultado verdadeiro da API 200
    else
        return MESSAGE_ERROR //Resultado falso da API 500
}

// Retorna dados do estado filtrando pela sigla
const getEstadoBySigla = function(sigla){
    let message = {status: true, statuscode: 200, development: 'Kauan Antunes Lima', uf: sigla}

    dados.listaDeEstados.estados.forEach(function(item){
        if(item.sigla == sigla){
            message.descricao = item.nome
        }
        if(item.sigla == sigla){
            message.capital = item.capital
        }
        if(item.sigla == sigla){
            message.regiao = item.regiao
        }
 })

}

// Retorna a capital do estado filtrando pela sigla            
const getCapitalBySigla = function(sigla){
    let message = {status: true, statuscode: 200, development: 'Kauan Antunes Lima', uf: sigla}

    dados.listaDeEstados.estados.forEach(function(item){
        if(item.sigla == sigla){
            message.descricao = item.nome
        }
        if(item.sigla == sigla){
            message.capital = item.capital
        }
    
 })
}

//Retorna a lista de estados filtrando pela região
const getEstadosByRegiao = function(regiao){
    let message = {status: true, statuscode: 200, development: 'Kauan Antunes Lima', regiao: regiao, estados: []}

    dados.listaDeEstados.estados.forEach(function (item) {
        if(item.regiao == regiao){
            uf =  item.nome
            descricao = item.nome
            message.estados.push({'uf': uf, 'descricao': descricao})
        }
    })
    
}
// Retorna a lista de estados que formar a capital de um país, filtrando pelo Páís
const getEstadoIsCapitalByCountry = function(pais){
    let Nomepais = String(pais).toUpperCase()

    let message = {status: true, statuscode: 200, development: 'Kauan Antunes Lima', capitais: []}

        dados.listaDeEstados.estados.forEach(function(item){
            if (item.capital_pais && item.capital_pais.ano_inicio){
                let capitalInfo = {
                    capital_atual: item.capital_pais.ano_fim === false,
                    uf: item.sigla,
                    descricao: item.nome,
                    capital: item.capital, 
                    regiao: item.regiao,
                    capital_pais_ano_inicio: item.capital_pais.ano_inicio,  
                    capital_pais_ano_termino: item.capital_pais.ano_fim
                }

                message.capitais.push(capitalInfo)
                
            }
        })     

    }


// Retorna as cidades existentes em um estado, filtrando pela sigla
const getCidadesBySigla = function(sigla){

if (item.sigla.toUpperCase() === sigla.toUpperCase()) {
            message.status = true
            message.statuscode = 200
            message.uf = item.sigla
            message.estado = item.nome

            const nomesDasCidades = item.cidades.map(cidade => {
             
                return typeof cidade === 'string' ?cidade : cidade.nome
            })

            message.cidades = nomesDasCidades
            message.quantidade_cidades = nomesDasCidades.length
        }
    }

  if (message.uf.length > 0) {
        return message
    } else
        return MESSAGE_ERROR 



module.exports = {
    getAllEstados,
    getCapitalBySigla,
    getEstadoBySigla,
    getEstadosByRegiao,
    getEstadoIsCapitalByCountry,
    getCidadesBySigla
}