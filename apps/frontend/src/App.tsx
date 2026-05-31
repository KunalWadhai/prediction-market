import { useUser } from "./hooks/useUser";
import { useSupabase } from "./hooks/useSupabase";

function App() {
  const { claims }  = useUser();
  const supabase = useSupabase();

  return (
    <div>
      {!claims && window.solflare && <button onClick={ async () => {
        await supabase.auth.signInWithWeb3({
           chain: 'solana',
           statement: 'I confirm, I want signin with prediction market v2',
           wallet: window.solflare
        });
      }}>Signin with Solflare</button>}

      {!claims && window.phantom && <button onClick={ async () => {
        await supabase.auth.signInWithWeb3({
           chain: 'solana',
           statement: 'I confirm, I want signin with prediction market v2',
           wallet: window.phantom
        });
      }}>Signin with Phantom</button>}

      {claims && <button onClick={ async ()=>{
        await supabase.auth.signOut()
      }}>
        Logout
      </button>}

    </div>
  )
}

export default App
