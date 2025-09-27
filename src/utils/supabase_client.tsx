import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://supabase.fuvii.com";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlhdCI6MTc1MjMyNzY0MSwiZXhwIjoyMDY3Njg3NjQxfQ.UK0t9d9EtgKlr0cTHozFRwGcPRP3_OAqWbCX4A7A6WE";

// const supabaseUrl = "http://127.0.0.1:54321";
// const supabaseKey =
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0";

export const supabase = createClient(supabaseUrl, supabaseKey);
