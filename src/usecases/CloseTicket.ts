import TicketDAO from "../interface/TicketDAO";

export class CloseTicketUsecase {

    constructor(
            private readonly ticketDAO: TicketDAO
        ) {}

    async execute(ticketId: string){
        const ticket = await this.ticketDAO.get(ticketId);        
        if(ticket.status === "open") throw new Error("Ticket is not assigned");
        const endDate = new Date();
        const startDate = ticket.start_date;
        const duration = endDate.getTime() - startDate.getTime();
        ticket.endDate = endDate;
        ticket.duration = duration;
        ticket.status = "closed";
        await this.ticketDAO.update(ticket)

        return ticketId;
    }
}