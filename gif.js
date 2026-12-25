// Deterministic non-looping GIF asset renderer for a dice result.
// GIF has no NETSCAPE looping extension. Telegram may transcode/loop media independently.
const S=144, COLORS={amethyst:[[18,10,37],[160,98,250],[244,218,255]],midnight:[[9,17,31],[60,102,178],[203,234,255]],imperial:[[34,19,9],[215,149,48],[255,239,177]]};
const PIPS={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
function colorTable(skin){const out=new Uint8Array(256*3),[base,accent,light]=COLORS[skin]||COLORS.amethyst;const palette=[[0,0,0],base,accent,light,[253,250,255],[8,6,13],[33,26,46],[255,255,255],[121,86,170],[74,52,116],[84,70,116],[37,25,55],[212,191,248],[134,93,189],[192,156,241],[45,36,61]];palette.forEach((c,i)=>out.set(c,i*3));return out}
function frame(face,t){const pix=new Uint8Array(S*S);const progress=Math.min(t/12,1), angle=(1-progress)**2.4 * 13, lift=Math.max(0,Math.sin(Math.min(t,12)/12*Math.PI*3))*17*(1-progress)+((t<12)?7:0),cx=S/2,cy=S/2-lift;
 function put(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<S&&y<S)pix[y*S+x]=c}
 function circle(cx,cy,r,c){for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++)if((x-cx)**2+(y-cy)**2<=r*r)put(x,y,c)}
 function poly(points,c){let ymin=Math.max(0,Math.floor(Math.min(...points.map(p=>p[1])))),ymax=Math.min(S-1,Math.ceil(Math.max(...points.map(p=>p[1]))));for(let y=ymin;y<=ymax;y++){let xx=[];for(let i=0;i<points.length;i++){let a=points[i],b=points[(i+1)%points.length];if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y))xx.push(a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]))}xx.sort((a,b)=>a-b);for(let i=0;i<xx.length;i+=2)for(let x=Math.ceil(xx[i]);x<=Math.floor(xx[i+1]);x++)put(x,y,c)}}
 // elliptical ground shadow
 for(let y=116;y<132;y++)for(let x=24;x<120;x++)if(((x-72)/49)**2+((y-123)/8)**2<1)put(x,y,11);
 const spin=Math.sin(angle),width=58+spin*12,height=58+Math.cos(angle*0.9)*5,dx=width/2,dy=height/2,slant=19;
 let A=[cx-dx,cy-dy+10],B=[cx+dx,cy-dy+10],C=[cx+dx,cy+dy+10],D=[cx-dx,cy+dy+10];
 poly([[A[0],A[1]],[B[0],B[1]],[B[0]-slant,B[1]-17],[A[0]+slant,A[1]-17]],3);
 poly([B,[B[0]-slant,B[1]-17],[C[0]-slant,C[1]-17],C],9);
 poly([A,B,C,D],2);poly([[A[0]+4,A[1]+4],[B[0]-4,B[1]+4],[C[0]-4,C[1]-4],[D[0]+4,D[1]-4]],14);
 // clean face contrast and subtle insets
 poly([[A[0]+7,A[1]+7],[B[0]-7,B[1]+7],[C[0]-7,C[1]-7],[D[0]+7,D[1]-7]],3);
 const mapping=PIPS[face]||PIPS[1];for(const [xx,yy]of mapping){let px=cx+xx*15,py=cy+10+yy*15;circle(px,py,5,5);circle(px-1,py-1,3,4)}
 for(let i=0;i<8;i++)circle(cx-24+i*7,cy-32,1,4);
 return pix}
function gifLzw(pixels){const minCodeSize=8,clear=256,end=257;let next=258,bits=9,dict=new Map(),out=[],acc=0,nb=0;
 const emit=(n)=>{acc|=n<<nb;nb+=bits;while(nb>=8){out.push(acc&255);acc>>>=8;nb-=8}};
 emit(clear);let w=String.fromCharCode(pixels[0]);for(let i=1;i<pixels.length;i++){const c=String.fromCharCode(pixels[i]),wc=w+c;if(dict.has(wc)){w=wc;continue}emit(w.length===1?w.charCodeAt(0):dict.get(w));if(next<4096){dict.set(wc,next++);if(next>(1<<bits)&&bits<12)bits++}else{emit(clear);dict.clear();next=258;bits=9}w=c}
 emit(w.length===1?w.charCodeAt(0):dict.get(w));emit(end);if(nb)out.push(acc&255);return out}
export function makeGif(skin,face){if(!Object.hasOwn(COLORS,skin)||!Number.isInteger(face)||face<1||face>6)throw Error('invalid media');const out=[];const bytes=s=>{for(let i=0;i<s.length;i++)out.push(s.charCodeAt(i))};const word=n=>{out.push(n&255,(n>>8)&255)};bytes('GIF89a');word(S);word(S);out.push(0xf7,0,0);out.push(...colorTable(skin));
 // animation without loop extension; display final state for 2.5 seconds
 for(let t=0;t<17;t++){out.push(0x21,0xf9,4,1,0,0,0,0);const delay=t===16?250:8;out[out.length-4]=delay&255;out[out.length-3]=(delay>>8)&255;out.push(0x2c);word(0);word(0);word(S);word(S);out.push(0,8);const data=gifLzw(frame(face,t));for(let i=0;i<data.length;i+=255){const chunk=data.slice(i,i+255);out.push(chunk.length,...chunk)}out.push(0)}out.push(0x3b);return new Uint8Array(out)}
