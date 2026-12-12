export default function TrendChart({data}:{data:{label:string;value:number}[]}){
 const max=Math.max(1,...data.map(d=>d.value)), W=64, H=120;
 return <svg viewBox={`0 0 ${data.length*W} ${H+36}`} role="img" aria-label={`Unique visitors, last 7 days: ${data.map(d=>`${d.label} ${d.value}`).join(", ")}`} className="w-full max-w-xl">
  {data.map((d,i)=>{const h=Math.round(d.value/max*H);return <g key={d.label}>
   <rect x={i*W+10} y={H-h+16} width={W-20} height={Math.max(h,2)} rx={6} fill="var(--brand)"/>
   <text x={i*W+W/2} y={H-h+10} textAnchor="middle" fontSize="11" fill="currentColor">{d.value}</text>
   <text x={i*W+W/2} y={H+32} textAnchor="middle" fontSize="11" fill="currentColor" opacity=".6">{d.label}</text></g>})}</svg>}
