import TicketDAO from "../interface/TicketDAO";

export class CreateTicketUsecase {

    constructor(
            private readonly ticketDAO: TicketDAO
        ) {}

    async execute(requesterId: string, content: string){
        const ticketId = crypto.randomUUID();
        const ticket = {
            ticketId,
            requesterId,
            startDate: new Date(),
            content,
            status: "open"
        }
        await this.ticketDAO.save(ticket);
        return ticketId;
    }
}