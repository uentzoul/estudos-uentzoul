do $$ begin
 if not exists(select 1 from vault.secrets where name='psico_chat_storage_master_v3') then
  perform vault.create_secret(encode(extensions.gen_random_bytes(32),'hex'),'psico_chat_storage_master_v3','Master key for encrypted chat storage v3');
 end if;
end $$;
create or replace function uentzoul_private.psico_storage_derive(s uuid,d uuid,r uuid,ref text)
returns text language sql stable security definer set search_path='' as $$
 select rtrim(translate(encode(extensions.hmac(convert_to(jsonb_build_array('psico-storage-v3',s,d,r,ref)::text,'UTF8'),decode(v.decrypted_secret,'hex'),'sha256'),'base64'),'+/','-_'),'=')
 from vault.decrypted_secrets v where v.name='psico_chat_storage_master_v3'
$$;
revoke all on function uentzoul_private.psico_storage_derive(uuid,uuid,uuid,text) from public,anon,authenticated;;


create or replace function uentzoul_private.psico_storage_write(s uuid,d uuid,r uuid,mid uuid,media text)
returns text language plpgsql stable security definer set search_path='' as $$
declare u uuid:=auth.uid(); ref text;
begin
 if u is null or s is distinct from u or psico_communication_private.blocked(u) or uentzoul_private.is_concurso(u) or (d is null)=(r is null) then raise exception 'Conversa não autorizada' using errcode='42501'; end if;
 if d is not null then
  if d=u or psico_communication_private.blocked(d) or uentzoul_private.is_concurso(d) or not uentzoul_private.test_account_pair_allowed(u,d) or not uentzoul_private.test_account_visible(d) or not exists(select 1 from public.uentzoul_profiles p where p.user_id=d)
  then raise exception 'Destinatário não autorizado' using errcode='42501'; end if;
 else
  if r='00000000-0000-4000-8000-000000000001'::uuid or not uentzoul_private.is_room_member(r) or not exists(select 1 from public.uentzoul_chat_rooms x where x.id=r and x.kind='group' and uentzoul_private.test_account_visible(x.owner_id) and not uentzoul_private.is_concurso(x.owner_id))
  then raise exception 'Grupo não autorizado' using errcode='42501'; end if;
 end if;
 if media is not null then
  if not (media ~ '^(dm|room)/[0-9a-f-]{36}/[0-9a-f-]{36}/[0-9a-f-]{36}[.]enc$' and media like (case when d is not null then 'dm/'||s||'/'||d||'/' else 'room/'||r||'/'||s||'/' end)||'%')
  then raise exception 'Anexo inválido'; end if;
  ref:='media:'||media;
 else
  if mid is null then raise exception 'Mensagem inválida'; end if;
  ref:='message:'||mid;
 end if;
 return uentzoul_private.psico_storage_derive(s,d,r,ref);
end $$;
revoke all on function uentzoul_private.psico_storage_write(uuid,uuid,uuid,uuid,text) from public,anon,authenticated;
grant execute on function uentzoul_private.psico_storage_write(uuid,uuid,uuid,uuid,text) to authenticated;
create or replace function public.psico_chat_write_key(p_sender uuid,p_recipient uuid,p_room uuid,p_id uuid,p_path text)
returns text language sql stable security invoker set search_path='' as $$
 select uentzoul_private.psico_storage_write(p_sender,p_recipient,p_room,p_id,p_path)
$$;
revoke all on function public.psico_chat_write_key(uuid,uuid,uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.psico_chat_write_key(uuid,uuid,uuid,uuid,text) to authenticated;;


create or replace function uentzoul_private.psico_storage_read(ids uuid[], media text)
returns table(id uuid,raw_key text) language plpgsql stable security definer set search_path='' as $$
declare u uuid:=auth.uid();
begin
 if u is null or psico_communication_private.blocked(u) or uentzoul_private.is_concurso(u) then raise exception 'Conversa não autorizada' using errcode='42501'; end if;
 if coalesce(cardinality(ids),0)>1500 or (media is not null and length(media)>150) then raise exception 'Limite de consulta'; end if;
 return query
 select m.id,uentzoul_private.psico_storage_derive(m.sender_id,m.recipient_id,null,case when media is null then 'message:'||m.id else 'media:'||media end)
 from public.uentzoul_messages m
 where m.encrypted_payload->>'v'='3' and m.deleted_at is null and (case when media is null then m.id=any(ids) else m.media_path=media end)
 and u in (m.sender_id,m.recipient_id)
 and not psico_communication_private.blocked(m.sender_id) and not psico_communication_private.blocked(m.recipient_id)
 and not uentzoul_private.is_concurso(m.sender_id) and not uentzoul_private.is_concurso(m.recipient_id)
 and uentzoul_private.test_account_visible(m.sender_id) and uentzoul_private.test_account_visible(m.recipient_id)
 union all
 select m.id,uentzoul_private.psico_storage_derive(m.sender_id,null,m.room_id,case when media is null then 'message:'||m.id else 'media:'||media end)
 from public.uentzoul_room_messages m join public.uentzoul_chat_rooms x on x.id=m.room_id
 where m.encrypted_payload->>'v'='3' and m.deleted_at is null and (m.expires_at is null or m.expires_at>now())
 and (case when media is null then m.id=any(ids) else m.media_path=media end)
 and x.kind='group' and (x.owner_id=u or uentzoul_private.is_room_member(x.id))
 and not psico_communication_private.blocked(m.sender_id) and not uentzoul_private.is_concurso(m.sender_id) and not uentzoul_private.is_concurso(x.owner_id)
 and uentzoul_private.test_account_visible(m.sender_id) and uentzoul_private.test_account_visible(x.owner_id);
end $$;
revoke all on function uentzoul_private.psico_storage_read(uuid[],text) from public,anon,authenticated;
grant execute on function uentzoul_private.psico_storage_read(uuid[],text) to authenticated;
create or replace function public.psico_chat_read_keys(p_ids uuid[],p_path text)
returns table(id uuid,raw_key text) language sql stable security invoker set search_path='' as $$
 select * from uentzoul_private.psico_storage_read(p_ids,p_path)
$$;
revoke all on function public.psico_chat_read_keys(uuid[],text) from public,anon,authenticated;
grant execute on function public.psico_chat_read_keys(uuid[],text) to authenticated;;

CREATE OR REPLACE FUNCTION uentzoul_private.psico_e2ee_guard()
RETURNS trigger LANGUAGE plpgsql SET search_path='' AS $body$
DECLARE
 private_chat boolean;
 p jsonb;
 prefix text;
BEGIN
 IF tg_table_name='uentzoul_messages' THEN
  private_chat:=true;
  prefix:='dm/'||new.sender_id::text||'/'||new.recipient_id::text||'/';
 ELSE
  private_chat:=new.room_id<>'00000000-0000-4000-8000-000000000001'::uuid;
  prefix:='room/'||new.room_id::text||'/'||new.sender_id::text||'/';
 END IF;
 IF tg_op='UPDATE' THEN
  IF new.id IS DISTINCT FROM old.id OR (to_jsonb(new)->'sender_id') IS DISTINCT FROM (to_jsonb(old)->'sender_id') OR (to_jsonb(new)->'recipient_id') IS DISTINCT FROM (to_jsonb(old)->'recipient_id') OR (to_jsonb(new)->'room_id') IS DISTINCT FROM (to_jsonb(old)->'room_id') THEN
   RAISE EXCEPTION 'Roteamento de mensagem imutável';
  END IF;
  IF private_chat AND (new.body IS DISTINCT FROM old.body OR new.kind IS DISTINCT FROM old.kind OR new.media_path IS DISTINCT FROM old.media_path OR new.share_payload IS DISTINCT FROM old.share_payload OR new.reply_to IS DISTINCT FROM old.reply_to OR new.forwarded IS DISTINCT FROM old.forwarded OR new.encrypted_payload IS DISTINCT FROM old.encrypted_payload) THEN
   IF NOT (old.deleted_at IS NULL AND new.deleted_at IS NOT NULL AND auth.uid()=old.sender_id AND new.encrypted_payload IS NULL AND new.media_path IS NULL AND new.share_payload IS NULL) THEN
    RAISE EXCEPTION 'Conteúdo da mensagem imutável; exclua e envie novamente';
   END IF;
  END IF;
  RETURN new;
 END IF;
 IF NOT private_chat THEN
  IF new.encrypted_payload IS NOT NULL THEN RAISE EXCEPTION 'Chat global não é uma conversa privada'; END IF;
  RETURN new;
 END IF;
 p:=new.encrypted_payload;
 IF p IS NULL OR jsonb_typeof(p) IS DISTINCT FROM 'object' THEN RAISE EXCEPTION 'Mensagem privada requer criptografia'; END IF;
 IF p->>'v' IS DISTINCT FROM '3' THEN RAISE EXCEPTION 'Atualize a Psicoteca para enviar mensagens'; END IF;
 IF (p - ARRAY['v','iv','ct']::text[]) <> '{}'::jsonb THEN RAISE EXCEPTION 'Envelope inválido'; END IF;
 IF coalesce(p->>'iv','') !~ '^[A-Za-z0-9_-]{16}$' THEN RAISE EXCEPTION 'Envelope inválido'; END IF;
 IF coalesce(p->>'ct','') !~ '^[A-Za-z0-9_-]+$' THEN RAISE EXCEPTION 'Envelope inválido'; END IF;
 IF length(coalesce(p->>'ct','')) NOT BETWEEN 22 AND 100000 THEN RAISE EXCEPTION 'Envelope inválido'; END IF;
 IF new.body IS DISTINCT FROM '[Mensagem criptografada]' OR new.share_payload IS NOT NULL OR coalesce(new.forwarded,false) OR new.reply_to IS NOT NULL THEN RAISE EXCEPTION 'Conteúdo privado deve ser cifrado'; END IF;
 IF new.media_path IS NOT NULL AND (new.media_path NOT LIKE prefix||'%' OR new.media_path !~ '[.]enc$') THEN RAISE EXCEPTION 'Anexo privado deve ser cifrado'; END IF;
 RETURN new;
END;
$body$;