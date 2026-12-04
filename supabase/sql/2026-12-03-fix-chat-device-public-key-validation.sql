-- Repair PostgreSQL ARE repetition limit while preserving the original key format and length.
ALTER TABLE public.psico_chat_devices DROP CONSTRAINT psico_chat_devices_public_key_check, ADD CONSTRAINT psico_chat_devices_public_key_check CHECK (char_length(public_key) BETWEEN 400 AND 800 AND public_key ~ '^[A-Za-z0-9_-]+$');
