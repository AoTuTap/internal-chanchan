create table if not exists products (
    id uuid primary key,
    sku varchar(32) not null unique,
    name varchar(120) not null
);
