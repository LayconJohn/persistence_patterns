import TicketDAO from "../interface/TicketDAO";

export class AssignTicketUsecase {

    constructor(
            private readonly ticketDAO: TicketDAO
        ) {}

    async execute(ticketId: string, assigneeId: string){
        const ticket = await this.ticketDAO.get(ticketId);
        if(ticket.status === "closed") throw new Error("Ticket is closed");
        ticket.assigneeId = assigneeId;
        ticket.status = "assigned";
        await this.ticketDAO.update(ticket)
        return ticketId;
    }
}