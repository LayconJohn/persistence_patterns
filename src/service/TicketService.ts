import TicketDAO from "../interface/TicketDAO";
import TicketDAODatabase from "../implementation/TicketDAODatabase";
import { CreateTicketUsecase } from "../usecases/CreateTicket";
import { GetTicketUsecase } from "../usecases/GetTicket";
import { AssignTicketUsecase } from "../usecases/AssignTicket";
import { CloseTicketUsecase } from "../usecases/CloseTicket";

export default class TicketService {
    ticketDAO: TicketDAO;
    createTicketUSecase: CreateTicketUsecase;
    getTicketUsecase: GetTicketUsecase;
    assignTicketUsecase: AssignTicketUsecase;
    closeTicketUSecase: CloseTicketUsecase;

    constructor(
    ) {
        this.ticketDAO = new TicketDAODatabase(),
        this.createTicketUSecase = new CreateTicketUsecase(this.ticketDAO),
        this.getTicketUsecase = new GetTicketUsecase(this.ticketDAO),
        this.assignTicketUsecase = new AssignTicketUsecase(this.ticketDAO),
        this.closeTicketUSecase = new CloseTicketUsecase(this.ticketDAO)
    }

    async createTicket(requesterId: string, content: string){
        const ticketId = await this.createTicketUSecase.execute(requesterId, content)
        return ticketId;
    }

    async getTicket(ticketId: string) {
        const ticket = await this.getTicketUsecase.execute(ticketId);
        return ticket;
    }

    async assignTicket(ticketId: string, assigneeId: string) {
        await this.assignTicketUsecase.execute(ticketId, assigneeId);
        return ticketId;
    }

    async closeTicket(ticketId: string){
        await this.closeTicketUSecase.execute(ticketId)
        return ticketId;
    }
}