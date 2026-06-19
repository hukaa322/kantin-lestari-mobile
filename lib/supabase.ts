import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  'https://zsyjzxghjmwrwwakkihv.supabase.co';

const supabaseAnonKey =
  'sb_publishable_Z30MOaJYWFyoLmH7_AHZIA_WJNQ_Ex7';

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);