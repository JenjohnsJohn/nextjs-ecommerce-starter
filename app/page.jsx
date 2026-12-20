'use client';
import {useState} from 'react';
export default function Basket(){
  const [n,set]=useState(0);
  return <main><h1>Roasted coffee</h1><p>€12 per bag</p>
    <button onClick={()=>set(n+1)}>Add bag</button>
    <button disabled={!n} onClick={()=>set(n-1)}>Remove bag</button>
    <p aria-live="polite">{n} bags · €{n*12}</p></main>
}
