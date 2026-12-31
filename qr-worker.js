// Decode photos/frames away from the application's authentication context.
try { importScripts('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'); } catch(e) { postMessage({error:'Libreria QR non disponibile. Incolla il link Spotify oppure riprova.'}); }
onmessage = ({data}) => { try { const result=self.jsQR(new Uint8ClampedArray(data.pixels),data.width,data.height,{inversionAttempts:'attemptBoth'}); postMessage({id:data.id,value:result?.data||null}); } catch(e) { postMessage({id:data.id,error:'Impossibile leggere il QR.'}); }};
