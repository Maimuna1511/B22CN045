// Logging middleware used by the app. Do not use console.log anywhere else.
const STORAGE_KEY = 'affordmed_logs';

function _saveLog(entry){
  try{
    const raw = localStorage.getItem(STORAGE_KEY) || '[]';
    const arr = JSON.parse(raw);
    arr.push(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
  }catch(e){
    // silently fail to avoid console usage
  }
}

export function log(action, payload = {}){
  const entry = {
    action,
    payload,
    at: new Date().toISOString()
  };
  _saveLog(entry);
  return entry;
}

export function readLogs(){
  try{
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  }catch(e){
    return [];
  }
}
