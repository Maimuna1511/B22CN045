import React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { Link as RouterLink } from 'react-router-dom';
import Link from '@mui/material/Link';
import format from 'date-fns/format';

export default function ShortLinkList({items=[]}){
  if(items.length===0) return <div>No links yet.</div>;
  return (
    <List>
      {items.map(it=>(
        <ListItem key={it.code} divider>
          <ListItemText
            primary={<Link component={RouterLink} to={`/${it.code}`}>{window.location.origin}/{it.code}</Link>}
            secondary={`Expires: ${format(new Date(it.expiresAt),'yyyy-MM-dd HH:mm:ss')}`}
          />
        </ListItem>
      ))}
    </List>
  );
}
