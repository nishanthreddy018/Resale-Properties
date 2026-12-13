// In-memory limiter: fine for one instance. On Vercel (multi-instance) swap for @upstash/ratelimit.
const hits = new Map<string,{n:number;t:number}>();
export function limit(key:string,max=5,windowMs=60_000){const now=Date.now(),h=hits.get(key);
 if(!h||now-h.t>windowMs){hits.set(key,{n:1,t:now});return true}
 return ++h.n<=max}
