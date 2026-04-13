import express from "express";
import TicketService from "./service/TicketService";

const app = express();

app.use(express.json());

const ticketService = new TicketService()

app.post("/tickets", async (req, res) => {
    const ticketId = await ticketService.createTicket(req.body.requesterId, req.body.content)
    res.json({
        ticketId
    });
});


app.get("tickets/:ticketId", async (req, res) => {
    const ticket = await ticketService.getTicket(req.params.ticketId);
    res.send(ticket);
});

app.post("tickets/:ticketId/assign", async (req, res) => {
    const ticketId = await ticketService.assignTicket(req.params.ticketId, req.body.assigneeId);
    res.json({
        ticketId
    });
});

app.patch("tickets/:ticketId/close", async (req, res) => {
    const ticketId = await ticketService.closeTicket(req.params.ticketId);
    res.json({
        ticketId
    });
});

app.listen(3000)