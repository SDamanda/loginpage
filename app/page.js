'use client'
import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/router";
export default function Home() {
  const router = useRouter()


  return (
    <main>
      <h1>Bem-vindo</h1>
      <p>Escolha uma opção para continuar</p>
        
    </main>
  );
}
