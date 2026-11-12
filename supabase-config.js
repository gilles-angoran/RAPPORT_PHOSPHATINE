
const SUPABASE_URL = "https://rlpgxrownazdheqrqlsv.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_eZNBHKjO9byL2_6hQFqr_Q_9DyDGmIH";

window.PHOSPHATINE_CONFIG = {
  url: SUPABASE_URL,
  publishableKey: SUPABASE_PUBLISHABLE_KEY
};

console.log("Configuration Supabase chargée");

const phosphatineDB = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

window.phosphatineDB = phosphatineDB;

console.log("Client Supabase initialisé");

