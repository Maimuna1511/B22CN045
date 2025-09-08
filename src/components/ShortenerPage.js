import React, {useState} from 'react';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import ShortenForm from './ShortenForm';
import ShortLinkList from './ShortLinkList';
import { log } from '../loggingMiddleware';

export default function ShortenerPage(){
  const [created, setCreated] = useState([]);

  const handleCreated = (items) => {
    setCreated(items);
    log('CREATE_SHORTLINKS', {count: items.length, items});
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <Paper sx={{p:2}}>
          <Typography variant="h6" gutterBottom>URL Shortener</Typography>
          <ShortenForm onCreated={handleCreated} />
        </Paper>
      </Grid>
      <Grid item xs={12} md={6}>
        <Paper sx={{p:2}}>
          <Typography variant="h6" gutterBottom>Recently Created</Typography>
          <ShortLinkList items={created} />
        </Paper>
      </Grid>
    </Grid>
  );
}
