// Confere o saldo de caracteres do ElevenLabs.
// Uso: NODE_USE_ENV_PROXY=1 node scripts/credito_elevenlabs.mjs [caracteres_necessarios=1300]
// Sai com código 0 se há saldo, 4 se não há (e mostra quando renova).
const precisa = Number(process.argv[2] || 1300);
const r = await fetch("https://api.elevenlabs.io/v1/user/subscription", {headers: {"xi-api-key": process.env.ELEVENLABS_API_KEY || "proxy"}});
if (!r.ok) {
	console.log(`ERRO ao consultar o saldo: ${r.status}`);
	process.exit(5);
}
const j = await r.json();
const resta = j.character_limit - j.character_count;
const renova = j.next_character_count_reset_unix ? new Date(j.next_character_count_reset_unix * 1000).toISOString() : "desconhecida";
console.log(JSON.stringify({plano: j.tier, usados: j.character_count, limite: j.character_limit, restam: resta, renova_em: renova, precisa}));
if (resta < precisa) {
	console.log(`SEM CRÉDITO: restam ${resta}, preciso de ${precisa}. Renova em ${renova}.`);
	process.exit(4);
}
