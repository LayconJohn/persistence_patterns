import pgp from "pg-promise";
import crypto from "crypto";

export default class TicketService {

    constructor() {}

    async createTicket(requesterId: string, content: string){
        const ticketId = crypto.randomUUID();
        const connection = pgp()("postgres://postgres:123456@localhost:5432/app");
        connection.query(`INSERT into john.ticket (ticket_id, requester_id, content, start_date, status) values ($1, $2, $3, $4, $5)`, [ticketId, requesterId, content, new Date(), "open"]);
        connection.$pool.end();
        return ticketId;
    }

    async getTicket(ticketId: string) {
        const connection = pgp()("postgres://postgres:123456@localhost:5432/app");
        const [ticketData] = await connection.query(`SELECT * FROM john.ticket WHERE ticket_id = $1`, [ticketId]);
        const ticket = {
            ticketId: ticketData.ticket_id,
            requesterId: ticketData.requester_id,
            assigneId: ticketData.assignee_id,
            content: ticketData.content,
            status: ticketData.status,
            startDate: ticketData.start_date,
            duration: ticketData.duration,
            endDate: ticketData.end_date
        };
        connection.$pool.end();
        return ticket;
    }

    async assignTicket(ticketId: string, assigneeId: string) {
        const connection = pgp()("postgres://postgres:123456@localhost:5432/app");
        const [ticketData] = await connection.query(`SELECT * FROM john.ticket WHERE ticket_id = $1`, [ticketId]);
        if(ticketData.status === "closed") throw new Error("Ticket is closed");
        await connection.query(`UPDATE john.ticket SET status = $1, assignee_id = $2 WHERE ticket_id = $3`, ["assigned", assigneeId, ticketId]);
        connection.$pool.end();
        return ticketId;
    }

    async closeTicket(ticketId: string){
        const connection = pgp()("postgres://postgres:123456@localhost:5432/app");
        const [ticketData] = await connection.query(`SELECT * FROM john.ticket WHERE ticket_id = $1`, [ticketId]);
        if(ticketData.status === "open") throw new Error("Ticket is not assigned");
        const endDate = new Date();
        const startDate = ticketData.start_date;
        const duration = endDate.getTime() - startDate.getTime();
        await connection.query(`UPDATE john.ticket SET status = $1, end_date = $2, duration = $3 WHERE ticket_id = $4`, ["closed", endDate, duration, ticketId]);
        connection.$pool.end();
        return ticketId;
    }
}