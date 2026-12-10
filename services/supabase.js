import { createClient } 
from "https://esm.sh/@supabase/supabase-js@2.102.0";

const supabaseUrl = 
"https://rvimbmdqpkxxmizdmyra.supabase.co";

const supabaseKey = 
"sb_publishable_TZLmFThdc7HQY5AMIoTRZg_-RKjkWUy";

export const supabase = createClient(
    supabaseUrl,
    supabaseKey
);