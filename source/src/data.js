export const FONTS=['Anton','Montserrat','Poppins','Inter','Bebas Neue','Archivo Black','Oswald','Bangers','Luckiest Guy','Titan One','Righteous','Space Grotesk','Playfair Display','DM Serif Display','Permanent Marker','Caveat','Pacifico','Lobster'];
export const LANGS='en es tl fr de it pt nl zh ja ko vi id ms th hi ur bn ta te ar fa he tr ru uk pl cs sk ro hu el bg hr sr sv no da fi ca sw'.split(' ');
const dn=new Intl.DisplayNames(['en'],{type:'language'});
export const lname=c=>c==='tl'?'Filipino (Tagalog)':dn.of(c);
export const RTL=new Set(['ar','fa','he','ur']),NOSP=new Set(['zh','ja','th']);
export const COLORS=['#ffffff','#000000','#ffb020','#ffe600','#ff7a1a','#ff3b3b','#ff4fa3','#a855f7','#2f7bff','#22d3ee','#c9ced8','#4b5563'];
export const ACC=['#2f7bff','#06a5d8','#6d5efc','#a044f0','#e8408f','#e5383b','#f2692c','#d99a00','#6b7280'];
export const BASE={font:'Anton',size:74,color:'#ffffff',color2:'',hi:'#ffb020',hiMode:'none',hiBox:'#2f7bff',upper:false,stroke:'#000000',strokeW:0,sh:.6,shC:'#000000',glow:0,glowC:'#ffffff',bg:'none',bgC:'#000000',bgO:.65,bgR:.25,anim:'none',lh:1.2,sp:0,ital:false};
const T=(name,cat,o)=>({name,cat:cat.split(','),s:{...BASE,...o}});
export const TPL=[
T('Headline','Popular',{color2:'#ffb020'}),
T('Pop word','Popular,Dynamic',{font:'Montserrat',size:72,upper:true,strokeW:.14,hiMode:'pop',hi:'#ffe600',sh:.4}),
T('Blue box','Popular,Dynamic',{font:'Poppins',size:66,hiMode:'box',hiBox:'#2f7bff',hi:'#ffffff'}),
T('Orange bars','Popular,Box',{font:'DM Serif Display',size:66,bg:'line',bgC:'#ff7a4d',bgO:1,bgR:.3,sh:0}),
T('Sunset','Popular,Dynamic',{font:'Montserrat',size:62,hiMode:'karaoke',hi:'#ff6a2b'}),
T('Yellow glow','Neon',{font:'Montserrat',size:64,color:'#ffe600',color2:'#ffffff',glow:.5,glowC:'#ffe600'}),
T('Cyan lead','Popular',{font:'Archivo Black',size:62,color:'#22e6ff',color2:'#ffffff'}),
T('Clean','Lite',{font:'Inter',size:56,sh:.45}),
T('White tab','Box',{font:'Poppins',size:60,color:'#15171c',bg:'line',bgC:'#ffffff',bgO:1,bgR:.5,sh:0}),
T('Soft halo','Lite,Neon',{font:'Montserrat',size:66,glow:.6,glowC:'#ffffff',sh:0}),
T('Fade in words','Dynamic,Lite',{font:'Inter',size:60,hiMode:'dim'}),
T('Focus','Dynamic,Lite',{font:'Inter',size:62,hiMode:'bracket',hi:'#ffffff',hiBox:'#ff4d3d'}),
T('Frosted','Glass',{font:'Inter',size:56,bg:'glass',bgC:'#ffffff',bgO:.22,bgR:.35,sh:.25}),
T('Dark glass','Glass',{font:'Poppins',size:56,bg:'glass',bgC:'#000000',bgO:.4,bgR:.5,sh:0,hiMode:'color',hi:'#8fbaff'}),
T('Glass lines','Glass',{font:'Montserrat',size:60,bg:'glassline',bgC:'#ffffff',bgO:.25,bgR:.5,sh:.2}),
T('Blue glass','Glass,Dynamic',{font:'Montserrat',size:58,bg:'glass',bgC:'#2f7bff',bgO:.45,bgR:.3,sh:.2,hiMode:'karaoke',color:'#cfe0ff',hi:'#ffffff'}),
T('Comic','Popular,Dynamic',{font:'Bangers',size:86,strokeW:.13,color2:'#ffe600',hiMode:'grow',sp:.03}),
T('Chunky','Dynamic',{font:'Luckiest Guy',size:78,strokeW:.16,hiMode:'color',hi:'#ff4fa3'}),
T('Typed out','Dynamic,Lite',{font:'Space Grotesk',size:60,hiMode:'reveal'}),
T('Stack','Dynamic,Popular',{font:'Bebas Neue',size:104,upper:true,hiMode:'revealpop',sp:.02}),
T('Underlined','Dynamic,Lite',{font:'Poppins',size:62,hiMode:'line',hi:'#ffffff',hiBox:'#2f7bff'}),
T('Subtitle','Box,Lite',{font:'Inter',size:50,bg:'block',bgO:.7,bgR:.15,sh:0}),
T('Red block','Box,Dynamic',{font:'Archivo Black',size:62,upper:true,hiMode:'box',hiBox:'#ff2e2e',hi:'#ffffff',strokeW:.08}),
T('Black tape','Box',{font:'Oswald',size:72,upper:true,bg:'line',bgC:'#000000',bgO:1,bgR:0,color2:'#ffe600',sh:0}),
T('Neon blue','Neon',{font:'Righteous',size:70,glow:.9,glowC:'#2f7bff',sh:0}),
T('Neon pink','Neon,Dynamic',{font:'Righteous',size:70,glow:.8,glowC:'#ff2e93',sh:0,hiMode:'pop',hi:'#ffd6ea'}),
T('Editorial','Lite',{font:'Playfair Display',size:68,ital:true,color2:'#ffd9a0',sh:.5}),
T('Handwritten','Lite',{font:'Caveat',size:92,sh:.6}),
T('Marker','Popular',{font:'Permanent Marker',size:70,color2:'#ff7a1a',anim:'pop'}),
T('Bubble','Dynamic',{font:'Titan One',size:74,strokeW:.18,stroke:'#2f7bff',hiMode:'grow',hi:'#ffffff'}),
];
const L=(name,cat,o)=>({id:name,name,cat,font:'Poppins',size:58,color:'#ffffff',px:.55,py:.32,...o});
export const LABELS=[
L('Plain','Simple',{sh:.6}),L('Big title','Simple',{font:'Anton',size:92,sh:.6}),L('Outline','Simple',{font:'Archivo Black',stroke:'#000000',strokeW:.16,size:66}),L('Script','Simple',{font:'Pacifico',size:68,sh:.6}),L('Neon','Simple',{font:'Righteous',size:70,glow:'#2f7bff'}),L('Hard shadow','Simple',{font:'Luckiest Guy',size:78,color:'#ffe600',hard:'#ff3b3b'}),
L('Frost box','Glass',{glass:.24,r:.3}),L('Frost pill','Glass',{glass:.24,r:9}),L('Clear edge','Glass',{glass:.12,r:.3,bd:['#ffffffcc'],bw:.04}),L('Blue edge','Glass',{glass:.14,r:.2,bd:['#5fa0ff'],bw:.05,font:'DM Serif Display'}),L('Double edge','Glass',{glass:.14,tint:'#2f7bff',r:.35,bd:['#8fbaff'],bw:.03,dbl:1}),L('Night glass','Glass',{glass:.5,tint:'#000000',r:.25}),L('Bold pill','Glass',{glass:.3,tint:'#000000',r:9,font:'Archivo Black',ital:1,bd:['#ffffff66'],bw:.03}),L('Corner glow','Glass',{glass:.18,r:.2,cg:1}),L('Halo','Glass',{glass:.12,r:9,glow:'#22d3ee',font:'Lobster'}),L('Oval badge','Glass',{glass:.45,tint:'#4b5563',r:9,font:'DM Serif Display',ital:1,px:.9}),L('Rose glass','Glass',{glass:.35,tint:'#ffb3d1',r:.3}),L('Search bar','Glass',{glass:.3,r:9,icon:'search',font:'Inter',size:48}),
L('White','Box',{fill:['#ffffff'],color:'#15171c',r:.22}),L('Black','Box',{fill:['#0b0c0e'],r:.22}),L('Blue','Box',{fill:['#2f7bff'],r:.22}),L('Alert','Box',{fill:['#e5262b'],font:'Archivo Black',r:0,up:1}),L('Tag','Box',{fill:['#ffe600'],color:'#15171c',font:'Oswald',r:.1,up:1}),L('Outlined','Box',{bd:['#ffffff'],bw:.07,r:.1,font:'Montserrat'}),L('Sunset','Box',{fill:['#ff7a1a','#ff3b7f'],r:.35}),L('Ocean','Box',{fill:['#22b8ee','#4b4dff'],r:9}),L('Offset','Box',{fill:['#ffffff'],color:'#15171c',r:.08,off:'#2f7bff',font:'Archivo Black'}),L('Tilted','Box',{fill:['#ffe600'],color:'#15171c',r:0,skew:-.18,font:'Anton',up:1}),
L('Notification','iPhone',{fill:['#f4f5f8ee'],color:'#15171c',r:.55,font:'Inter',size:40,head:'MESSAGES',icon:'msg',al:'left'}),L('Sent','iPhone',{fill:['#2f8bff'],r:.7,font:'Inter',size:46,tail:1}),L('Received','iPhone',{fill:['#e6e6eb'],color:'#15171c',r:.7,font:'Inter',size:46,tail:-1}),L('Island','iPhone',{fill:['#000000'],r:9,font:'Inter',size:42,icon:'dot'}),L('Reminder','iPhone',{fill:['#ffffff'],color:'#15171c',r:.4,font:'Inter',size:42,icon:'check'}),
L('Underline','Line',{ln:'under',lc:'#2f7bff',font:'Montserrat',sh:.5}),L('Side bar','Line',{ln:'side',lc:'#ff7a1a',font:'Montserrat',al:'left',sh:.5}),L('Brackets','Line',{ln:'br',lc:'#ffffff',font:'Space Grotesk',sh:.4}),L('Top and bottom','Line',{ln:'tb',lc:'#ffffff',font:'Oswald',up:1,sh:.4}),L('Highlighter','Line',{ln:'hl',lc:'#ff4fa3',font:'Permanent Marker',sh:.3}),
L('Big quote','Quote',{q:'big',lc:'#ffb020',font:'Playfair Display',size:62,sh:.5}),L('Quote card','Quote',{q:'big',lc:'#2f7bff',fill:['#ffffff'],color:'#15171c',r:.25,font:'DM Serif Display',size:56,py:.7}),L('Side quote','Quote',{ln:'side',lc:'#ffffff',font:'Playfair Display',ital:1,al:'left',size:58,sh:.5}),L('Glass quote','Quote',{q:'big',lc:'#ffffff',glass:.25,r:.3,font:'Playfair Display',ital:1,size:56,py:.7}),
];
export const ANIMS=[['none','None'],['fade','Fade'],['pop','Pop'],['up','Slide up'],['down','Drop in'],['left','Slide left'],['right','Slide right'],['zoom','Zoom out'],['type','Typewriter'],['bounce','Bounce'],['spin','Spin in'],['pulse','Pulse'],['wiggle','Wiggle'],['float','Float']];
export const RATIOS=[['orig','Original'],['9:16','9:16'],['4:5','4:5'],['1:1','1:1'],['16:9','16:9']];
