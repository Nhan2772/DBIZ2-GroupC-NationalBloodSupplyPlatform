// NBSP wireframe script – run in Figma with the "Scripter" plugin (paste, then Run).
// Works without the Figma MCP: creates editable frames on the current page.
if(!figma.createAutoLayout)figma.createAutoLayout=function(dir){const f=figma.createFrame();f.layoutMode=dir||'HORIZONTAL';f.primaryAxisSizingMode='AUTO';f.counterAxisSizingMode='AUTO';f.fills=[];f.clipsContent=false;return f;};
await Promise.all(['Regular','Medium','Semi Bold','Bold'].map(s=>figma.loadFontAsync({family:'Inter',style:s})));
const C=h=>({r:parseInt(h.slice(0,2),16)/255,g:parseInt(h.slice(2,4),16)/255,b:parseInt(h.slice(4,6),16)/255});
const P=h=>[{type:'SOLID',color:C(h)}];
const K={green:'1E5C3B',greenL:'E4F2E8',ink:'1B1F1D',gray:'5F6661',muted:'8A918C',line:'E2E5E2',bg:'EEF0EE',panel:'F6F7F6',white:'FFFFFF',warnBg:'FDF1EC',warnBd:'F2C7B8',warn:'B5381C',errBg:'FEF3F2',errBd:'F5C2BC',err:'B42318',infBg:'EEF3FB',infBd:'C9D7F0',inf:'1F4E99',okBg:'E8F5EC',okBd:'BFE0C9',skel:'E3E6E3',badge:'2F4BE0'};
function T(s,size,w,col){const t=figma.createText();t.fontName={family:'Inter',style:w||'Regular'};t.fontSize=size||14;t.characters=s;t.fills=P(col||K.ink);return t;}
function AL(dir,o){o=o||{};const f=figma.createAutoLayout(dir);f.fills=[];if(o.gap!=null)f.itemSpacing=o.gap;if(o.pad!=null){const p=Array.isArray(o.pad)?o.pad:[o.pad,o.pad,o.pad,o.pad];f.paddingTop=p[0];f.paddingRight=p[1];f.paddingBottom=p[2];f.paddingLeft=p[3];}if(o.fill)f.fills=P(o.fill);if(o.stroke){f.strokes=P(o.stroke);f.strokeWeight=1;}if(o.r)f.cornerRadius=o.r;if(o.name)f.name=o.name;if(o.align)f.counterAxisAlignItems=o.align;if(o.justify)f.primaryAxisAlignItems=o.justify;return f;}
function add(p,c,fill){p.appendChild(c);if(fill){c.layoutSizingHorizontal='FILL';if(c.type==='TEXT')c.textAutoResize='HEIGHT';}return c;}
function W(t,w){t.textAutoResize='HEIGHT';t.resize(w,t.height);return t;}
function Btn(label,kind,name){const s={primary:[K.green,null,K.white],secondary:[K.white,K.line,K.green],tonal:[K.greenL,null,K.green],disabled:[K.skel,null,K.muted]}[kind];const b=AL('HORIZONTAL',{pad:[11,18,11,18],r:10,fill:s[0],stroke:s[1],align:'CENTER',justify:'CENTER',name:name||label});add(b,T(label,13,'Semi Bold',s[2]));return b;}
function Chip(label,kind){const s={warn:[K.warnBg,K.warn],neutral:[K.bg,K.gray],ok:[K.okBg,K.green],err:[K.errBg,K.err],info:[K.infBg,K.inf]}[kind||'neutral'];const c=AL('HORIZONTAL',{pad:[4,10,4,10],r:999,fill:s[0],name:'Chip'});add(c,T(label,11,'Semi Bold',s[1]));return c;}
function Select(label,value,dis){const v=AL('VERTICAL',{gap:6,name:'Select '+label});add(v,T(label,12,'Semi Bold',K.ink));const b=AL('HORIZONTAL',{pad:[11,12,11,12],r:10,stroke:K.line,fill:dis?K.panel:K.white,justify:'SPACE_BETWEEN',align:'CENTER'});add(v,b,true);add(b,T(value,14,'Regular',dis?K.muted:K.ink));add(b,T('⌄',14,'Regular',K.muted));return v;}
function Banner(kind,title,body,name){const s={warn:[K.warnBg,K.warnBd,K.warn,'!'],err:[K.errBg,K.errBd,K.err,'!'],info:[K.infBg,K.infBd,K.inf,'i'],ok:[K.okBg,K.okBd,K.green,'✓']}[kind];const b=AL('HORIZONTAL',{pad:14,gap:10,r:12,fill:s[0],stroke:s[1],name:name});add(b,T(s[3],15,'Bold',s[2]));const v=AL('VERTICAL',{gap:4});add(b,v,true);add(v,T(title,13,'Semi Bold',s[2]),true);if(body)add(v,T(body,12,'Regular',K.gray),true);return b;}
function KV(rows,name){const v=AL('VERTICAL',{gap:0,name:name});for(const [k,val] of rows){const r=AL('HORIZONTAL',{pad:[11,0,11,0],justify:'SPACE_BETWEEN',align:'CENTER'});r.strokes=P(K.line);r.strokeTopWeight=0;r.strokeLeftWeight=0;r.strokeRightWeight=0;r.strokeBottomWeight=1;add(v,r,true);add(r,T(k,13,'Regular',K.gray));add(r,T(val,13,'Semi Bold',K.ink));}return v;}
function Table(cols,rows,name,skeleton){const t=AL('VERTICAL',{name:name,r:10});const hdr=AL('HORIZONTAL',{pad:[12,10,12,10],fill:K.panel,r:8,align:'CENTER'});add(t,hdr,true);cols.forEach(([c,w])=>{const x=W(T(c,12,'Semi Bold',K.gray),w);hdr.appendChild(x);});for(const row of rows){const r=AL('HORIZONTAL',{pad:[12,10,12,10],align:'CENTER'});r.strokes=P(K.line);r.strokeTopWeight=0;r.strokeLeftWeight=0;r.strokeRightWeight=0;r.strokeBottomWeight=1;add(t,r,true);row.forEach((cell,i)=>{const w=cols[i][1];if(skeleton){const box=figma.createFrame();box.resize(Math.min(w-20,90),12);box.cornerRadius=6;box.fills=P(K.skel);const wrap=AL('HORIZONTAL');wrap.resize(w,16);wrap.primaryAxisSizingMode='FIXED';wrap.counterAxisSizingMode='AUTO';wrap.appendChild(box);r.appendChild(wrap);}else if(cell&&cell.chip){const wrap=AL('HORIZONTAL');wrap.resize(w,20);wrap.primaryAxisSizingMode='FIXED';wrap.counterAxisSizingMode='AUTO';wrap.appendChild(Chip(cell.chip,cell.kind));r.appendChild(wrap);}else{r.appendChild(W(T(String(cell),13,i===0?'Semi Bold':'Regular',K.ink),w));}});}return t;}
function Card(x,y,w,name){const c=AL('VERTICAL',{pad:24,gap:18,r:18,fill:K.white,stroke:K.line,name:name});c.resize(w,100);c.primaryAxisSizingMode='AUTO';c.x=x;c.y=y;return c;}
function Heading(title,sub,name,chip){const v=AL('VERTICAL',{gap:6,name:name});if(chip){const r=AL('HORIZONTAL',{gap:10,align:'CENTER'});add(v,r,true);add(r,T(title,22,'Semi Bold',K.ink));r.appendChild(Chip(chip,'info'));}else add(v,T(title,22,'Semi Bold',K.ink),true);if(sub)add(v,T(sub,13,'Regular',K.gray),true);return v;}
function Panel(title,body,name,fill){const p=AL('VERTICAL',{pad:16,gap:6,r:12,fill:fill||K.panel,stroke:K.line,name:name});add(p,T(title,13,'Semi Bold',K.ink),true);add(p,T(body,12,'Regular',K.gray),true);return p;}
function Skel(w,h,r){const b=figma.createFrame();b.resize(w,h);b.cornerRadius=r||6;b.fills=P(K.skel);return b;}
function drop(){const v=figma.createVector();v.vectorPaths=[{windingRule:'NONZERO',data:'M 9 0 C 9 0 1 10 1 15 C 1 19.4 4.6 23 9 23 C 13.4 23 17 19.4 17 15 C 17 10 9 0 9 0 Z'}];v.fills=[];v.strokes=P(K.green);v.strokeWeight=2;return v;}
const ROLE={
 dept:{org:'[Đơn vị NBC]',role:'Bộ phận Lưu trữ & Phân phối máu NBC',group:'BỘ PHẬN LƯU TRỮ & PHÂN PHỐI MÁU NBC',menu:['Hàng đợi yêu cầu','Tổng quan tồn kho','Đơn vị máu gần hết hạn']},
 ops:{org:'[Đơn vị NBC]',role:'Điều hành NBC (chỉ đọc)',group:'ĐIỀU HÀNH NBC',menu:['Tổng quan tồn kho','Dự báo đã duyệt']},
 hosp:{org:'[Bệnh viện]',role:'Nhân viên bệnh viện',group:'NHÂN VIÊN BỆNH VIỆN',menu:['Tạo yêu cầu máu','Yêu cầu & lô hàng','Ghi nhận sử dụng máu','Tổng quan tồn kho','Nhu cầu máu dự kiến','Phản hồi xác minh']}};
function Frame(name){const f=figma.createFrame();f.name=name;f.resize(1440,1024);f.fills=P(K.bg);f.clipsContent=true;return f;}
function Shell(f,roleKey,active,crumbs,title,sub,main,side){
 const R=ROLE[roleKey];
 const H=Math.max(1024,Math.ceil(Math.max(main.y+main.height,side?side.y+side.height:0)+48));f.resize(1440,H);
 const sb=figma.createFrame();sb.name='#2 Sidebar';sb.resize(235,H-32);sb.x=16;sb.y=16;sb.cornerRadius=16;sb.fills=P(K.panel);f.appendChild(sb);
 const br=AL('HORIZONTAL',{gap:12,align:'CENTER',name:'#1 NBSP brand'});br.appendChild(drop());const bt=AL('VERTICAL',{gap:2});br.appendChild(bt);bt.appendChild(T('NBSP',20,'Bold',K.green));bt.appendChild(T('Chuỗi cung ứng máu',11,'Regular',K.gray));sb.appendChild(br);br.x=22;br.y=26;
 const gl=W(T(R.group,11,'Bold',K.gray),195);sb.appendChild(gl);gl.x=20;gl.y=104;
 const mn=AL('VERTICAL',{gap:6});mn.resize(203,10);mn.primaryAxisSizingMode='AUTO';sb.appendChild(mn);mn.x=16;mn.y=104+gl.height+16;
 for(const m of R.menu){const on=m===active;const it=AL('HORIZONTAL',{pad:[12,12,12,14],r:10,fill:on?K.greenL:null});add(mn,it,true);add(it,T(m,15,on?'Semi Bold':'Regular',on?K.green:K.ink),true);if(on){const bar=Skel(4,26,2);bar.fills=P(K.green);it.appendChild(bar);bar.layoutPositioning='ABSOLUTE';bar.x=0;bar.y=10;}}
 const ln=Skel(179,1,0);ln.fills=P(K.line);sb.appendChild(ln);ln.x=28;ln.y=H-32-112;
 const ft=W(T('Nền tảng quản lý chuỗi cung ứng máu\nGiao diện theo quyền truy cập',12,'Regular',K.gray),180);sb.appendChild(ft);ft.x=28;ft.y=H-32-96;
 const tb=figma.createFrame();tb.name='Top bar';tb.resize(1157,64);tb.x=267;tb.y=16;tb.cornerRadius=16;tb.fills=P(K.panel);f.appendChild(tb);
 const ac=AL('HORIZONTAL',{gap:12,align:'CENTER',name:'#3 Account header'});ac.appendChild(T(R.org,13,'Bold',K.ink));ac.appendChild(T(R.role,13,'Regular',K.gray));tb.appendChild(ac);ac.x=24;ac.y=(64-ac.height)/2;
 const lo=Btn('Đăng xuất','secondary','#4 Đăng xuất');tb.appendChild(lo);lo.x=1157-24-lo.width;lo.y=(64-lo.height)/2;
 const cr=AL('HORIZONTAL',{gap:6,name:'#5 Breadcrumb'});crumbs.forEach((c,i)=>{if(i)cr.appendChild(T('/',13,'Regular',K.muted));cr.appendChild(T(c[0],13,'Regular',c[1]?K.green:K.gray));});f.appendChild(cr);cr.x=282;cr.y=106;
 const tt=T(title,32,'Bold',K.ink);tt.name='#6 '+title;f.appendChild(tt);tt.x=282;tt.y=128;
 const st=T(sub,15,'Regular',K.gray);st.name='#7 Subtitle';f.appendChild(st);st.x=282;st.y=176;
 f.appendChild(main);if(side)f.appendChild(side);
 const fn=T('NBSP · Dữ liệu minh họa, không phải số liệu thực tế',11,'Regular',K.muted);f.appendChild(fn);fn.x=1424-fn.width-24;fn.y=H-40;
 return f;}
function Badge(n){const b=AL('HORIZONTAL',{r:11,fill:K.badge,align:'CENTER',justify:'CENTER',name:'Badge '+n});b.resize(22,22);b.primaryAxisSizingMode='FIXED';b.counterAxisSizingMode='FIXED';b.appendChild(T(String(n),10,'Bold',K.white));b.strokes=P(K.white);b.strokeWeight=1.5;return b;}
function Numbered(f){const c=f.clone();c.name=f.name+' – numbered';const fb=c.absoluteBoundingBox;const nodes=c.findAll(n=>/^#\d+ /.test(n.name));const shown=[];const placed=[];
 for(const n of nodes){const num=parseInt(n.name.slice(1));const bb=n.absoluteBoundingBox;const x=bb.x-fb.x,y=bb.y-fb.y;let bx,by;
  if(num===2||n.name.includes('card')){bx=x+bb.width-30;by=y+10;}else{bx=x-26;by=y+Math.max(0,Math.min(6,(bb.height-22)/2));}
  for(const p of placed){if(Math.abs(p[0]-bx)<24&&Math.abs(p[1]-by)<24)by=p[1]+24;}
  placed.push([bx,by]);const b=Badge(num);c.appendChild(b);b.x=Math.max(2,bx);b.y=Math.max(2,by);shown.push(num);}
 return {node:c,shown:[...new Set(shown)].sort((a,b)=>a-b)};}
const UNITS=[['[ĐV-001]','O−','22/11/2026',1,'Kho A · Kệ 02'],['[ĐV-002]','A+','23/11/2026',2,'Kho A · Kệ 05'],['[ĐV-003]','B+','24/11/2026',3,'Kho B · Kệ 01'],['[ĐV-004]','O+','26/11/2026',5,'Kho B · Kệ 04'],['[ĐV-005]','AB+','27/11/2026',6,'Kho C · Kệ 02']];
const COLS=[['Mã đơn vị',140],['Nhóm',90],['Hạn dùng ↑',140],['Còn lại',110],['Vị trí lưu trữ',170]];
function Strip(calc){const b=AL('HORIZONTAL',{pad:[12,14,12,14],r:10,fill:K.panel,justify:'SPACE_BETWEEN',align:'CENTER',name:'#11 Data-freshness strip'});const l=AL('HORIZONTAL',{gap:4});b.appendChild(l);l.appendChild(T('Tính số ngày còn lại:',12,'Regular',K.gray));if(calc==='skel')l.appendChild(Skel(110,12));else l.appendChild(T(calc,12,'Semi Bold',K.ink));const r=AL('HORIZONTAL',{gap:4});b.appendChild(r);r.appendChild(T('Đồng bộ gần nhất:',12,'Regular',K.gray));r.appendChild(T(calc==='—'?'—':'21/11/2026 14:00',12,'Semi Bold',K.ink));return b;}
function S0203(o){
 const st=o.state,hosp=o.role==='hosp';
 const f=Frame('S-F02-03 / '+o.label);
 const m=Card(283,219,742,'#8 Primary task card');
 add(m,Heading('Danh sách đơn vị máu gần hết hạn','Tiêu chí được xác định từ ngưỡng cảnh báo đã cấu hình; không đặt số ngày cố định trên UI.','#10 Danh sách đơn vị máu gần hết hạn'),true);
 if(st==='loading')add(m,Banner('info','Đang tải danh sách đơn vị máu','Hệ thống đang truy vấn đơn vị khả dụng và tính số ngày còn lại.','#22 Loading banner'),true);
 if(st==='error')add(m,Banner('err','Không tải được danh sách đơn vị máu gần hết hạn','Không xác định được kết quả truy vấn; không hiển thị 0 thay cho dữ liệu chưa tải.','#23 List-query error banner'),true);
 if(st==='denied')add(m,Banner('err','Tài khoản không có quyền truy cập nội dung này.','Danh sách đơn vị máu gần hết hạn chỉ dành cho Bộ phận Lưu trữ & Phân phối máu NBC.','#23 List-query error banner'),true);
 if(st==='success')add(m,Banner('ok','Đã tải lại danh sách thành công','Số ngày còn lại được tính lại; không có trạng thái đơn vị nào thay đổi.','#27 Successful reload status'),true);
 if(st!=='denied')add(m,Strip(st==='loading'?'skel':st==='error'?'—':st==='success'?'21/11/2026 14:45':'21/11/2026 14:30'),true);
 if(st==='default'||st==='success'){
  const h=AL('HORIZONTAL',{justify:'SPACE_BETWEEN',align:'CENTER'});add(m,h,true);const ht=T('Danh sách theo hạn dùng',17,'Semi Bold',K.ink);ht.name='#12 Danh sách theo hạn dùng';h.appendChild(ht);h.appendChild(Btn('Làm mới danh sách','secondary','#13 Làm mới danh sách'));
  const nt=T('Hạn dùng tăng dần (sớm nhất trước)',12,'Regular',K.gray);nt.name='#14 Fixed-sort note';add(m,nt,true);
  add(m,Table(COLS,UNITS.map(u=>[u[0],u[1],u[2],{chip:u[3]+' ngày',kind:u[3]<=2?'warn':'neutral'},u[4]]),'#15 Blood-unit table'),true);
  const ft=AL('HORIZONTAL',{justify:'SPACE_BETWEEN',name:'#16 Result count / footer'});add(m,ft,true);ft.appendChild(T('Hiển thị 5 đơn vị · xếp theo hạn dùng sớm nhất',12,'Regular',K.gray));ft.appendChild(T('Trang 1/1',12,'Regular',K.gray));}
 if(st==='loading')add(m,Table(COLS,[1,2,3,4,5].map(()=>[1,1,1,1,1]),'#26 Loading skeleton rows',true),true);
 if(st==='empty'){const p=AL('VERTICAL',{pad:24,gap:10,r:12,fill:K.panel,stroke:K.line,align:'CENTER',name:'#24 Empty/error placeholder'});add(m,p,true);add(p,T('○',22,'Regular',K.muted));add(p,T('Không tìm thấy đơn vị máu gần hết hạn',15,'Semi Bold',K.ink));add(p,T('Truy vấn thành công: 0 đơn vị khả dụng trong phạm vi cảnh báo đã cấu hình.',13,'Regular',K.gray));}
 if(st==='error'){const p=AL('VERTICAL',{pad:24,gap:10,r:12,fill:K.panel,stroke:K.line,align:'CENTER',name:'#24 Empty/error placeholder'});add(m,p,true);add(p,T('!',22,'Bold',K.err));add(p,T('Chưa có kết quả',15,'Semi Bold',K.ink));add(p,T('Kết quả chưa xác định; đây không phải danh sách trống.',13,'Regular',K.gray));p.appendChild(Btn('Thử lại','primary','#25 Thử lại'));}
 if(st==='denied'){const p=AL('VERTICAL',{pad:24,gap:10,r:12,fill:K.panel,stroke:K.line,align:'CENTER',name:'#24 Empty/error placeholder'});add(m,p,true);add(p,T('⊘',22,'Bold',K.err));add(p,T('Không hiển thị dữ liệu',15,'Semi Bold',K.ink));add(p,T('Không có đơn vị máu nào được hiển thị ngoài phạm vi quyền của tài khoản.',13,'Regular',K.gray));}
 const s=Card(1041,219,383,'#9 Supporting card');
 add(s,Heading('Thông tin danh sách','Quy tắc xem đơn vị máu gần hết hạn.','Supporting heading'),true);
 if(st!=='error'&&st!=='denied')add(s,KV([['Phạm vi','Kho NBC'],['Trạng thái','Đơn vị còn khả dụng'],['Tiêu chí','Theo cấu hình hệ thống'],['Sắp xếp','Hạn dùng sớm nhất']],'#17 Scope / criterion panel'),true);
 add(s,Panel('Chỉ xem',hosp?'Màn hình này chỉ dành cho Bộ phận Lưu trữ & Phân phối máu NBC.':'Danh sách chỉ phục vụ xem và ra quyết định; không giữ chỗ, xuất kho, chuyển kho hay hủy đơn vị tại đây.','#18 Read-only scope note'),true);
 add(s,Btn('Quay lại tổng quan tồn kho','secondary','#19 Quay lại tổng quan tồn kho'),true);
 return Shell(f,o.role,hosp?null:'Đơn vị máu gần hết hạn',[['Kho máu'],['Tổng quan tồn kho',1],['Đơn vị máu gần hết hạn']],'Đơn vị máu gần hết hạn','Kiểm tra đơn vị máu còn khả dụng tại kho NBC, xếp theo ngày hết hạn sớm nhất.',m,s);}
const SPECS=[
 {key:'default',label:'Default',role:'dept',state:'default'},
 {key:'empty',label:'Empty',role:'dept',state:'empty'},
 {key:'loading',label:'Loading',role:'dept',state:'loading'},
 {key:'error',label:'Error – query failed',role:'dept',state:'error'},
 {key:'error-denied',label:'Error – permission denied (Hospital Staff)',role:'hosp',state:'denied'},
 {key:'success',label:'Success',role:'dept',state:'success'}];
const BUILD=S0203;const PREFIX='s-f02-03';const FILE='S-F02-03 Đơn vị máu gần hết hạn – wireframe v1.3';
const old=figma.currentPage.children.filter(n=>n.name===FILE);old.forEach(n=>n.remove());
const sec=figma.createSection();sec.name=FILE;
let first=null;const out=[];let y=160;const EX=[{format:'PNG',constraint:{type:'SCALE',value:1}}];
const lbl=T(FILE+' · originals (left) and numbered versions (right) · frame name = PNG file name in img/',24,'Bold',K.ink);sec.appendChild(lbl);lbl.x=80;lbl.y=40;
for(const sp of SPECS){const f=BUILD(sp);f.name=PREFIX+'-'+sp.key;f.exportSettings=EX;sec.appendChild(f);f.x=80;f.y=y;const nb=Numbered(f);nb.node.name=f.name+'-numbered';nb.node.exportSettings=EX;sec.appendChild(nb.node);nb.node.x=80+1440+160;nb.node.y=y;
 const cap=T(sp.label+'  ·  '+f.name+'.png  |  '+f.name+'-numbered.png',18,'Semi Bold',K.gray);sec.appendChild(cap);cap.x=80;cap.y=y-36;
 if(!first)first=nb.node; out.push({key:sp.key,id:f.id,nid:nb.node.id,h:f.height,shown:nb.shown.join(',')});y+=f.height+200;}
sec.resizeWithoutConstraints(80+1440+160+1440+80,y);sec.x=0;sec.y=0;
figma.viewport.scrollAndZoomIntoView([sec]);
print(JSON.stringify({section:sec.id,frames:out},null,1));
