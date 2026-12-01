-- Botón "Me gusta" de NexoraFood.
-- Guarda SOLO un contador por artículo. No guarda datos personales.
-- Ejecutar una vez en Supabase → SQL Editor.

create table if not exists public.me_gusta (
  slug text primary key check (slug ~ '^[a-z0-9-]{1,80}$'),
  total integer not null default 0 check (total >= 0),
  actualizado timestamptz not null default now()
);

alter table public.me_gusta enable row level security;

drop policy if exists "leer me gusta" on public.me_gusta;
create policy "leer me gusta" on public.me_gusta
  for select to anon, authenticated using (true);

grant select on public.me_gusta to anon, authenticated;

-- La única forma de cambiar el contador: +1 o -1, nunca por debajo de 0.
create or replace function public.cambiar_me_gusta(p_slug text, p_delta integer)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare n integer;
begin
  if p_delta not in (1, -1) then
    raise exception 'delta invalido';
  end if;
  if p_slug !~ '^[a-z0-9-]{1,80}$' then
    raise exception 'slug invalido';
  end if;
  insert into public.me_gusta (slug, total) values (p_slug, greatest(p_delta, 0))
  on conflict (slug) do update
    set total = greatest(public.me_gusta.total + p_delta, 0), actualizado = now()
  returning total into n;
  return n;
end;
$$;

revoke all on function public.cambiar_me_gusta(text, integer) from public;
grant execute on function public.cambiar_me_gusta(text, integer) to anon, authenticated;
