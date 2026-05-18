import pgp from "pg-promise";
import crypto from "crypto";
import TicketDAO from "../interface/TicketDAO";
import TicketDAODatabase from "../implementation/TicketDAODatabase";

export default class TicketService {
    ticketDAO: TicketDAO;

    constructor(
    ) {
        this.ticketDAO = new TicketDAODatabase()
    }

    async createTicket(requesterId: string, content: string){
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

    async getTicket(ticketId: string) {
        const ticket = await this.ticketDAO.get(ticketId);
        return ticket;
    }

    async assignTicket(ticketId: string, assigneeId: string) {
        const ticket = await this.ticketDAO.get(ticketId);
        if(ticket.status === "closed") throw new Error("Ticket is closed");
        ticket.assigneeId = assigneeId;
        ticket.status = "assigned";
        await this.ticketDAO.update(ticket)
        return ticketId;
    }

    async closeTicket(ticketId: string){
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