# model_2/dao_persistence

- Para o arranjo de utilizar uma camada de serviço além de um padrão de persitência do DAO, foi utilizado o padrão Transaction script

- https://www.devmedia.com.br/conhecendo-o-padrao-transaction-script/25702

Na estrutura do código tivemos:

src
|- implementation
|---- TicketDAODatabase.ts
|- interface
|---- TicketDAO.ts
|- service
|---- TicketService.ts
|- main

