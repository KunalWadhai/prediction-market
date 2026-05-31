import { useState, useEffect } from "react";
import { useSupabase } from "./useSupabase";

export function useUser(){
    const [claims, setClaims] = useState(null);
    const supabase = useSupabase();
    useEffect(() => {
     // Check for existing session using getClaims
    supabase.auth.getClaims().then(({ data: { claims } }) => {
      setClaims(claims)
    })
    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      supabase.auth.getClaims().then(({ data: { claims } }) => {
        setClaims(claims)
      })
    })

    return () => subscription.unsubscribe();
   },[]);

   return {
    claims
   };
}