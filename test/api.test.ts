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
});

test("Deve atribuir o ticket a um atendente", async () => {
    const input1 = {
        requesterId: "5f21024a-126e-4775-baa3-885cc31a6f1a",
        content: "Quero fazer uma campanha de whatsapp..."
    };
    const response1 = await axios.post("http://localhost:3000/tickets", input1);
    const output1 = response1.data;

    const input2 = {
        assigneeId: "9f08797c-a931-406f-96da-cc3a14ee9069",
    };
    const response2 = await axios.post(`http://localhost:3000/tickets/${output1.ticketId}/assigne`, input2);
    const output2 = response2.data;

    const response3 = await axios.get(`http://localhost:3000/tickets/${output1.ticketId}`);
    const output3 = response3.data;
    
    expect(output3.status).toBe("assigned");
    expect(output3.assigneeId).toBe(input2.assigneeId)
});

test("Deve encerrar um ticket", async () => {
    const input1 = {
        requesterId: "5f21024a-126e-4775-baa3-885cc31a6f1a",
        content: "Quero fazer uma campanha de whatsapp..."
    };
    const response1 = await axios.post("http://localhost:3000/tickets", input1);
    const output1 = response1.data;

    const input2 = {
        assigneeId: "9f08797c-a931-406f-96da-cc3a14ee9069",
    };
    const response2 = await axios.post(`http://localhost:3000/tickets/${output1.ticketId}/assign`, input2);
    const output2 = response2.data;

    const input3 = {
        status: "closed"
    }
    const response3 = await axios.post(`http://localhost:3000/tickets/${output1.ticketId}/close`, input3);
    const output3 = response3.data;


    const response4 = await axios.get(`http://localhost:3000/tickets/${output1.ticketId}`);
    const output4 = response4.data;
    
    expect(output4.status).toBe("closed");
    expect(output4.endDate).toBeDefined();
    expect(output4.duration).toBeDefined();

});