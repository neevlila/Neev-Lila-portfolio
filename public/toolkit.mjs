const $=id=>document.getElementById(id);
const show=(id,msg)=>{$(id).textContent=msg};
function csvParse(s){
 const rows=[];let row=[],v='',state=0;
 s=s.replace(/^\uFEFF/,'');
 for(let i=0;i<s.length;i++){const c=s[i];if(state===1){if(c==='"'){if(s[i+1]==='"'){v+='"';i++}else state=2}else v+=c;continue}
 if(state===2&&c!==','&&c!=='\r'&&c!=='\n')throw Error('Unexpected character after closing quote');
 if(c==='"'){if(v||state===2)throw Error('Unexpected quote in unquoted field');state=1}
 else if(c===','){row.push(v);v='';state=0}
 else if(c==='\n'||c==='\r'){if(c==='\r'&&s[i+1]==='\n')i++;row.push(v);rows.push(row);row=[];v='';state=0}
 else v+=c;
 if(rows.length>100001)throw Error('Limit: 100,000 data rows')}
 if(state===1)throw Error('Unclosed quoted field');if(v||row.length||state===2){row.push(v);rows.push(row)}return rows;
}
function profile(s){const rows=csvParse(s);if(rows.length<2)throw Error('Include a header and at least one data row');const h=rows.shift();if(h.length>200)throw Error('Limit: 200 columns');if(h.some(x=>!x.trim())||new Set(h).size!==h.length)throw Error('Headers must be nonempty and unique');if(rows.some(r=>r.length!==h.length))throw Error('Rows have inconsistent column counts');const seen=new Set();let duplicates=0;const cols=h.map(name=>({name,missing:0,numeric:0,nonempty:0,min:Infinity,max:-Infinity,sum:0,distinct:new Set()}));for(const r of rows){const key=JSON.stringify(r);if(seen.has(key))duplicates++;seen.add(key);r.forEach((raw,i)=>{let c=cols[i],v=raw.trim();if(!v){c.missing++;return}c.nonempty++;c.distinct.add(v);if(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(v)&&Number.isFinite(Number(v))){let n=Number(v);c.numeric++;c.min=Math.min(c.min,n);c.max=Math.max(c.max,n);c.sum+=n}})}return {rows:rows.length,columns:h.length,duplicates,fields:cols.map(c=>({column:c.name,missing:c.missing,distinct:c.distinct.size,numeric:c.numeric,mean:c.numeric&&Number.isFinite(c.sum/c.numeric)?c.sum/c.numeric:null,min:c.numeric?c.min:null,max:c.numeric?c.max:null}))}}
function costs(input,output,requests,inPrice,outPrice){let a=[input,output,requests,inPrice,outPrice];if(a.some(n=>!Number.isFinite(n)||n<0)||a.slice(0,3).some(n=>!Number.isSafeInteger(n)))throw Error('Enter nonnegative finite rates and whole token/request counts');let i=input*requests*inPrice/1e6,o=output*requests*outPrice/1e6;if(!Number.isFinite(i+o))throw Error('Values exceed calculation range');return {input:i,output:o,total:i+o}}
function metrics(tp,tn,fp,fn){if([tp,tn,fp,fn].some(n=>!Number.isSafeInteger(n)||n<0))throw Error('Enter nonnegative whole counts');const total=tp+tn+fp+fn;if(!Number.isSafeInteger(total))throw Error('Total too large');const div=(a,b)=>b?a/b:null;return {accuracy:div(tp+tn,total),precision:div(tp,tp+fp),recall:div(tp,tp+fn),specificity:div(tn,tn+fp),f1:div(2*tp,2*tp+fp+fn)}}
const bind=(id,fn)=>{if($(id))$(id).addEventListener('submit',async e=>{e.preventDefault();try{await fn()}catch(err){show('result',err.message)}})};
if(typeof document!=='undefined'){
bind('cost',()=>{const n=id=>{if($(id).value.trim()==='')throw Error('All fields are required');return Number($(id).value)};const r=costs(n('input'),n('output'),n('requests'),n('inPrice'),n('outPrice'));show('result',Object.entries(r).map(([k,v])=>k+': $'+v.toFixed(6)).join('\n'))});
bind('csv',async()=>{const f=$('file').files[0];if(f&&f.size>2*1024*1024)throw Error('Maximum file size: 2 MiB');let s=f?await f.text():$('csvtext').value;if(s.length>2*1024*1024)throw Error('Maximum text size: 2 MiB');show('result',JSON.stringify(profile(s),null,2))});
bind('json',()=>{if($('raw').value.length>500000)throw Error('Maximum input: 500,000 characters');show('result',JSON.stringify(JSON.parse($('raw').value),null,2))});
bind('metrics',()=>{const ids=['tp','tn','fp','fn'];if(ids.some(id=>$(id).value.trim()===''))throw Error('All counts are required');const r=metrics(...ids.map(id=>Number($(id).value)));show('result',Object.entries(r).map(([k,v])=>k+': '+(v===null?'Undefined':(100*v).toFixed(2)+'%')).join('\n'))});
}
export {csvParse,profile,costs,metrics};
