-- Allow the browser to insert the client-generated message ID and encrypted payload.
-- Existing row-level security and encrypted-content triggers remain enforced.
GRANT INSERT (id, encrypted_payload) ON public.uentzoul_messages TO authenticated;
GRANT INSERT (id, encrypted_payload) ON public.uentzoul_room_messages TO authenticated;
