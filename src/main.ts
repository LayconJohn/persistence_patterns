import express from "express";
import crypto from "crypto";
import pgp from "pg-promise";

const app = express();

app.use(express.json());

app.post("/tickets", async (req, res) => {
    const ticketId = crypto.randomUUID();
    const connection = pgp()("postgres://postgres:123456@localhost:5432/app");
    connection.query(`INSERT into john.ticket (ticket_id, requester_id, content, start_date, status) values ($1, $2, $3, $4, $5)`, [ticketId, req.body.requesterId, req.body.content, new Date(), "open"]);
    connection.$pool.end();
    res.json({
        ticketId
    });
});


app.get("tickets/:ticketId", async (req, res) => {
    const connection = pgp()("postgres://postgres:123456@localhost:5432/app");
    const [ticketData] = await connection.query(`SELECT * FROM john.ticket WHERE ticket_id = $1`, [req.params.ticketId]);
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
    res.send(ticket);
});

app.post("tickets/:ticketId/assign", async (req, res) => {
    const ticketId = req.params.ticketId;
    const connection = pgp()("postgres://postgres:123456@localhost:5432/app");
    const [ticketData] = await connection.query(`SELECT * FROM john.ticket WHERE ticket_id = $1`, [req.params.ticketId]);
    if(ticketData.status === "closed") throw new Error("Ticket is closed");
    await connection.query(`UPDATE john.ticket SET status = $1, assignee_id = $2 WHERE ticket_id = $3`, ["assigned", req.body.assigneeId, req.params.ticketId]);

    connection.$pool.end();
    res.json({
        ticketId
    });
});

app.patch("tickets/:ticketId/close", async (req, res) => {
    const ticketId = req.params.ticketId;
    const connection = pgp()("postgres://postgres:123456@localhost:5432/app");
    const [ticketData] = await connection.query(`SELECT * FROM john.ticket WHERE ticket_id = $1`, [req.params.ticketId]);
    if(ticketData.status === "open") throw new Error("Ticket is not assigned");
    const endDate = new Date();
    const startDate = ticketData.start_date;
    const duration = endDate.getTime() - startDate.getTime();
    await connection.query(`UPDATE john.ticket SET status = $1, end_date = $2, duration = $3 WHERE ticket_id = $4`, ["closed", endDate, duration,req.params.ticketId]);
    connection.$pool.end();
    res.json({
        ticketId
    });
});

app.listen(3000)