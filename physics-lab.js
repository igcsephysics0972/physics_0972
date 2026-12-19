
// Syllabus-aligned lesson choices: each topic has its own learning pathway.
const lessons={
'Measurements':['Length and units','Reading a ruler','Volume by displacement','Pendulum period'],
'Motion':['Distance and speed','Speed–time graphs','Acceleration','Distance–time graphs'],
'Forces':['Balanced and unbalanced forces','Friction','Weight and mass','Terminal velocity'],
'Centripetal force':['Circular motion','Direction of centripetal force','Speed and radius'],
'Newton’s laws':['First law: inertia','Second law: F = ma','Third law: action and reaction'],
'Adding vectors':['Same-direction forces','Opposite forces','Perpendicular vectors'],
'Hooke’s law':['Force and extension','Spring constant','Elastic limit'],
'Centre of mass and moment':['Turning moments','Principle of moments','Centre of gravity','Stability'],
'Momentum':['Momentum p = mv','Elastic collision','Inelastic collision','Perfectly inelastic collision','Impulse','Explosion and recoil'],
'Energy, work and power':['Kinetic energy','Gravitational potential energy','Work done','Power','Efficiency','Energy transfers'],
'Pressure':['Pressure on solids','Liquid pressure','Force and area'],
'Kinetic theory':['Solids, liquids and gases','Particle movement','Temperature and kinetic energy'],
'Gas laws':['Boyle’s law','Compression','Pressure and volume'],
'Heating and cooling curve':['Heating a solid','Melting plateau','Boiling plateau','Cooling and freezing'],
'Evaporation':['Surface evaporation','Temperature effect','Cooling by evaporation'],
'Brownian motion':['Random zigzag path','Uneven molecular collisions','Effect of temperature'],
'Thermal expansion':['Expansion of solids','Expansion of liquids','Bimetallic strip'],
'Specific heat capacity':['Energy and temperature rise','Comparing materials','Mass and heating time'],
'Heat transfer':['Conduction','Convection','Radiation','Insulators'],
'Atomic physics':['Atomic structure','Alpha, beta and gamma','Half-life','Background radiation'],
'Static electricity':['Charging by friction','Like charges repel','Unlike charges attract','Electric field lines'],
'Electric circuit':['Current and charge','Potential difference','Resistance','Series circuits','Parallel circuits'],
'Danger of electricity':['Fuse and circuit breaker','Earthing','Overloading','Safe electrical use'],
'Magnetism':['Magnetic field lines','Attraction and repulsion','Compass direction'],
'Electromagnetic force':['Force on a current-carrying wire','Current direction','Magnetic field strength'],
'Electromagnetic devices':['Electromagnet','Relay','Electric bell'],
'Fleming’s left hand rule examples':['Field, current and force','Reverse current','Reverse magnetic field'],
'DC motor':['Rotating coil','Split-ring commutator','Reverse rotation'],
'Electromagnetic induction':['Moving magnet and coil','Induced voltage','Direction of induced current'],
'AC generator':['Rotating coil','Alternating output','Rotation speed'],
'Transformer':['Step-up transformer','Step-down transformer','Turns ratio','Power transfer'],
'General properties of waves':['Amplitude and wavelength','Frequency and period','Wave speed','Reflection','Refraction','Diffraction'],
'Sound waves':['Longitudinal compression','Pitch and frequency','Loudness and amplitude','Echoes'],
'Light waves':['Reflection','Refraction','Critical angle','Total internal reflection','Dispersion'],
'Lenses':['Converging lens','Diverging lens','Image formation','Focal point'],
'Space physics':['Circular orbits','Orbital speed','Solar system','Stars and galaxies','Hubble’s law'],
'Important rules':['Formula reference','Choosing an equation','Units and rearranging']};
const secondaryLabels={
'Measurements':'Scale resolution (divisions)','Motion':'Acceleration (m/s²)','Forces':'Object mass (kg)','Centripetal force':'Orbit radius (m)','Newton’s laws':'Object mass (kg)','Adding vectors':'Perpendicular force (N)',"Hooke’s law":'Spring constant (N/m)','Centre of mass and moment':'Perpendicular distance (m)','Momentum':'Cart A mass (kg)','Energy, work and power':'Distance moved (m)','Pressure':'Contact area (m²)','Kinetic theory':'Particle mass (relative)','Gas laws':'Gas volume (relative)','Heating and cooling curve':'Elapsed time (s)','Evaporation':'Airflow (relative)','Brownian motion':'Particle size (relative)','Thermal expansion':'Original length (m)','Specific heat capacity':'Mass of material (kg)','Heat transfer':'Temperature difference (°C)','Atomic physics':'Time elapsed (relative)','Static electricity':'Charge separation (relative)','Electric circuit':'Resistance (Ω)','Danger of electricity':'Resistance (Ω)','Magnetism':'Distance from magnet (relative)','Electromagnetic force':'Magnetic field (relative)','Electromagnetic devices':'Number of turns (relative)',"Fleming’s left hand rule examples":'Magnetic field (relative)','DC motor':'Magnetic field (relative)','Electromagnetic induction':'Coil turns (relative)','AC generator':'Coil turns (relative)','Transformer':'Secondary turns (relative)','General properties of waves':'Wavelength (m)','Sound waves':'Wavelength (m)','Light waves':'Wavelength (relative)','Lenses':'Focal length (cm)','Space physics':'Orbital radius (relative)','Important rules':'Example value (relative)'};
const equations={
'Measurements':['T = t ÷ number of swings','T: period (s); t: total time (s).','One complete swing takes one period.'],
'Motion':['speed = distance ÷ time; a = (v − u) ÷ t','v: final velocity; u: initial velocity; a: acceleration; t: time.','A steeper speed–time graph means a greater acceleration.'],
'Forces':['W = mg','W: weight (N); m: mass (kg); g: gravitational field strength (N/kg).','Weight is the gravitational force acting on a mass.'],
'Centripetal force':['A resultant force points towards the centre','Speed can remain constant while direction changes.','Without a centre-directed force, the object would travel in a straight line.'],
'Newton’s laws':['F = ma','F: resultant force (N); m: mass (kg); a: acceleration (m/s²).','A larger force produces greater acceleration for the same mass.'],
'Adding vectors':['Resultant force = vector sum of forces','Direction matters: opposite forces subtract.','Forces are vectors, so you must consider direction as well as size.'],
'Hooke’s law':['F = kx','F: force (N); k: spring constant (N/m); x: extension (m).','Within the limit of proportionality, doubling force doubles extension.'],
'Centre of mass and moment':['Moment = force × perpendicular distance','Moment (N m); force (N); distance from pivot (m).','A longer lever arm creates a larger turning effect.'],
'Momentum':['p = mv; impulse = change in momentum','p: momentum (kg m/s); m: mass (kg); v: velocity (m/s).','Total momentum is conserved in an isolated collision, even when kinetic energy changes.'],
'Energy, work and power':['KE = ½mv²; GPE = mgΔh; W = Fd','KE and GPE: energy (J); W: work (J); d: distance (m).','Energy transfers between stores; it is not created or destroyed.'],
'Pressure':['p = F/A; liquid pressure = ρgh','p: pressure (Pa); F: force (N); A: area (m²).','The same force produces greater pressure on a smaller area.'],
'Kinetic theory':['Higher temperature → higher average particle kinetic energy','Temperature describes the average kinetic energy of particles.','Particles move randomly; heating generally makes them move faster.'],
'Gas laws':['p₁V₁ = p₂V₂ (constant temperature)','p: gas pressure; V: gas volume.','Compressing a fixed amount of gas at constant temperature increases pressure.'],
'Heating and cooling curve':['E = mcΔθ','E: energy (J); m: mass (kg); c: specific heat capacity (J/kg °C).','During a phase change, energy changes the arrangement of particles rather than temperature.'],
'Evaporation':['Evaporation can happen below boiling point','Higher-energy particles escape from the surface.','Evaporation removes energy and can cool the remaining liquid.'],
'Brownian motion':['No calculation is required for this observation','The visible particle is struck unevenly by tiny, randomly moving molecules.','Its path is irregular, not a regular repeating zigzag.'],
'Thermal expansion':['Heating generally increases a material’s dimensions','Expansion varies by material and temperature rise.','Particles vibrate more and their average separation can increase.'],
'Specific heat capacity':['E = mcΔθ','E: energy (J); m: mass (kg); c: specific heat capacity; Δθ: temperature change.','More mass or a higher heat capacity needs more energy for the same temperature rise.'],
'Heat transfer':['Energy flows from higher to lower temperature','Conduction, convection and radiation transfer thermal energy.','Convection needs a moving fluid; radiation does not need a medium.'],
'Atomic physics':['Half-life: time for activity to halve','Activity measures decays per second (Bq).','Radioactive decay is random for individual nuclei.'],
'Static electricity':['Like charges repel; opposite charges attract','Charges can transfer between objects by friction.','An electric field shows the direction of force on a positive test charge.'],
'Electric circuit':['I = Q/t; P = IV; E = IVt','I: current (A); Q: charge (C); V: voltage (V); t: time (s).','Current is the rate of charge flow; voltage is energy transferred per charge.'],
'Danger of electricity':['P = IV','High current can cause overheating; never test with mains electricity.','Fuses and breakers interrupt dangerous currents.'],
'Magnetism':['Field lines go from N to S outside a magnet','Closer lines represent a stronger field.','A compass aligns with the local magnetic field.'],
'Electromagnetic force':['Force changes with current and magnetic field','The force is perpendicular to both the current and field.','Reversing current reverses the force direction.'],
'Electromagnetic devices':['More turns/current can strengthen an electromagnet','A coil carrying current produces a magnetic field.','Electromagnets can be switched on and off.'],
'Fleming’s left hand rule examples':['Thumb: force; first finger: field; second finger: current','The three directions are perpendicular.','Reverse current or field to reverse the motor force.'],
'DC motor':['Motor effect: current in magnetic field experiences force','The split-ring commutator reverses coil current each half-turn.','This maintains turning in the same direction.'],
'Electromagnetic induction':['Changing magnetic field through a coil induces voltage','Faster change or more turns usually gives larger induced voltage.','A stationary magnet near a stationary coil does not induce a sustained voltage.'],
'AC generator':['A rotating coil produces alternating voltage','Output changes direction every half-turn.','Faster rotation raises the frequency of the alternating output.'],
'Transformer':['Vs/Vp = Ns/Np','V: voltage; N: number of turns; s: secondary; p: primary.','More secondary turns means a higher output voltage in an ideal transformer.'],
'General properties of waves':['v = fλ; f = 1/T','v: wave speed (m/s); f: frequency (Hz); λ: wavelength (m); T: period (s).','Wave speed depends on frequency and wavelength.'],
'Sound waves':['v = fλ','Sound is a longitudinal mechanical wave.','Higher frequency means higher pitch; greater amplitude means louder sound.'],
'Light waves':['n = sin i / sin r','i: angle of incidence; r: angle of refraction; n: refractive index.','Light bends when it crosses between materials with different optical properties.'],
'Lenses':['Converging lenses can form real or virtual images','Image type depends on object position relative to focal point.','Light rays bend at the lens surfaces.'],
'Space physics':['Orbital speed = 2πr/T; v = H₀d','r: orbital radius; T: orbital period; H₀: Hubble constant; d: galaxy distance.','More distant galaxies generally recede faster in the Hubble model.'],
'Important rules':['Use the formula that matches the quantities you know','Always write units and identify each symbol.','Check that your answer is physically sensible.']};
function updateLesson(){const name=selected,ls=$('#lesson'),sub=ls.options[ls.selectedIndex]?.textContent||name;const eq=equations[name]||['Observe and compare','Change one variable at a time.','Compare the results.'];$('#learning-goal').textContent='Understand '+sub.toLowerCase()+' using a clear scientific model.';$('#try-this').textContent='Change '+models[name][1].toLowerCase()+' and '+secondaryLabels[name].toLowerCase()+'. Predict the result, then compare the diagram and readings.';$('#formula').textContent=eq[0]+' — '+eq[1];$('#why').textContent=eq[2];$('#check').textContent='What changes if you increase '+models[name][1].toLowerCase()+' while keeping the other setting unchanged?';}

const groups=[['General Physics',['Measurements','Motion','Forces','Centripetal force',"Newton’s laws",'Adding vectors',"Hooke’s law",'Centre of mass and moment','Momentum','Energy, work and power','Pressure']],['Thermal Physics',['Kinetic theory','Gas laws','Heating and cooling curve','Evaporation','Brownian motion','Thermal expansion','Specific heat capacity','Heat transfer','Atomic physics']],['Electricity & Magnetism',['Static electricity','Electric circuit','Danger of electricity','Magnetism','Electromagnetic force','Electromagnetic devices',"Fleming’s left hand rule examples",'DC motor','Electromagnetic induction','AC generator','Transformer']],['Waves',['General properties of waves','Sound waves','Light waves','Lenses']],['Space Physics',['Space physics']],['Reference',['Important rules']]];
const topics=document.querySelector('#topics'), search=document.querySelector('#search'), canvas=document.querySelector('#sim'),ctx=canvas.getContext('2d');
const models={
 'Measurements':['ruler','Object length','cm',1,20,8,'Scale divisions and uncertainty'],
 'Motion':['motion','Initial velocity','m/s',0,25,8,'Displacement changes with time and acceleration'],
 'Forces':['motion','Applied force','N',0,40,15,'Newton’s second law: F = ma'],
 'Centripetal force':['orbit','Rotation speed','turns/s',0.2,5,2,'Centripetal force: F = mω²r'],
 'Newton’s laws':['motion','Net force','N',-30,30,10,'Acceleration depends on net force and mass'],
 'Adding vectors':['vectors','Vector A','N',-20,20,10,'The resultant is the vector sum'],
 'Hooke’s law':['spring','Applied force','N',0,30,10,'Extension x = F/k until the elastic limit'],
 'Centre of mass and moment':['lever','Force','N',0,40,15,'Turning moment = force × perpendicular distance'],
 'Momentum':['collision','Object A speed','m/s',0,20,8,'Momentum p = mv; explore a collision'],
 'Energy, work and power':['motion','Applied force','N',0,40,15,'Work done W = Fs; energy transfer'],
 'Pressure':['pressure','Applied force','N',0,100,40,'Pressure P = F/A'],
 'Kinetic theory':['particles','Temperature','K',100,800,350,'Particles move faster as temperature rises'],
 'Gas laws':['particles','Temperature','K',150,700,300,'For a fixed volume, pressure rises with temperature'],
 'Heating and cooling curve':['heat','Heating power','W',0,100,40,'Observe the temperature curve and phase-change plateau'],
 'Evaporation':['particles','Temperature','°C',0,100,35,'Faster molecules escape from a liquid surface'],
 'Brownian motion':['particles','Temperature','K',150,650,300,'Random particle collisions create irregular motion'],
 'Thermal expansion':['spring','Temperature rise','°C',0,150,50,'Length increases approximately as ΔL = αLΔT'],
 'Specific heat capacity':['heat','Heater power','W',0,120,50,'Temperature rise ΔT = Pt/(mc)'],
 'Heat transfer':['heat','Heat flow','W',0,120,50,'Energy moves from hot to cold'],
 'Atomic physics':['orbit','Activity','Bq',1,100,50,'Simplified atom illustration, not a quantum model'],
 'Static electricity':['charges','Charge magnitude','relative',0,10,4,'Like charges repel; unlike charges attract'],
 'Electric circuit':['circuit','Voltage','V',0,24,12,'Current I = V/R'],
 'Danger of electricity':['circuit','Voltage','V',0,24,12,'Illustrative low-voltage circuit only; never experiment with mains'],
 'Magnetism':['field','Field strength','relative',1,10,5,'Magnetic field direction around a bar magnet'],
 'Electromagnetic force':['field','Current','A',0,10,4,'Force depends on current and magnetic field'],
 'Electromagnetic devices':['field','Coil current','A',0,10,4,'A current-carrying coil produces a magnetic field'],
 "Fleming’s left hand rule examples":['field','Current','A',0,10,4,'Motor force is perpendicular to current and field'],
 'DC motor':['motor','Current','A',0,10,4,'A current-carrying coil rotates in a magnetic field'],
 'Electromagnetic induction':['motor','Rotation rate','rev/s',0,6,2,'Changing magnetic flux induces an emf'],
 'AC generator':['motor','Rotation rate','rev/s',0,6,2,'A rotating coil generates alternating emf'],
 'Transformer':['circuit','Primary voltage','V',0,24,12,'Ideal transformer: Vs/Vp = Ns/Np'],
 'General properties of waves':['wave','Frequency','Hz',0.5,8,2,'Wave speed v = fλ'],
 'Sound waves':['wave','Frequency','Hz',0.5,8,3,'Sound is a longitudinal wave; plotted as pressure variation'],
 'Light waves':['wave','Frequency','relative',0.5,8,3,'Light is transverse electromagnetic radiation'],
 'Lenses':['lens','Object distance','cm',12,90,45,'Light rays bend at a lens; explore where an image forms'],
 'Space physics':['orbit','Orbital speed','relative',0.2,5,1.5,'Gravity provides the centripetal acceleration'],
 'Important rules':['vectors','Vector A','N',-20,20,10,'Explore vector addition and resultant forces']
};
const $=s=>document.querySelector(s);const staticTopics=new Set(['Measurements','Adding vectors','Hooke’s law','Centre of mass and moment','Pressure','Thermal expansion','Static electricity','Electric circuit','Danger of electricity','Magnetism','Electromagnetic force','Electromagnetic devices',"Fleming’s left hand rule examples",'Transformer','Lenses','Important rules']);let selected='Motion',playing=false,elapsed=0,last=0,raf=0,particles=[],trail=[];
function drawTopics(){topics.replaceChildren();let q=search.value.toLowerCase();for(const [group,items] of groups){let hits=items.filter(t=>t.toLowerCase().includes(q));if(!hits.length)continue;let h=document.createElement('div');h.className='group';h.textContent=group;topics.append(h);for(const name of hits){let b=document.createElement('button');b.className='topic'+(name===selected?' active':'');b.textContent=name;b.onclick=()=>select(name);topics.append(b)}}}
function select(name){selected=name;playing=false;elapsed=0;trail=[];$('#play').textContent='▶ Play';$('#transport').hidden=staticTopics.has(name);$('#collision-options').hidden=name!=='Momentum';$('#heading').textContent=name;let [kind,label,unit,min,max,val,note]=models[name];$('#model-type').textContent=kind==='motion'||kind==='orbit'||kind==='motor'||kind==='spring'?'Animated 2D model':'Interactive simulation';$('#description').textContent=note;let a=$('#primary');a.min=min;a.max=max;a.step=(max-min<=10?.1:1);a.value=val;$('#primary-name').textContent=label+' ('+unit+')';$('#secondary').value=5;const ls=$('#lesson');ls.replaceChildren();(lessons[name]||[name]).forEach((n,i)=>{let opt=document.createElement('option');opt.value=i;opt.textContent=n;ls.append(opt)});$('#secondary-name').textContent=secondaryLabels[name]||'Reference quantity (relative units)';updateLesson();$('#time').textContent='0.0 s';resetParticles();drawTopics();render()}
function resetParticles(){particles=Array.from({length:44},(_,i)=>({x:Math.random()*680,y:Math.random()*300,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2}))}
const val=()=>+$('#primary').value,other=()=>+$('#secondary').value;
function render(){let W=canvas.width,H=canvas.height,k=models[selected][0],v=val(),o=other(),t=elapsed;ctx.clearRect(0,0,W,H);let bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#d9f5ff');bg.addColorStop(1,'#eff2ff');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);ctx.strokeStyle='#c9e0f3';ctx.lineWidth=1;for(let x=0;x<W;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=0;y<H;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
let text='';const line=(x,y,X,Y,color='#0a73b7',width=4)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()};const ball=(x,y,r,color)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()};const label=(s,x,y,size=18)=>{ctx.font='600 '+size+'px system-ui';ctx.fillStyle='#173d65';ctx.fillText(s,x,y)};
if(k==='motion'||k==='collision'){let a=(selected==='Motion'?o-5:v/Math.max(o,1)),dis=v*t+.5*a*t*t,x=85+((dis*4)%500+500)%500;line(45,260,630,260,'#3d7aa4',8);ctx.fillStyle='#ffb62f';ctx.fillRect(x,205,76,53);ctx.fillStyle='#e17a19';ctx.beginPath();ctx.moveTo(x+76,205);ctx.lineTo(x+95,191);ctx.lineTo(x+95,243);ctx.lineTo(x+76,258);ctx.fill();ball(x+15,264,12,'#1b4776');ball(x+63,264,12,'#1b4776');label('→ motion',50,45);text='Displacement: '+dis.toFixed(1)+' m  |  Speed: '+(v+a*t).toFixed(1)+' m/s';if(k==='collision'){ball(560,229,30,'#18b8cf');text='Momentum A: '+(v*o).toFixed(1)+' kg·m/s'}}
else if(k==='orbit'||k==='motor'){let cx=345,cy=165,r=100,ang=t*v;ctx.beginPath();ctx.ellipse(cx,cy,r*1.6,r*.7,0,0,7);ctx.strokeStyle='#5ca5cf';ctx.lineWidth=5;ctx.stroke();ball(cx,cy,37,'#ffc633');let x=cx+Math.cos(ang)*r*1.6,y=cy+Math.sin(ang)*r*.7;line(cx,cy,x,y,'#0b6eae',3);ball(x,y,24,'#10b3d1');label(k==='motor'?'Rotating coil (simplified)':'Orbital motion',25,43);text=k==='motor'?'Rotation angle: '+((ang*180/Math.PI)%360).toFixed(0)+'°':'Centripetal acceleration ∝ '+(v*v).toFixed(2)}
else if(k==='spring'){let ext=Math.min(145,v/(o||1)*35),x=120;line(70,90,70,250,'#245782',10);ctx.beginPath();ctx.moveTo(70,170);for(let i=0;i<18;i++)ctx.lineTo(85+i*(10+ext/18),170+(i%2?28:-28));ctx.strokeStyle='#1282c7';ctx.lineWidth=6;ctx.stroke();ctx.fillStyle='#ffbd37';ctx.fillRect(260+ext,130,95,90);label('Spring and load',28,42);text='Approx. extension: '+(v/o).toFixed(2)+' m (illustrative)'}
else if(k==='lever'){line(80,205,610,205,'#2d7aa9',10);ctx.beginPath();ctx.moveTo(345,205);ctx.lineTo(300,275);ctx.lineTo(390,275);ctx.fillStyle='#ffc633';ctx.fill();line(540,110,540,190,'#e27b24',5);label('↓ F',550,120);text='Moment: '+(v*o).toFixed(1)+' N·m (distance = '+o+' m)'}
else if(k==='wave'||k==='heat'){ctx.beginPath();for(let x=0;x<W;x+=3){let y=170+(k==='wave'?80*Math.sin(x*v*.013-t*4):70*Math.sin(x*.015-t*v*.04));x===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.strokeStyle='#008fc7';ctx.lineWidth=5;ctx.stroke();label(k==='wave'?'Animated wave':'Heating curve (concept)',25,42);text=k==='wave'?'Frequency setting: '+v:'Heating power: '+v+' W'}
else if(k==='particles'){ctx.strokeStyle='#4790bb';ctx.lineWidth=5;ctx.strokeRect(70,55,540,230);for(let p of particles){let speed=Math.sqrt(v/300);let x=70+(p.x+t*p.vx*65*speed+54000)%540,y=55+(p.y+t*p.vy*65*speed+23000)%230;ball(x,y,6,'#1d98cb')}label('Particle motion',25,42);text='Temperature: '+v+'  |  relative speed ∝ √T'}
else if(k==='circuit'){ctx.strokeStyle='#1e78ac';ctx.lineWidth=7;ctx.strokeRect(160,85,350,180);ctx.fillStyle='#ffcc3d';ctx.fillRect(145,140,32,70);ctx.fillStyle='#e99419';ctx.fillRect(135,158,10,35);ball(510,175,35,'#ffe78a');label('R',498,183);for(let i=0;i<8;i++)ball(160+(i*54+t*v*9)%350,85,5,'#ff8c2a');label('Simple DC circuit',25,42);text='Current I = V/R = '+(v/o).toFixed(2)+' A'}
else if(k==='field'||k==='charges'){for(let i=-3;i<=3;i++){ctx.beginPath();ctx.ellipse(340,170,60+i*20,35+Math.abs(i)*22,0,0,Math.PI*2);ctx.strokeStyle='#1f91c7';ctx.lineWidth=2;ctx.stroke()}ctx.fillStyle='#e95459';ctx.fillRect(275,135,65,70);ctx.fillStyle='#2786d2';ctx.fillRect(340,135,65,70);label('N',292,177);label('S',363,177);label('Magnetic / electric field',25,42);text='Field control: '+v}
else if(k==='lens'){line(335,55,335,285,'#08a3c3',7);line(90,170,590,170,'#6d93aa',2);let u=v,f=20,im=1/(1/f-1/u),ix=335+Math.max(-280,Math.min(280,im*3));line(335-u*3,170,335-u*3,100,'#e28a22',7);line(335-u*3,100,335,100,'#e28a22',3);line(335,100,ix,170+(im/u)*70,'#e28a22',3);label('Converging lens',25,42);text='Image distance: '+(isFinite(im)?im.toFixed(1):'∞')+' cm'}
else if(k==='vectors'){let ax=340+v*8,ay=170,by=170-o*13;line(340,170,ax,ay,'#e58a20',6);line(ax,ay,ax,by,'#0f94c9',6);line(340,170,ax,by,'#1c9e72',5);label('Vector addition',25,42);text='Resultant magnitude: '+Math.hypot(v,o).toFixed(2)+' N'}
else if(k==='pressure'){ctx.fillStyle='#ffbd39';ctx.fillRect(250,110,180,120);line(230,240,455,240,'#1e78ac',9);label('Applied force ↓',245,80);text='Pressure = '+(v/o).toFixed(2)+' Pa (area '+o+' m²)'}
else {line(80,170,600,170);text='Value: '+v}
if(selected==='Momentum'){text=renderCollision(ctx,canvas,v,o,t)}else if(selected==='Brownian motion'){text=renderBrownian(ctx,v,o,t)}else if(window.renderUniqueLab){const unique=window.renderUniqueLab(ctx,canvas,selected,v,o,t,playing);if(unique)text=unique;}$('#readout').textContent=text;$('#primary-value').textContent=v;$('#secondary-value').textContent=o;$('#time').textContent=t.toFixed(1)+' s'}
function tick(ts){if(!playing)return;if(last)elapsed+=Math.min((ts-last)/1000,.06);last=ts;render();raf=requestAnimationFrame(tick)}
$('#play').onclick=()=>{playing=!playing;last=0;$('#play').textContent=playing?'⏸ Pause':'▶ Play';if(playing)raf=requestAnimationFrame(tick);else cancelAnimationFrame(raf)};
$('#reset').onclick=()=>{playing=false;cancelAnimationFrame(raf);elapsed=0;trail=[];last=0;$('#play').textContent='▶ Play';resetParticles();render()};
for(const id of ['collision-type','mass-b','speed-b'])$('#'+id).addEventListener('input',()=>{playing=false;cancelAnimationFrame(raf);elapsed=0;last=0;$('#play').textContent='▶ Play';render()});$('#primary').oninput=render;$('#secondary').oninput=render;search.oninput=drawTopics;$('#lesson').onchange=updateLesson;

const subtopicGuides={
'Motion':{
'Distance and speed':['How far does the car travel?','Increase its speed, then play the animation for the same amount of time.','distance = speed × time','At a steady speed of 4 m/s, the car covers 12 m in 3 s.','If speed doubles and time stays the same, what happens to distance?','Distance doubles.'],
'Speed–time graphs':['Understand how a speed–time graph describes movement.','Watch how the speed changes as time passes.','acceleration = change in velocity ÷ time','A horizontal line means constant speed; a rising straight line means constant acceleration.','What does the area under a speed–time graph represent?','Distance travelled (for non-negative speed).'],
'Acceleration':['See how acceleration changes velocity every second.','Change acceleration. Positive acceleration speeds up a car already moving forwards.','a = (v − u) ÷ t; v = u + at','If a car starts at 2 m/s and accelerates at 3 m/s² for 2 s, its final velocity is 8 m/s.','What is the acceleration when velocity stays constant?','Zero.'],
'Distance–time graphs':['See the difference between moving and standing still.','Compare a steeper graph with a flat graph.','speed = gradient of a distance–time graph','A flat section means the object is stationary.','What does a steeper straight line show?','A higher speed.']},
'Momentum':{
'Momentum p = mv':['See how mass and velocity affect momentum.','Change cart A mass and velocity; compare its momentum.','p = mv','A 2 kg cart moving at 3 m/s has momentum 6 kg m/s.','If the mass doubles at the same velocity, what happens to momentum?','It doubles.'],
'Elastic collision':['Observe a collision where kinetic energy is conserved.','Choose Elastic, change both masses and speeds, then press Play.','total momentum before = total momentum after','In an ideal elastic collision, both total momentum and total kinetic energy stay the same.','Is kinetic energy conserved in an elastic collision?','Yes.'],
'Inelastic collision':['See what happens when some kinetic energy changes to other forms.','Choose Inelastic and compare kinetic energy before and after.','total momentum before = total momentum after','Momentum is conserved in an isolated collision, even when kinetic energy decreases.','Is total momentum conserved in an isolated inelastic collision?','Yes.'],
'Perfectly inelastic collision':['Watch two carts stick together after colliding.','Choose Perfectly inelastic and press Play.','m₁u₁ + m₂u₂ = (m₁ + m₂)v','After impact, both carts move with one shared velocity.','Do the carts separate after a perfectly inelastic collision?','No, they stick together.'],
'Impulse':['Connect force, collision time and momentum change.','Compare different masses and approach speeds.','impulse = force × time = change in momentum','A longer collision time can reduce average force for the same momentum change.','What does impulse equal?','Change in momentum.'],
'Explosion and recoil':['Understand why objects move in opposite directions.','Imagine the two carts initially together, then pushing apart.','total momentum before = total momentum after','When initial momentum is zero, the two momenta after separation are equal and opposite.','Why do two objects recoil in opposite directions?','To conserve total momentum.']},
'Brownian motion':{
'Random zigzag path':['Observe an irregular, unpredictable particle path.','Press Play and follow the large particle trail.','No equation needed','The visible particle changes direction because impacts are uneven.','Does the particle follow a repeating pattern?','No.'],
'Uneven molecular collisions':['Understand why the visible particle changes direction.','Watch the tiny molecules collide with the larger particle.','No equation needed','The molecules hit from different sides with unequal total pushes.','What causes the visible particle to move?','Random collisions with surrounding molecules.'],
'Effect of temperature':['Explore how heating affects random molecular movement.','Increase temperature, then compare the movement.','Higher temperature → faster average molecular movement','Hotter molecules generally transfer more energy in collisions.','Does higher temperature generally make molecular movement faster?','Yes.']},
'Electric circuit':{
'Series circuits':['Understand a single path for current.','Compare the circuit when resistance increases.','I = V ÷ R','In series, current is the same through every component.','How many paths does a series circuit have?','One.'],
'Parallel circuits':['Understand branches in a circuit.','Compare how changing resistance affects the current.','I = V ÷ R','In parallel, components are connected across the same potential difference.','Is the potential difference across parallel branches the same?','Yes.']},
'General properties of waves':{
'Amplitude and wavelength':['Identify wave height and the distance between peaks.','Change frequency and wavelength, then observe the pattern.','wave speed = frequency × wavelength','Amplitude is maximum displacement; wavelength is one full cycle.','Is amplitude the same as wavelength?','No.'],
'Frequency and period':['Connect oscillations per second to time per oscillation.','Change frequency and watch how fast the wave cycles.','f = 1 ÷ T','A wave at 2 Hz has a period of 0.5 s.','What is the period of a 4 Hz wave?','0.25 s.']}
};
const originalUpdateLesson=updateLesson;
updateLesson=function(){originalUpdateLesson();const sub=$('#lesson').selectedOptions[0]?.textContent;const guide=subtopicGuides[selected]?.[sub];if(guide){$('#learning-goal').textContent=guide[0];$('#try-this').textContent=guide[1];$('#formula').textContent=guide[2]+' — '+guide[3];$('#check').textContent=guide[4];$('#answer').textContent=guide[5];}else{$('#answer').textContent='Think about what the diagram and values show, then test your prediction.';}$('#answer').hidden=true;$('#show-answer').textContent='Show answer';};
$('#show-answer').onclick=()=>{const a=$('#answer');a.hidden=!a.hidden;$('#show-answer').textContent=a.hidden?'Show answer':'Hide answer';};

select('Motion');

function renderCollision(c,canvas,u1,m1,t){
 const m2=+$('#mass-b').value,u2=+$('#speed-b').value,type=$('#collision-type').value;
 const e=type==='elastic'?1:type==='perfect'?0:0.45;
 const v1=(m1*u1+m2*u2-m2*e*(u1-u2))/(m1+m2);
 const v2=(m1*u1+m2*u2+m1*e*(u1-u2))/(m1+m2);
 const p0=m1*u1+m2*u2,p1=m1*v1+m2*v2;
 const ke0=.5*m1*u1*u1+.5*m2*u2*u2,ke1=.5*m1*v1*v1+.5*m2*v2*v2;
 $('#mass-b-value').textContent=m2;$('#speed-b-value').textContent=u2;
 const initialGap=300,relative=u1-u2,hit=relative>0?initialGap/(relative*12):Infinity;
 const before=t< hit,post=Math.max(0,t-hit);
 let x1=105+u1*12*Math.min(t,hit),x2=405+u2*12*Math.min(t,hit);
 if(!before){x1+=v1*12*post;x2+=v2*12*post;if(type==='perfect')x2=x1+98;}
 // Keep a stable world-to-screen camera as carts travel beyond the track.
 const center=(x1+x2+96)/2,offset=Math.max(-300,Math.min(300,340-center));x1+=offset;x2+=offset;
 c.clearRect(0,0,680,330);const g=c.createLinearGradient(0,0,680,330);g.addColorStop(0,'#e2f6ff');g.addColorStop(1,'#fff4d5');c.fillStyle=g;c.fillRect(0,0,680,330);
 c.fillStyle='#17486c';c.font='bold 18px system-ui';c.fillText('Two-cart collision lab',20,34);
 c.fillStyle='#648ca5';c.fillRect(0,253,680,7);
 for(const [x,color,tag,m,vel] of [[x1,'#f3b333','A',m1,before?u1:v1],[x2,'#12a7c7','B',m2,before?u2:v2]]){
 c.fillStyle=color;c.fillRect(x,185,94,65);c.fillStyle='#183d5a';c.beginPath();c.arc(x+18,255,11,0,Math.PI*2);c.arc(x+76,255,11,0,Math.PI*2);c.fill();c.font='bold 18px system-ui';c.fillText(tag,x+37,214);c.font='12px system-ui';c.fillText(m+' kg',x+28,236);
 c.strokeStyle='#e1791c';c.lineWidth=4;const sign=Math.sign(vel),len=Math.min(85,Math.abs(vel)*5);c.beginPath();c.moveTo(x+47,166);c.lineTo(x+47+sign*len,166);c.stroke();
 }
 c.fillStyle='#1c5577';c.font='bold 15px system-ui';c.fillText(before?(relative>0?'Approaching collision':'No collision: A is not catching B'):'After collision',20,310);
 return `Before: p = ${p0.toFixed(2)} kg·m/s, KE = ${ke0.toFixed(2)} J | After: vA = ${v1.toFixed(2)} m/s, vB = ${v2.toFixed(2)} m/s, p = ${p1.toFixed(2)} kg·m/s, KE = ${ke1.toFixed(2)} J | Energy lost = ${(ke0-ke1).toFixed(2)} J`;
}

function renderBrownian(c,temp,size,t){const W=680,H=330;c.clearRect(0,0,W,H);c.fillStyle='#ecf8ff';c.fillRect(0,0,W,H);c.fillStyle='#164b70';c.font='bold 17px system-ui';c.fillText('Brownian motion — view through a microscope',20,28);const speed=Math.sqrt(temp/300),steps=Math.min(240,Math.floor(t*14*speed)),path=[{x:340,y:165}];let x=340,y=165;for(let i=0;i<steps;i++){const angle=Math.sin(i*12.9898+7.2)*43758.5453;const angle2=Math.sin(i*78.233+21.9)*12345.6789;let dx=((angle-Math.floor(angle))*2-1)*13/Math.sqrt(size/5),dy=((angle2-Math.floor(angle2))*2-1)*13/Math.sqrt(size/5);x=Math.max(35,Math.min(645,x+dx));y=Math.max(48,Math.min(285,y+dy));path.push({x,y})}c.beginPath();path.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.strokeStyle='#eb7b25';c.lineWidth=3;c.stroke();for(let i=0;i<90;i++){const px=25+((i*73.7+t*(i%2?23:-18)*speed)%630+630)%630,py=42+((i*39.7+t*(i%3?19:-25)*speed)%245+245)%245;c.beginPath();c.arc(px,py,2.4,0,Math.PI*2);c.fillStyle='#64b7d5';c.fill()}c.beginPath();c.arc(x,y,9,0,Math.PI*2);c.fillStyle='#df542d';c.fill();c.strokeStyle='#8e341d';c.lineWidth=2;c.stroke();const end=path.at(-1),prev=path[Math.max(0,path.length-2)];if(prev&&end!==prev){const dx=end.x-prev.x,dy=end.y-prev.y,len=Math.hypot(dx,dy)||1;c.strokeStyle='#d75232';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x+dx/len*28,y+dy/len*28);c.stroke()}c.font='13px system-ui';c.fillStyle='#1a557a';c.fillText('Orange: visible particle + its irregular trail',18,315);return 'The visible particle changes direction unpredictably because of unequal collisions with smaller molecules. Temperature: '+temp+' K (illustrative).';}
