create table if not exists departments (
    id uuid primary key,
    code varchar(32) not null unique,
    name varchar(120) not null
);
