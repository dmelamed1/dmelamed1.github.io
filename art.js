// Original vector covers. All interface examples and object positions are illustrative.
const repeat = (n, make) => Array.from({length:n}, (_,i)=>make(i)).join("");
const frame = (bg, content) => `<svg aria-hidden="true" viewBox="0 0 800 485" xmlns="http://www.w3.org/2000/svg" font-family="Arial,sans-serif">
  <rect width="800" height="485" fill="${bg}"/>${content}</svg>`;

const weddingArt = () => frame('#dcd7ff', `
<defs>
 <filter id="shadow" x="-40%" y="-50%" width="180%" height="210%"><feDropShadow dy="15" stdDeviation="16" flood-color="#312467" flood-opacity=".19"/></filter>
 <linearGradient id="lilac" x2="1" y2="1"><stop stop-color="#eae6ff"/><stop offset="1" stop-color="#bbb5ed"/></linearGradient>
</defs>
<rect width="800" height="485" fill="url(#lilac)"/>
<g fill="none" stroke="#fff" stroke-opacity=".39">
${repeat(13,i=>`<ellipse cx="114" cy="411" rx="${280+i*17}" ry="${120+i*10}" transform="rotate(-51 114 411)"/>`)}
</g>
<g transform="translate(81 57) rotate(-4 323 190)">
 <rect width="638" height="383" rx="15" fill="#fbfaf7" filter="url(#shadow)"/>
 <path d="M15 0H156V383H15Q0 383 0 368V15Q0 0 15 0" fill="#f0eee6"/>
 <g fill="#3a4735" font-family="Georgia,serif" font-size="25" font-weight="bold"><text x="19" y="38">Wedding</text><text x="19" y="63">Planner</text></g>
 <rect x="10" y="104" width="136" height="34" rx="6" fill="#dce1d3"/>
 ${['Guests','Seating plan','Vendors','Budget','Checklist'].map((x,i)=>`<text x="22" y="${126+40*i}" font-size="14" fill="#3c4739">${x}</text>`).join('')}
 <text x="186" y="61" font-size="34" font-family="Georgia,serif" fill="#292d22">Guest list</text>
 <rect x="502" y="31" width="109" height="33" fill="#53664c" rx="7"/><text x="516" y="52" fill="white" font-size="13">+ Add guest</text>
 ${['Guests','Confirmed','Pending'].map((x,i)=>`<g transform="translate(${186+145*i} 91)"><rect width="133" height="74" fill="white" rx="7"/><text x="13" y="24" font-size="13" fill="#63635b">${x}</text><text x="13" y="56" font-size="24" font-weight="bold" fill="#363f31">${[86,64,22][i]}</text></g>`).join('')}
 <rect x="186" y="185" width="424" height="178" rx="8" fill="white"/>
 <g fill="#303d29"><text x="202" y="213" font-size="15" font-weight="bold">All guests</text>
 ${['Alex Morgan','Jordan Park','Avery Taylor'].map((x,i)=>`<g transform="translate(204 ${235+i*44})"><path d="M0 0H384" stroke="#ecece8"/><circle cx="11" cy="21" r="11" fill="${['#d4d9c9','#edd8ce','#e6decc'][i]}"/><text x="33" y="26" font-size="14">${x}</text><rect x="202" y="10" width="89" height="22" rx="11" fill="${i===1?'#fff3cd':'#e6f2e2'}"/><text x="246" y="25" font-size="12" text-anchor="middle">${i===1?'Pending':'Confirmed'}</text></g>`).join('')}</g>
</g>
<g transform="translate(642 321) rotate(9)">
 <rect x="-102" y="-102" width="204" height="204" rx="18" fill="#fff" filter="url(#shadow)"/>
 ${repeat(8,i=>`<rect transform="rotate(${i*45})" x="-15" y="-84" width="30" height="21" rx="6" fill="#d3dbc7" stroke="#718366" stroke-width="1.2"/>`)}
 <circle r="57" fill="#f2f1ea" stroke="#748669" stroke-width="1.6"/>
 <text y="6" font-family="Georgia,serif" font-style="italic" font-size="21" text-anchor="middle" fill="#405139">Table 4</text>
</g>`);

const boardingArt = () => frame('#101a39', `
<defs>
 <pattern id="grid" width="35" height="35" patternUnits="userSpaceOnUse"><path d="M35 0H0V35" fill="none" stroke="#30426c" stroke-width="1"/></pattern>
 <linearGradient id="navy" x2=".8" y2="1"><stop stop-color="#203665"/><stop offset="1" stop-color="#080f26"/></linearGradient>
</defs>
<rect width="800" height="485" fill="url(#navy)"/><rect width="800" height="485" fill="url(#grid)"/>
<g stroke="#839bce" stroke-width="1.1" opacity=".63" fill="none"><circle cx="388" cy="231" r="194" stroke-dasharray="3 8"/><circle cx="388" cy="231" r="300"/><path d="M0 232H800M388 0V485" stroke-dasharray="8 8"/></g>
<g transform="translate(394 237) rotate(-18)">
 <path d="M-120 -74L-311 -356H-265L71 -73M-120 74L-311 356H-265L71 73" fill="#2b4273" stroke="#94ace4" stroke-width="2"/>
 <path d="M-516 -84H215C292 -84 386 -34 386 0S292 84 215 84H-516Z" fill="#0d1834" stroke="#c2d5ff" stroke-width="3"/>
 <path d="M-507 -73H213Q301 -73 351 -21M-507 73H213Q301 73 351 21M222 -72V72" fill="none" stroke="#6985bc" stroke-width="2"/>
 <path d="M312 -37L331 -19V19L312 37L301 31L311 14V-14L301 -31Z" fill="#6985bc"/>
 ${repeat(25,i=>`<g transform="translate(${176-28*i} 0)">${[-55,-30,30,55].map((y,k)=>`<rect x="-10" y="${y-10}" width="20" height="20" rx="5" fill="${i>9 || (i*7+k*5)%9<3?'#7d9dff':'#20335c'}" stroke="#8eafff" stroke-width="1"/>`).join('')}</g>`)}
 <path d="M252 -250V-20Q252 0 231 0H-387" fill="none" stroke="#6cf0dd" stroke-width="2.3" stroke-dasharray="6 6"/>
 ${repeat(9,i=>`<circle cx="${212-i*58}" r="7.5" fill="#72f6d6" stroke="#0d1834" stroke-width="2"/>`)}
 ${repeat(4,i=>`<circle cx="252" cy="${-30-i*51}" r="7.5" fill="#72f6d6" stroke="#0d1834" stroke-width="2"/>`)}
</g>
<g transform="translate(39 41)" font-family="monospace" fill="#cfdeff" font-size="16" letter-spacing="2"><circle cy="-5" cx="7" r="5" fill="#72f6d6"/><text x="23">STEFFEN</text></g>
<g transform="translate(558 421)" font-size="14" fill="#e5efff" font-family="monospace"><rect width="203" height="38" rx="7" fill="#172849" stroke="#40557a"/><circle cx="21" cy="19" r="5" fill="#7d9dff"/><text x="33" y="24">Seated</text><circle cx="113" cy="19" r="5" fill="#72f6d6"/><text x="125" y="24">Walking</text></g>`);


const checkoutArt = () => frame('#ffd378', `
<defs>
 <linearGradient id="can"><stop stop-color="#163981"/><stop offset=".32" stop-color="#496edb"/><stop offset=".92" stop-color="#192d6c"/></linearGradient>
 <radialGradient id="apple" cx=".36" cy=".25" r=".83"><stop stop-color="#ff7750"/><stop offset=".6" stop-color="#e43424"/><stop offset="1" stop-color="#98271e"/></radialGradient>
</defs>
<g transform="translate(400 240) rotate(-11)">
 <rect x="-520" y="-175" width="1040" height="355" fill="#eeba5a"/>
 ${repeat(26,i=>`<path d="M${i*40-510} -162v327" stroke="#ffd884" stroke-width="36" stroke-linecap="round"/>`)}
</g>
<g fill="#884018" opacity=".18"><ellipse cx="193" cy="367" rx="87" ry="18"/><ellipse cx="426" cy="357" rx="112" ry="28"/><ellipse cx="628" cy="364" rx="72" ry="16"/></g>
<g transform="translate(115 127)">
 <path d="M0 60L40 10H139L160 55V228L106 248H0Z" fill="#fffdf1"/>
 <path d="M104 60L139 10L160 55V228L104 248Z" fill="#99cbb1"/><path d="M104 60L160 55L139 10Z" fill="#31745f"/>
 <path d="M0 60L40 10H139L104 60Z" fill="#e2ece0"/><rect x="40" y="-3" width="99" height="15" fill="#fffdf1"/>
 <path d="M0 177Q70 136 104 179V248H0Z" fill="#408664"/>
 <text x="12" y="119" font-size="36" font-weight="bold" letter-spacing="-2" fill="#246345">OAT</text><text x="14" y="144" font-size="16" letter-spacing="5" fill="#246345">MILK</text>
</g>
<g transform="translate(417 275)">
 <path d="M0 -67C-91 -111 -117 -22 -72 53S-24 75 0 78S52 102 82 28C115 -58 62 -93 0 -67" fill="url(#apple)"/>
 <path d="M0 -57Q13 -94 -8 -112" fill="none" stroke="#513318" stroke-width="8" stroke-linecap="round"/>
 <path d="M5 -82Q39 -132 70 -107Q47 -76 5 -82" fill="#2b7545"/>
 <path d="M-63 -17Q-62 -40 -45 -45" fill="none" stroke="#ffad85" stroke-linecap="round" stroke-width="9"/>
</g>
<g transform="translate(554 143)">
 <rect width="128" height="216" rx="21" fill="url(#can)"/>
 <ellipse cx="64" rx="56" ry="10" fill="#c4c7cf" stroke="#f6f6f6" stroke-width="4"/>
 <ellipse cx="64" rx="20" ry="5" fill="#75787e"/>
 <path d="M12 214Q64 226 116 214" fill="none" stroke="#ddd" stroke-width="6"/>
 <circle cx="64" cy="100" r="48" fill="#ff8453"/><path d="M14 117L107 65" stroke="#ffeab3" stroke-width="16"/>
</g>
${[[94,107,192,283],[314,145,210,226],[541,114,155,264]].map(([x,y,w,h],i)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="none" stroke="#1e2434" stroke-width="3"/><rect y="-31" width="104" height="31" fill="#1e2434"/><text x="13" y="-9" font-family="monospace" font-size="18" fill="white">ITEM 0${i+1}</text></g>`).join('')}`);

const landArt = () => frame('#567949', `
<defs>
 <pattern id="rows" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1H6" stroke="#172e24" opacity=".26"/></pattern>
 <pattern id="trees" width="17" height="19" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="5" fill="#294f38"/><circle cx="12" cy="14" r="6" fill="#47733d"/></pattern>
</defs>
<g transform="rotate(-29 400 242)">
 ${repeat(10,j=>repeat(11,i=>{
   const colors=['#d4bc6c','#78994e','#2a593b','#bcb553','#d7cd8d','#749547','#a7b964','#4f7d52','#abc27a'];
   const x=-304+i*127+(j%3)*48, y=-282+j*103, n=(i*3+j*7+i*j*5)%9;
   return `<g transform="translate(${x} ${y})"><rect width="124" height="100" fill="${colors[n]}"/><rect width="124" height="100" fill="url(#${n===2?'trees':'rows'})" transform="${(i+j)%2?'rotate(90 62 50) scale(.806 1.24) translate(15 -10)':''}"/></g>`;
 }))}
 <path d="M-200 126H1020M-200 437H1020M230 -200V800M755 -200V800" stroke="#f0e8b2" stroke-width="5" fill="none"/>
</g>
${[['#23563d',106],['#76a065',84],['#dfd2a3',67],['#417e8a',57],['#305d73',45]].map(([c,w])=>`<path d="M90 -90 C121 152 432 -62 365 169S487 362 579 314S782 297 693 553" fill="none" stroke="${c}" stroke-width="${w}"/>`).join('')}
<g stroke="white" fill="none" stroke-width="3"><path d="M292 171V131H332M468 131H508V171M508 307V347H468M332 347H292V307"/><path d="M388 239h24M400 227v24"/></g>`);

const musicArt = () => frame('#ff825e', `
<defs>
 <linearGradient id="vinyl" x2="1" y2=".55"><stop stop-color="#13121a"/><stop offset=".29" stop-color="#3b3742"/><stop offset=".52" stop-color="#101114"/><stop offset=".89" stop-color="#393744"/><stop offset="1" stop-color="#13131b"/></linearGradient>
</defs>
<g transform="translate(562 244)"><circle r="294" fill="url(#vinyl)"/>
 ${repeat(46,i=>`<circle r="${115+i*3.8}" stroke="#929296" opacity="${i%8===0?.57:.2}" stroke-width="1" fill="none"/>`)}
 <circle r="105" fill="#ffd6b6"/><circle r="88" fill="none" stroke="#eb9375"/><circle r="12" fill="#181924"/>
 <text y="-47" text-anchor="middle" font-size="19" font-weight="bold" letter-spacing="3">SIDE A</text>
 ${repeat(17,i=>`<rect x="${i*6-51}" y="37" width="${i%3+2}" height="24"/>`)}
</g>
<g transform="translate(0 242)" fill="#fff2d7">
 ${repeat(52,i=>{const h=18+Math.pow(Math.sin(i*.48),2)*72+Math.pow(Math.sin(i*.257),6)*186+Math.sin(i*.16)*33;return `<rect x="${i*9-2}" y="${-Math.max(6,h)/2}" width="5" rx="2.5" height="${Math.max(6,h)}"/>`})}
</g>`);

const logiArt = () => frame('#c6eee9', `
<g fill="none" stroke="#71bbb1">
 ${repeat(16,i=>`<path d="M-100 ${i*57-410}l1000 500M-100 ${i*57+90}l1000 -500"/>`)}
</g>
<g transform="translate(400 246)">
 <path d="M-272 159L0 24L272 159L0 295Z" fill="#2e998a" opacity=".23"/>
 <path d="M-214 90V-115M214 90V-115M0 200V-4" stroke="#127669" stroke-dasharray="5 6" stroke-width="2"/>
 ${[83,0,-83].map((dy,i)=>`<g transform="translate(0 ${dy})" stroke="#153843" stroke-width="2.8" stroke-linejoin="round">
 <path d="M-214 0L0 -107L214 0L0 107Z" fill="${['#1b725f','#73ddbe','#faffef'][i]}"/>
 <path d="M-214 0V42L0 149V107Z" fill="${['#0b504a','#38a994','#96d8c9'][i]}"/>
 <path d="M214 0V42L0 149V107Z" fill="${['#103e40','#1f735f','#63baa7'][i]}"/>
 </g>`).join('')}
 <g transform="matrix(1 -.5 1 .5 0 -83)">
  <text y="19" text-anchor="middle" fill="#123a40" font-size="66" font-weight="bold" letter-spacing="-4">LOGI</text>
  <path d="M-72 34H72" stroke="#173b40" stroke-width="3"/>
 </g>
 <circle cx="-269" cy="-111" r="12" fill="#fe6d31"/><circle cx="280" cy="93" r="12" fill="#fe6d31"/>
</g>`);

// Schematic clusters only. Coordinates are deliberately fictional.
function logisticsArt() {
  const depots = [
    [173,172,"#314aec",[[78,76],[123,97],[236,62],[300,122],[67,219],[223,274],[112,292]]],
    [405,324,"#007765",[[253,386],[289,300],[348,208],[430,200],[517,275],[504,390],[388,439]]],
    [625,145,"#dc512c",[[453,78],[560,91],[659,54],[734,124],[696,231],[600,271]]]
  ];
  const network = depots.map(([x,y,color,points]) => `
    <g stroke="${color}" fill="${color}">
      ${points.map(([a,b]) => `<path d="M${x} ${y} L${a} ${b}" stroke-width="3" fill="none"/>
        <circle cx="${a}" cy="${b}" r="9" stroke="white" stroke-width="3"/>`).join("")}
      <circle cx="${x}" cy="${y}" r="34" stroke="white" stroke-width="5"/>
      <path transform="translate(${x} ${y})" d="M-16 13V-6L0-16 16-6V13H9V0H-9V13Z M-5 6H5M-5 12H5"
        fill="white" stroke="white" stroke-width="2.5" stroke-linejoin="round"/>
    </g>`).join("");
  return frame("#f4f1e9", `
    <defs>
      <pattern id="blocks" width="93" height="54" patternUnits="userSpaceOnUse" patternTransform="rotate(-17)">
        <rect x="3" y="3" width="86" height="47" rx="5" fill="#e4e2d9"/>
        <path d="M46 3v47" stroke="#f1efe7" stroke-width="3"/>
      </pattern>
    </defs>
    <rect width="800" height="485" fill="url(#blocks)"/>
    <path d="M-40 427Q140 405 257 241T480 -40M-20 22L832 430" stroke="#fffdf7" stroke-width="14" fill="none"/>
    <path d="M512 510Q558 347 683 336T830 242V510Z" fill="#a6dbe7" stroke="#fffdf7" stroke-width="9"/>
    ${network}
    <g transform="translate(32 410)"><rect width="266" height="46" rx="23" fill="#162642"/>
      <text x="133" y="30" text-anchor="middle" font-size="18" letter-spacing="1" fill="white">1,100 sellers · 310 depots</text>
    </g>`);
}

const covers = {wedding:weddingArt, logistics:logisticsArt, boarding:boardingArt, checkout:checkoutArt,
  land:landArt, music:musicArt, logi:logiArt};
