drop schema john cascade;
create schema john;

create table john.user (
	user_id uuid primary key,
	name text,
	email text
);

create table john.ticket (
	ticket_id uuid primary key,
	requester_id uuid not null references john.user (user_id),
	assigne_id uuid not null references john.user (user_id),
    context text,
    start_date timestamp,
    end_date timestamp,
    status text,
    duration int
);

insert into john.user (user_id, name, email) values ("5f21024a-126e-4775-baa3-885cc31a6f1a", "John Doe", "john.doe@email.com")
insert into john.user (user_id, name, email) values ("9f08797c-a931-406f-96da-cc3a14ee9069", "Bob", "bob@email.com")



