import React, {useState, useEffect} from 'react';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';
import { log } from '../loggingMiddleware';
import format from 'date-fns/format';

const STORAGE_KEY = 'affordmed_shortlinks';
function readLinks(){ try{ return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'); }catch(e){ return []; } }

export default function StatsPage(){
  const [links, setLinks] = useState([]);

  useEffect(()=>{
    setLinks(readLinks());
    log('VIEW_STATS', {});
  },[]);

  return (
    <Paper sx={{p:2}}>
      <Typography variant="h6" gutterBottom>All Shortened URLs</Typography>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Short URL</TableCell>
            <TableCell>Original URL</TableCell>
            <TableCell>Created</TableCell>
            <TableCell>Expires</TableCell>
            <TableCell>Clicks</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {links.map(l=>(
            <TableRow key={l.code}>
              <TableCell>{window.location.origin}/{l.code}</TableCell>
              <TableCell><a href={l.longUrl} target="_blank" rel="noreferrer">{l.longUrl}</a></TableCell>
              <TableCell>{format(new Date(l.createdAt),'yyyy-MM-dd HH:mm:ss')}</TableCell>
              <TableCell>{format(new Date(l.expiresAt),'yyyy-MM-dd HH:mm:ss')}</TableCell>
              <TableCell>
                {l.clicks.length}
                {l.clicks.length>0 && (
                  <details>
                    <summary>Details</summary>
                    <ul>
                      {l.clicks.map((c,idx)=>(
                        <li key={idx}>{format(new Date(c.at),'yyyy-MM-dd HH:mm:ss')} - source:{c.source||'unknown'} - loc:{c.location||'unknown'}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
