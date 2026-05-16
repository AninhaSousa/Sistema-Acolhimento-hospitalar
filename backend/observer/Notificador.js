class Notificador{ //a mensagem vai pro log, mas poderia ser conectado direto pro sistema do médico se fossemos usar em vida real//

    notificar(mensagem){
        console.log(mensagem);
    }

}

module.exports = Notificador;
