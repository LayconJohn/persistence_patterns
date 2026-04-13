import pgp from "pg-promise";
import TicketDAO from "../interface/TicketDAO";

export default class TicketDAODatabase implements TicketDAO {
    async save(ticket: any): Promise<void> {
        const connection = pgp()("postgres://postgres:123456@localhost:5432/app");
        await connection.query(`INSERT into john.ticket (ticket_id, requester_id, content, start_date, status) values ($1, $2, $3, $4, $5)`, [ticket.ticketId, ticket.requesterId, ticket.content, new Date(), "open"]);
        connection.$pool.end();
    }
    async update(ticket: any): Promise<void> {
        const connection = pgp()("postgres://postgres:123456@localhost:5432/app");
        await connection.query(`UPDATE john.ticket SET status = $1, assignee_id = $2, end_date = $3, duration = $4 WHERE ticket_id = $5`, ["assigned", ticket.assigneeId, ticket.endDate, ticket.duration ,ticket.ticketId]);
        connection.$pool.end();    
    }
    async get(ticketId: string): Promise<any> {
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

}