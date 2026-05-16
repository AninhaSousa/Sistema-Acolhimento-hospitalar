const express = require("express");

const router = express.Router();

const HospitalFacade =
require("../facade/HospitalFacade");

const hospital =
new HospitalFacade();

router.post("/agendar", (req,res)=>{

    const consulta =
    hospital.agendar(req.body);

    res.json({
    mensagem:
    `
    Paciente: ${consulta.paciente}<br>
    Sintomas: ${consulta.sintomas}<br>
    Consulta: ${consulta.tipo}<br>
    Prioridade: ${consulta.prioridade}
    `
});

});

module.exports = router;
