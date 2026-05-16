//é o import pra criar a consulta//
const ConsultaFactory = require("../factory/ConsultaFactory");

//import de prioridades//
const PrioridadeNormal =
require("../strategy/PrioridadeNormal");

const PrioridadeUrgente =
require("../strategy/PrioridadeUrgente");

const PrioridadeEmergencia =
require("../strategy/PrioridadeEmergencia");

//import do gerenciador de consultas//
const Gerenciador =
require("../singleton/GerenciadorConsultas");

//import do sisteminha de notificações//
const Notificador =
require("../observer/Notificador");

//aqui começa a classe que vai ser a fachada do hospital, onde o cliente vai interagir (obs: revisar no css das prioridades a mudança da cor)//

class HospitalFacade{

    agendar(dados){

        const consulta =
        ConsultaFactory.criarConsulta(
            dados.especialidade
        );

        let estrategia;

        switch(dados.prioridade){ //vai revisar oq foi escolhido e jogar os "cases" pra cada tipo//

            case "Urgente":
                estrategia =
                new PrioridadeUrgente();
                break;

            case "Emergência":
                estrategia =
                new PrioridadeEmergencia();
                break;

            default:
                estrategia =
                new PrioridadeNormal();
        }

        consulta.paciente = dados.paciente;
        consulta.sintomas = dados.sintomas;

        consulta.prioridade =
        estrategia.definir();

        Gerenciador.adicionar(consulta);

        const notificador =
        new Notificador();

        notificador.notificar(
            `Consulta agendada para ${dados.paciente}`
        );

        return consulta;
    }

}

module.exports = HospitalFacade;
