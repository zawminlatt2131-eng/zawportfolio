import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vgacuwindrtuzwwibavg.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZnYWN1d2luZHJ0dXp3d2liYXZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgxOTM0NDQsImV4cCI6MjA4Mzc2OTQ0NH0.HTuIbbpVOZgyhvjZWJk32Sh1l4f0HP05hj1DZvDUFOU";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
