class GerenciadorConsultas{

    constructor(){

        if(!GerenciadorConsultas.instance){
            this.consultas = [];
            GerenciadorConsultas.instance = this;
        }

        return GerenciadorConsultas.instance;
    }

    adicionar(consulta){
        this.consultas.push(consulta);
    }

}

const instancia = new GerenciadorConsultas();

Object.freeze(instancia);

module.exports = instancia;
