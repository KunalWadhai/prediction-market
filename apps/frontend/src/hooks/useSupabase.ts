import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

export function useSupabase(){
    const [supabase, setSupabase] = useState(createClient(
        import.meta.env.VITE_SUPABASE_URL,
        import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
    ))
    return supabase;
}