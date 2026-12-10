/* Einstellungen für Fake Fresse. Leer = Testmodus (online nur zwischen Tabs im selben Browser).
   supabaseUrl / supabaseAnonKey: aus Supabase > Project Settings > API (der anon-Schlüssel ist öffentlich, kein Geheimnis).
   shareBase: Web-Adresse für Einladungslinks, z. B. 'https://fakefresse.de/'.
   turnUrl:   Adresse der TURN-Funktion (Supabase Edge Function 'turn'), damit die Kamera auch im Mobilfunk klappt.
   contact:   E-Mail für Meldungen und Kontakt. */
window.SM_CONFIG=window.SM_CONFIG||{
  supabaseUrl:'https://wugdvtpnychnvzvxwwkz.supabase.co',
  supabaseAnonKey:'sb_publishable_YrsCL5fltD-8oXPN40jmoQ_chwhutpv',
  shareBase:'https://fakefresse.celebis.de/',
  turnUrl:'https://wugdvtpnychnvzvxwwkz.supabase.co/functions/v1/turn',
  contact:'info@bdw-plus.de',
  accounts:false,   /* Konten/Level/Bestenliste: auf true, sobald die Datenbank (sql/01_konten.sql) eingerichtet ist */
  passkeys:false    /* Passkey-Anmeldung: auf true, sobald Passkeys in Supabase Auth aktiviert sind */
};
