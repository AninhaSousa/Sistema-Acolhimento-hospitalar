# 🏥 Sistema de Triagem e Encaminhamento Hospitalar

Sistema web desenvolvido para simular o processo de acolhimento e encaminhamento de pacientes em ambientes hospitalares.

O sistema permite:
- cadastro de pacientes;
- registro de sintomas;
- definição de especialidade médica;
- definição de prioridade de atendimento;
- agendamento de consultas.

O projeto foi desenvolvido utilizando padrões de projeto (Design Patterns) com foco em organização, reutilização de código, manutenção e escalabilidade.

---

# 🚀 Tecnologias Utilizadas

## Frontend
- HTML
- CSS
- JavaScript

## Backend
- Node.js
- Express.js

---

# 📂 Estrutura do Projeto

hospital-system/
│
├── backend/
│   ├── facade/
│   ├── factory/
│   ├── observer/
│   ├── routes/
│   ├── singleton/
│   ├── strategy/
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
│
├── package.json
└── README.md

---

# 🎯 Problema Resolvido

O sistema busca melhorar o fluxo inicial de atendimento hospitalar, permitindo que os sintomas e prioridades do paciente sejam registrados antes do encaminhamento médico.

---

# 🧠 Padrões de Projeto Utilizados

## Factory Method
Responsável pela criação dinâmica dos tipos de consulta.

Arquivo:
- ConsultaFactory.js

---

## Strategy
Responsável pelas estratégias de prioridade do atendimento:
- Normal
- Urgente
- Emergência

Arquivos:
- PrioridadeNormal.js
- PrioridadeUrgente.js
- PrioridadeEmergencia.js

---

## Observer
Responsável pelas notificações do sistema.

Arquivo:
- Notificador.js

---

## Facade
Centraliza toda a lógica de agendamento e integração entre os padrões.

Arquivo:
- HospitalFacade.js

---

## Singleton
Garante uma única instância do gerenciador de consultas.

Arquivo:
- GerenciadorConsultas.js

---

# ⚙️ Como Executar o Projeto

## Instalar dependências

```bash
npm install


🌐 Acesso

Após iniciar o servidor:

http://localhost:3000


📌 Funcionalidades
Cadastro de pacientes
Registro de sintomas
Escolha da especialidade
Definição de prioridade
Agendamento de consultas
Notificação automática
Interface responsiva

By Ana Mendes