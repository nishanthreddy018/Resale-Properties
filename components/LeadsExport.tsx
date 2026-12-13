"use client";
export type LeadRow={name:string;mobile:string;email:string;property:string;date:string;status:string};
const cell=(v:string)=>{const x=/^[=+\-@\t\r]/.test(v)&&!/^\+?\d+$/.test(v)?"'"+v:v;return `"${x.replace(/"/g,'""')}"`}; // guards against spreadsheet formula injection
export default function LeadsExport({rows}:{rows:LeadRow[]}){
 return <button disabled={!rows.length} className="btn !py-1.5 text-sm disabled:opacity-50" onClick={()=>{
  const head=["Visitor Name","Mobile Number","Email","Property","Preferred Date","Status"];
  const csv=[head,...rows.map(r=>[r.name,r.mobile,r.email,r.property,r.date,r.status])].map(r=>r.map(cell).join(",")).join("\r\n");
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}));
  a.download=`site-visit-leads-${new Date().toISOString().slice(0,10)}.csv`; a.click(); URL.revokeObjectURL(a.href)}}>Export CSV ({rows.length})</button>}
