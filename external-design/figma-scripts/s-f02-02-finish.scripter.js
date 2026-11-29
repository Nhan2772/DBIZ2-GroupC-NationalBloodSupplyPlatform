// NBSP S-F02-02 – finish the frames drawn on 29/11/2026. Run in Figma with the "Scripter" plugin.
// 1) names each frame as its PNG file and adds PNG 1x export settings;
// 2) moves the 16 frames out of the section onto the page and deletes the section
//    (its white background and title), so only the screens remain.
const MAP=[['7:4','7:220','default'],['7:482','7:556','empty'],['7:668','7:809','loading'],['7:988','7:1067','error'],['7:1186','7:1265','error-denied'],['7:1378','7:1599','success'],['7:1868','7:2033','hospital-default'],['7:2236','7:2449','ops-default']];
const EX=[{format:'PNG',constraint:{type:'SCALE',value:1}}];const done=[];let sec=null;
for(const [a,b,key] of MAP){
 for(const [id,name] of [[a,'s-f02-02-'+key],[b,'s-f02-02-'+key+'-numbered']]){
  const n=await figma.getNodeByIdAsync(id);if(!n||n.type!=='FRAME'){done.push(name+': NOT FOUND');continue;}
  n.name=name;n.exportSettings=EX;
  if(n.parent&&n.parent.type==='SECTION'){sec=n.parent;const x=n.absoluteTransform[0][2],y=n.absoluteTransform[1][2];figma.currentPage.appendChild(n);n.x=x;n.y=y;}
  done.push(name+': ok');}}
if(sec&&sec.children.every(c=>c.type==='TEXT')){sec.remove();done.push('section removed');}else if(sec){done.push('section kept: it still holds non-text layers');}
print(done.join('\n'));
