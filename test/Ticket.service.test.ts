import TicketService from "../src/service/TicketService";

test("Deve criar um novo ticket", async () => {
    const input1 = {
        requesterId: "5f21024a-126e-4775-baa3-885cc31a6f1a",
        content: "Quero fazer uma campanha de whatsapp..."
    };
    const ticketService = new TicketService();
    const ticketId = await ticketService.createTicket(input1.requesterId, input1.content);

    const ticket = await ticketService.getTicket(ticketId);
    expect(ticket.ticketId).toBeDefined();
    expect(ticket.requesterId).toBe(input1.requesterId);
    expect(ticket.content).toBe(input1.content);
    expect(ticket.status).toBe("open");
});