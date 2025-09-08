// utility helpers
export function isValidUrl(str){
  try{
    const u = new URL(str);
    return ['http:','https:'].includes(u.protocol);
  }catch(e){
    return false;
  }
}

const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
export function generateCode(length = 6){
  let s = '';
  for(let i=0;i<length;i++) s += ALPHABET[Math.floor(Math.random()*ALPHABET.length)];
  return s;
}

export function nowISO(){ return new Date().toISOString(); }
