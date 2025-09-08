import React, {useState, useEffect} from 'react';
import { Box, TextField, Button, Stack, Alert } from '@mui/material';
import { isValidUrl, generateCode, nowISO } from '../utils';
import { log } from '../loggingMiddleware';

const STORAGE_KEY = 'affordmed_shortlinks';

function readLinks(){ try{ return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'); }catch(e){ return []; } }
function saveLinks(arr){ localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); }

export default function ShortenForm({onCreated}){
  // initialize 5 rows
  const emptyRow = {longUrl:'', minutes:'', customCode:''};
  const [rows, setRows] = useState(Array.from({length:5}, ()=> ({...emptyRow})));
  const [error, setError] = useState('');
  const [successItems, setSuccessItems] = useState([]);

  useEffect(()=>{ setError(''); },[rows]);

  const handleChange = (idx, field, value) => {
    const copy = rows.map(r=>({...r}));
    copy[idx][field]=value;
    setRows(copy);
  };

  const validateAndCreate = () => {
    setError('');
    const toProcess = rows.filter(r=>r.longUrl.trim() !== '');
    if(toProcess.length===0){ setError('Please provide at least one URL.'); return; }
    if(toProcess.length>5){ setError('Maximum 5 URLs allowed.'); return; }

    const existing = readLinks();
    const created = [];

    for(const r of toProcess){
      if(!isValidUrl(r.longUrl)) { setError('One or more URLs are invalid.'); return; }
      let minutes = parseInt(r.minutes || '30', 10);
      if(isNaN(minutes) || minutes<=0) minutes = 30;
      // custom code check
      let code = r.customCode && r.customCode.trim() ? r.customCode.trim() : generateCode(6);
      // ensure alphanumeric
      if(!/^[0-9A-Za-z]+$/.test(code)){ setError('Custom shortcode must be alphanumeric.'); return; }
      // uniqueness
      while(existing.find(e=>e.code===code) || created.find(e=>e.code===code)){
        // collision; if user supplied custom -> error
        if(r.customCode && r.customCode.trim()){ setError(`Shortcode "${code}" already taken.`); return; }
        code = generateCode(6);
      }
      const createdAt = nowISO();
      const expiresAt = new Date(Date.now() + minutes*60000).toISOString();
      const item = { code, longUrl: r.longUrl.trim(), createdAt, expiresAt, clicks: [] };
      existing.push(item);
      created.push(item);
    }

    saveLinks(existing);
    setSuccessItems(created);
    onCreated(created);
    log('BULK_CREATE', {count: created.length, codes: created.map(c=>c.code)});
    // reset rows
    setRows(Array.from({length:5}, ()=> ({...emptyRow})));
  };

  return (
    <Box>
      {error && <Alert severity="error" sx={{mb:2}}>{error}</Alert>}
      <Stack spacing={2}>
        {rows.map((r, idx)=>(
          <Box key={idx} sx={{display:'flex', gap:1}}>
            <TextField label={`Long URL #${idx+1}`} value={r.longUrl}
              onChange={e=>handleChange(idx,'longUrl',e.target.value)} fullWidth />
            <TextField label="Validity (mins)" sx={{width:140}} value={r.minutes}
              onChange={e=>handleChange(idx,'minutes',e.target.value)} />
            <TextField label="Custom shortcode" sx={{width:180}} value={r.customCode}
              onChange={e=>handleChange(idx,'customCode',e.target.value)} />
          </Box>
        ))}
        <Box sx={{display:'flex', gap:1}}>
          <Button variant="contained" onClick={validateAndCreate}>Create Shortlinks</Button>
          <Button variant="outlined" onClick={()=>{ setRows(Array.from({length:5}, ()=> ({...emptyRow}))); setError('');}}>Reset</Button>
        </Box>
        {successItems.length>0 && (
          <Box>
            <Alert severity="success">Created {successItems.length} shortlink(s).</Alert>
          </Box>
        )}
      </Stack>
    </Box>
  );
}
