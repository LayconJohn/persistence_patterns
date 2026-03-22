import axios from "axios";

test("Deve criar um novo ticket", async () => {
    const input1 = {
        requesterId: "5f21024a-126e-4775-baa3-885cc31a6f1a",
        content: "Quero fazer uma campanha de whatsapp..."
    };
    const response1 = await axios.post("http://localhost:3000/tickets", input1);
    const output1 = response1.data;
    const response2 = await axios.get(`http://localhost:3000/tickets/${output1.ticketId}`);
    const ouput2 = response2.data;
    expect(ouput2.ticketId).toBeDefined();
    expect(ouput2.requesterId).toBe(input1.requesterId);
    expect(ouput2.content).toBe(input1.content);
    expect(ouput2.status).toBe("open");
})