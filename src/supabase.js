import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://uxkinmuzwfwtxuynhaak.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4a2lubXV6d2Z3dHh1eW5oYWFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzMzQ3NTAsImV4cCI6MjA4NjkxMDc1MH0.OApedb92JFRThAAh-fgsByuw1a1yBxjLtXKFpDZllkg"
);
