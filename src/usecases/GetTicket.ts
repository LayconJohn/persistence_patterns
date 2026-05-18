import TicketDAO from "../interface/TicketDAO";

export class GetTicketUsecase {

    constructor(
            private readonly ticketDAO: TicketDAO
        ) {}

    async execute(ticketId: string){
        const ticket = await this.ticketDAO.get(ticketId);
        return ticket;
    }
}