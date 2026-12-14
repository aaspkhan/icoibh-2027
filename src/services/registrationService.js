// Example service for when online registration is connected to Supabase.
// Nothing in the UI calls this yet – it shows where backend calls should live.
import { supabase } from "./supabaseClient";

/**
 * Save a registration.
 * Suggested Supabase table "registrations":
 *   id uuid pk, created_at timestamptz default now(), full_name text, email text,
 *   phone text, institution text, category text, region text, paper_id text, paper_title text
 */
export async function createRegistration(registration) {
  if (!supabase) {
    throw new Error("Online registration is not connected yet.");
  }
  const { data, error } = await supabase.from("registrations").insert(registration).select();
  if (error) throw error;
  return data[0];
}
