// NBSP S-F02-02 – finish the frames drawn on 29/11/2026: name each frame as its PNG file,
// add PNG 1x export settings and a caption above each row. Run in Figma with the "Scripter" plugin.
await figma.loadFontAsync({family:'Inter',style:'Semi Bold'});
const MAP=[['7:4','7:220','default','Default (Dept)'],['7:482','7:556','empty','Empty (Dept)'],['7:668','7:809','loading','Loading (Dept)'],['7:988','7:1067','error','Error – read failed (Dept)'],['7:1186','7:1265','error-denied','Error – permission denied (Hospital Staff)'],['7:1378','7:1599','success','Success (Dept)'],['7:1868','7:2033','hospital-default','Default (Hospital Staff)'],['7:2236','7:2449','ops-default','Default (NBC Operations)']];
const EX=[{format:'PNG',constraint:{type:'SCALE',value:1}}];const done=[];
for(const [a,b,key,label] of MAP){const f=await figma.getNodeByIdAsync(a),n=await figma.getNodeByIdAsync(b);if(!f||!n||f.type!=='FRAME'||n.type!=='FRAME'){done.push(key+': NOT FOUND');continue;}
 f.name='s-f02-02-'+key;n.name='s-f02-02-'+key+'-numbered';f.exportSettings=EX;n.exportSettings=EX;
 const old=f.parent.findChildren(c=>c.type==='TEXT'&&c.name==='Caption '+key);old.forEach(c=>c.remove());
 const t=figma.createText();t.name='Caption '+key;t.fontName={family:'Inter',style:'Semi Bold'};t.fontSize=18;t.characters=label+'  ·  '+f.name+'.png  |  '+n.name+'.png';t.fills=[{type:'SOLID',color:{r:0.37,g:0.4,b:0.38}}];f.parent.appendChild(t);t.x=f.x;t.y=f.y-40;done.push(key+': ok');}
print(done.join('\n'));
