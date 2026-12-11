import { sql } from '@/lib/db';
import bcrypt from 'bcryptjs';
export async function GET(req) {
  if (new URL(req.url).searchParams.get('key') !== process.env.SETUP_KEY) return Response.json({ error: 'forbidden' }, { status: 403 });
  await sql`create table if not exists users(id serial primary key,name text,email text unique,password text,role text default 'user',created_at timestamptz default now())`;
  await sql`create table if not exists listings(id serial primary key,user_id int references users(id),name text,category text,description text,website text,phone text,city text,logo_url text,status text default 'pending_payment',created_at timestamptz default now())`;
  await sql`create table if not exists payments(id serial primary key,listing_id int,user_id int,order_id text,payment_id text,amount int,status text default 'created',created_at timestamptz default now())`;
  await sql`alter table payments add column if not exists utr text`;
  await sql`alter table payments add column if not exists screenshot_url text`;
  await sql`create unique index if not exists payments_utr_key on payments(utr)`;
  await sql`create table if not exists settings(key text primary key,value text)`;
  await sql`insert into settings values('price','49900') on conflict do nothing`;
  const h = await bcrypt.hash(process.env.SUPERADMIN_PASSWORD, 10);
  await sql`insert into users(name,email,password,role) values('Super Admin',${process.env.SUPERADMIN_EMAIL.toLowerCase()},${h},'superadmin') on conflict(email) do update set role='superadmin'`;
  return Response.json({ ok: true });
}
