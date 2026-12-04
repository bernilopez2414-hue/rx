export const DEFAULT_BALANCE='8922585';
export function parseCredits(value){const s=String(value).trim();if(!/^\d{1,30}$/.test(s))throw Error('Introduce un número entero de hasta 30 dígitos.');return BigInt(s);}
export function debit(balance,amount){const b=parseCredits(balance),a=parseCredits(amount);if(a<=0n)throw Error('La cantidad debe ser mayor que cero.');if(a>b)throw Error('Saldo virtual insuficiente. Puedes editarlo en Configuración.');return String(b-a);}
export function formatCredits(value){return new Intl.NumberFormat('es-DO').format(parseCredits(value));}
