import React, {useEffect} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { log } from '../loggingMiddleware';

const STORAGE_KEY = 'affordmed_shortlinks';
function readLinks(){ try{ return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'); }catch(e){ return []; } }
function saveLinks(arr){ localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); }

export default function RedirectHandler(){
  const { code } = useParams();
  const navigate = useNavigate();

  useEffect(()=>{
    const links = readLinks();
    const item = links.find(l => l.code === code);
    if(!item){
      log('REDIRECT_NOT_FOUND', {code});
      // show a friendly page for not found
      navigate('/', {replace:true});
      return;
    }
    // check expiry
    if(new Date(item.expiresAt) < new Date()){
      log('REDIRECT_EXPIRED', {code});
      // remove expired
      const remaining = links.filter(l=>l.code!==code);
      saveLinks(remaining);
      navigate('/', {replace:true});
      return;
    }

    // record click: timestamp, referrer, geolocation (if permission)
    const click = { at: new Date().toISOString(), source: document.referrer || 'direct', location: null };
    try{
      if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(pos=>{
          click.location = `${pos.coords.latitude.toFixed(3)},${pos.coords.longitude.toFixed(3)}`;
          item.clicks.push(click);
          saveLinks(links);
          log('CLICK', {code, click});
          // perform redirect after logging
          window.location.href = item.longUrl;
        }, err=>{
          item.clicks.push(click);
          saveLinks(links);
          log('CLICK_NO_GEO', {code, click, error: err.message});
          window.location.href = item.longUrl;
        }, {timeout:3000});
      }else{
        item.clicks.push(click);
        saveLinks(links);
        log('CLICK_NO_GEO_SUPPORT', {code, click});
        window.location.href = item.longUrl;
      }
    }catch(e){
      item.clicks.push(click);
      saveLinks(links);
      log('CLICK_ERROR', {code, click, error: e.message});
      window.location.href = item.longUrl;
    }
  },[code, navigate]);

  return <div>Redirecting...</div>;
}
