
'use strict';
/* ============ DATA ============ */
var V={
 khan:{t:'Logarithms — intro',c:'Khan Academy · watch before Module 0 exam',u:'https://www.youtube.com/watch?v=Z5myJ8dg_rM'},
 newton2:{t:"STEMonstrations: Newton's 2nd Law",c:'NASA · filmed on the ISS',u:'https://www.youtube.com/watch?v=sPZ2bjW53c8'},
 newton3:{t:"STEMonstrations: Newton's Third Law",c:'NASA · filmed on the ISS',u:'https://www.youtube.com/watch?v=dCF--YOjiOw'},
 rocketEq:{t:'Rockets: 3 Problems, 1 Solution',c:'The rocket equation and staging, visualised',u:'https://www.youtube.com/watch?v=WtZH9lZdqDc'},
 raptor:{t:"Is SpaceX's Raptor engine the king of rocket engines?",c:'Everyday Astronaut · propellants + engine cycles deep dive',u:'https://www.youtube.com/watch?v=LbH1ZDImaI8'},
 sideways:{t:'Why Rockets Fly Sideways Instead of Straight Up',c:'Gravity turn, Max-Q and orbital speed',u:'https://www.youtube.com/watch?v=82CGIdx5MXE'},
 orbit:{t:"Why Don't Satellites Fall Down?",c:'Orbits in two minutes',u:'https://www.youtube.com/watch?v=N0pKhVHStYA'},
 cubesat:{t:'Who Flies a CubeSat? Concept of Operations Explained',c:'A CubeSat mission from deployment to burn-up',u:'https://www.youtube.com/watch?v=PbIcVrP5-mI'},
 printed:{t:'The Genius of 3D Printed Rockets',c:'Veritasium · how real engines are made today',u:'https://www.youtube.com/watch?v=kz165f1g8-E'}
};
function L(t,min,body,formula,example,watch,q,opts,a,why){return{t:t,min:min,body:body,formula:formula,example:example,watch:watch,check:{q:q,opts:opts,a:a,why:why}}}
function Q(q,opts,a,why){return{q:q,opts:opts,a:a,why:why}}
function E(q,unit,ans,tol,steps){return{q:q,unit:unit,ans:ans,tol:tol,steps:steps}}
var MODULES=[
{n:'00',t:'Math Refresher',s:'Only the math rocket science actually needs: units, rearranging equations, and logarithms — the key to the rocket equation.',goal:'You can convert units, solve for any variable, and read ln(x) without fear.',
 lessons:[
  L('Units are not decoration',8,['Every rocket number carries a unit, and mixing units has destroyed real spacecraft. In 1999 NASA lost the $125M Mars Climate Orbiter because one team used pound-seconds and the other newton-seconds. In this academy we use SI: metres, kilograms, seconds, newtons.','Speeds will jump between m/s and km/s constantly. Orbital speed is 7.8 km/s = 7,800 m/s. Before any calculation, ask: are all my units speaking the same language?'],
   '1 km/s = 1,000 m/s · 1 kN = 1,000 N · 1 tonne = 1,000 kg','Falcon 9 liftoff mass ≈ 549 tonnes = 549,000 kg. Its thrust ≈ 7,600 kN = 7,600,000 N. Same rocket, two unit systems — always convert before dividing.',null,
   'A rocket moves at 2.4 km/s. In m/s that is…',['240 m/s','2,400 m/s','24,000 m/s'],1,'Multiply by 1,000: 2.4 × 1,000 = 2,400 m/s.'),
  L('Rearranging equations',10,['An equation is a balance. Whatever you do to one side, do to the other. If F = m·a and you want a, divide both sides by m: a = F/m. That one move — isolate the unknown — is 90% of rocket math.','Worked example: a 500 kg satellite feels 1,000 N of thrust. a = F/m = 1,000/500 = 2 m/s². Check the units: N/kg = (kg·m/s²)/kg = m/s². Units confirming the answer is a professional habit.'],
   'F = m·a  →  a = F/m  →  m = F/a','Electron rocket: mass ≈ 13,000 kg, liftoff thrust ≈ 190 kN. a from thrust alone = 190,000/13,000 ≈ 14.6 m/s², minus gravity 9.8 gives ≈ 4.8 m/s² upward at liftoff.',null,
   'If v = a·t and v = 60 m/s, a = 3 m/s², then t = …',['180 s','20 s','57 s'],1,'t = v/a = 60/3 = 20 s.'),
  L('Logarithms: the rocket equation\'s secret',12,['A logarithm answers: "e to what power gives me this number?" ln(7.39) ≈ 2 because e² ≈ 7.39. The natural log grows slowly: ln(10) ≈ 2.30, ln(100) ≈ 4.61, ln(1000) ≈ 6.91. Each ×10 in input only adds ≈2.3 to the output.','This slow growth is the tyranny of rocketry. Doubling your fuel does not double your speed gain — it adds a fixed amount. Module 3 builds everything on this one idea, so play with the lab until ln feels friendly.'],
   'ln(eˣ) = x · e ≈ 2.718 · ln(2) ≈ 0.693','Saturn V: 2,970 t at liftoff sent ≈ 140 t to low Earth orbit — a mass ratio over 21. ln(21) ≈ 3.04. That small number is why the rocket had to be so enormous.','khan',
   'ln(100) is closest to…',['10','4.6','2.3'],1,'e^4.6 ≈ 100, so ln(100) ≈ 4.6. ln(10) ≈ 2.3 — each ×10 adds ≈2.3.')],
 lab:{t:'Log explorer',brief:'Slide the mass ratio and watch ln grow — slowly. Find how big the ratio must get before ln reaches 3, then 4.'},
 project:{t:'Unit audit',brief:'Take any rocket you like (Falcon 9, Electron, Saturn V). Write its liftoff mass and thrust in kg and N, then compute thrust ÷ mass. Compare with g = 9.8 m/s² — the rocket only lifts if its number is bigger.',steps:['Pick a rocket and find mass + thrust','Convert both to kg and N','Compute thrust/mass and compare to 9.8']},
 quiz:[Q('7.8 km/s equals…',['780 m/s','7,800 m/s','78,000 m/s'],1,'×1,000.'),
  Q('From Δv = vₑ·ln(m₀/mf), solving for ln(m₀/mf) gives…',['Δv · vₑ','Δv / vₑ','vₑ / Δv'],1,'Divide both sides by vₑ.'),
  Q('ln(e³) = …',['e','3','9'],1,'ln undoes eˣ.'),
  Q('Why did Mars Climate Orbiter fail?',['Ran out of fuel','Mixed imperial and metric units','Hit an asteroid'],1,'Pound-seconds vs newton-seconds, 1999.')],
 exam:[E('Compute ln(10), to 2 decimal places.','',2.30,0.05,'ln(10): e^2.3 ≈ 9.97 ≈ 10, so ln(10) ≈ 2.30.'),
  E('Orbital speed is 7.8 km/s. Express it in m/s.','m/s',7800,10,'Multiply by 1,000: 7.8 × 1,000 = 7,800 m/s.'),
  E('Compute e² (the mass ratio that gives Δv = 2·vₑ), to 2 decimal places.','',7.39,0.05,'e ≈ 2.718; 2.718² ≈ 7.39.')],
 cards:[['What does ln(x) ask?','"e to what power equals x?" ln(7.39) ≈ 2 because e² ≈ 7.39.'],['ln(10), ln(100), ln(1000)?','≈ 2.30, 4.61, 6.91 — each ×10 adds ≈2.3.'],['SI units for mass, force, speed?','kg, newtons (N), m/s. Convert km/s → m/s by ×1,000.']]},

{n:'01',t:'Motion & Forces',s:'Velocity, acceleration, Newton\'s three laws, and gravity — the physics every launch is built on.',goal:'You can predict how any force changes any mass\'s motion.',
 lessons:[
  L('Velocity and acceleration',9,['Velocity is speed with a direction: 7.8 km/s sideways is a completely different mission from 7.8 km/s straight up. Acceleration is how fast velocity changes, in m/s². A car doing 0–100 km/h in 10 s accelerates at about 2.8 m/s².','Gravity accelerates everything near Earth\'s surface at g = 9.8 m/s². Drop a ball: after 1 s it moves at 9.8 m/s, after 2 s at 19.6 m/s. A rocket fighting gravity pays this tax every second it burns upward — remember that in Module 6.'],
   'v = a·t (from rest) · distance = ½·a·t²','Falcon 9 at liftoff accelerates upward at only ≈ 4–5 m/s² net. By stage separation (~2.5 min) it is moving ≈ 2.3 km/s — acceleration grew as fuel burned off and mass dropped.',null,
   'A rocket accelerates at 5 m/s² for 20 s from rest. Final speed?',['25 m/s','100 m/s','4 m/s'],1,'v = a·t = 5 × 20 = 100 m/s.'),
  L('Newton\'s laws, the whole game',11,['First law: no net force, no change — a coasting spacecraft keeps its velocity forever. Second law: F = m·a — force is what changes motion, and heavier things need more force for the same change. Third law: every action has an equal opposite reaction.','That third law is the rocket. The engine throws exhaust down; the exhaust pushes the rocket up with exactly the same force. No air needed, no ground needed — rockets actually work better in vacuum.'],
   'F = m·a · action force = −reaction force','The ISS (420 t) needs only ≈ 0.5 N of average drag compensation to hold altitude — in orbit, Newton\'s first law does almost all the work.','newton2',
   'A 1,000 kg craft feels 2,000 N net force. Its acceleration?',['0.5 m/s²','2 m/s²','2,000 m/s²'],1,'a = F/m = 2,000/1,000 = 2 m/s².'),
  L('Gravity and weight',10,['Mass (kg) is how much stuff; weight (N) is gravity pulling on it: W = m·g. A 70 kg astronaut weighs 686 N on Earth, 114 N on the Moon, and still has 70 kg of mass everywhere — pushing them sideways takes the same force.','Gravity weakens with distance: at ISS altitude (400 km) it is still ≈ 8.7 m/s², about 89% of surface gravity. Astronauts float not because gravity vanished, but because they are falling around Earth. Module 6 makes this precise.'],
   'W = m·g · g = 9.8 m/s² at Earth\'s surface','Saturn V at liftoff: mass 2,970 t → weight ≈ 29.1 MN. Its five F-1 engines made ≈ 34.5 MN of thrust. The difference is what lifted Apollo.','newton3',
   'A 50 kg satellite on Earth weighs about…',['50 N','490 N','5,000 N'],1,'W = 50 × 9.8 = 490 N.')],
 lab:{t:'Force & motion simulator',brief:'Set force and mass, then launch the test mass. Notice: doubling mass halves acceleration — F = m·a never negotiates.'},
 project:{t:'Drop test',brief:'Drop a ball from a measured height (phone slow-motion helps). Time the fall, then check h = ½·g·t². If your numbers disagree, find out why — reaction time? height error? That debugging is engineering.',steps:['Measure a drop height','Time 3 drops, average them','Compare with ½·9.8·t² and explain the gap']},
 quiz:[Q('Acceleration units are…',['m/s','m/s²','kg·m/s'],1,'Change of velocity per second.'),
  Q('In deep space with engines off, a craft…',['Slowly stops','Keeps its velocity','Falls down'],1,'Newton\'s first law.'),
  Q('Weight of a 200 kg probe on Earth ≈',['200 N','1,960 N','20 N'],1,'200 × 9.8.'),
  Q('Gravity at ISS altitude is about…',['Zero','89% of surface','50% of surface'],1,'≈8.7 m/s² — astronauts fall around Earth.')],
 exam:[E('A 500 kg craft accelerates at 4 m/s². Net force needed?','N',2000,20,'F = m·a = 500 × 4 = 2,000 N.'),
  E('From rest at a = 3 m/s², speed after 10 s?','m/s',30,0.5,'v = a·t = 3 × 10 = 30 m/s.'),
  E('Weight of a 70 kg astronaut on Earth (g = 9.8)?','N',686,7,'W = m·g = 70 × 9.8 = 686 N.')],
 cards:[['Newton\'s second law?','F = m·a. Force changes motion; more mass needs more force.'],['Mass vs weight?','Mass = kg of stuff, same everywhere. Weight = m·g in newtons, changes with gravity.'],['Why do ISS astronauts float?','They are in continuous free-fall around Earth; gravity there is still ≈89% of surface.']]},

{n:'02',t:'How Rockets Work',s:'Momentum, thrust, and why throwing mass backward is the only way to move in space.',goal:'You can compute thrust from exhaust speed and flow rate, and explain why rockets need no air.',
 lessons:[
  L('Momentum: the currency of spaceflight',10,['Momentum p = m·v. In a closed system total momentum never changes. An astronaut (80 kg) throws a 2 kg wrench at 5 m/s: the wrench gains 10 kg·m/s, so the astronaut gains 10 kg·m/s the other way — drifting at 10/80 = 0.125 m/s. Slow, but it works.','A rocket is that astronaut, throwing mass continuously and violently. Every kilogram of exhaust thrown backward at 3,000 m/s buys the rocket 3,000 kg·m/s of forward momentum.'],
   'p = m·v · total momentum is conserved','Balloon on a string, skateboard jump, fire hose recoil — all the same law. The rocket just does it with fire, at 3 km/s.','newton3',
   'A 60 kg astronaut throws a 3 kg tool at 4 m/s. Her recoil speed?',['0.2 m/s','1.2 m/s','4 m/s'],0,'Momentum thrown: 3×4=12. Recoil: 12/60 = 0.2 m/s.'),
  L('Thrust = flow × exhaust speed',11,['Thrust F = ṁ·vₑ: mass flow rate (kg/s) times exhaust velocity (m/s). Two ways to get more thrust: throw more mass per second, or throw it faster. Big first-stage engines do the first; efficient upper stages chase the second.','Merlin 1D burns ≈ 270 kg/s of propellant and exhausts at ≈ 3,050 m/s in vacuum: F ≈ 270 × 3,050 ≈ 824 kN — close to its rated ≈ 845 kN vacuum thrust. You just derived a real engine\'s thrust.'],
   'F = ṁ · vₑ  (ṁ = kg of propellant per second)','Saturn V F-1: ṁ ≈ 2,580 kg/s, vₑ ≈ 2,580 m/s → ≈ 6.7 MN per engine. Five of them lifted Apollo.',null,
   'An engine burns 100 kg/s at vₑ = 3,500 m/s. Thrust?',['35 kN','350 kN','3,500 kN'],1,'100 × 3,500 = 350,000 N = 350 kN.'),
  L('Thrust-to-weight: can it even lift?',9,['TWR = thrust ÷ weight. Below 1.0 the rocket sits on the pad burning money. Crewed rockets lift at TWR ≈ 1.2–1.5: gentle enough for humans and structure, fast enough to not waste fuel fighting gravity.','As propellant burns, mass falls and TWR climbs — which is why rockets throttle down or shut engines off late in a stage to limit acceleration (g-force) on the payload.'],
   'TWR = F / (m·g) · liftoff needs TWR > 1','Falcon 9: thrust ≈ 7,600 kN, weight ≈ 549,000 × 9.8 ≈ 5,380 kN → TWR ≈ 1.41. Electron: ≈ 190 kN vs 127 kN → ≈ 1.5.',null,
   'Thrust 15,000 N, weight 10,000 N. TWR?',['0.67','1.5','5,000'],1,'15,000/10,000 = 1.5 — it lifts, briskly.')],
 lab:{t:'Balloon-rocket thrust bench',brief:'Tune flow rate and exhaust speed against a rocket mass. Find the settings where TWR crosses 1.0 — liftoff.'},
 project:{t:'Balloon rocket',brief:'Tape a straw to a balloon, thread it on a string across the room, release. Time it over a measured distance. Then add a small payload (coins) and repeat. Explain the change with momentum.',steps:['Build the string-and-balloon rocket','Time 3 runs, measure distance','Add payload, repeat, explain with p = m·v']},
 quiz:[Q('A rocket pushes against…',['The air','The launch pad','Its own exhaust'],2,'Newton\'s third law — exhaust pushes back.'),
  Q('Thrust doubles if you double…',['Only ṁ','Only vₑ','Either ṁ or vₑ'],2,'F = ṁ·vₑ is linear in both.'),
  Q('TWR of 0.9 means…',['Slow liftoff','It never leaves the pad','Very fast liftoff'],1,'Thrust < weight.'),
  Q('Rockets in vacuum produce…',['Less thrust','No thrust','Slightly more thrust'],2,'No air pressure resisting the exhaust plume.')],
 exam:[E('Engine: ṁ = 10 kg/s, vₑ = 3,000 m/s. Thrust?','N',30000,300,'F = ṁ·vₑ = 10 × 3,000 = 30,000 N.'),
  E('Momentum of a 2 kg wrench thrown at 5 m/s?','kg·m/s',10,0.2,'p = m·v = 2 × 5 = 10 kg·m/s.'),
  E('Thrust 15,000 N, weight 10,000 N. TWR?','',1.5,0.03,'TWR = 15,000/10,000 = 1.5.')],
 cards:[['Thrust formula?','F = ṁ·vₑ — mass flow (kg/s) × exhaust velocity (m/s).'],['What is TWR and liftoff rule?','Thrust ÷ weight. Must exceed 1.0; typical liftoff 1.2–1.5.'],['Why do rockets work in vacuum?','They push on their own exhaust, not on air. Vacuum even helps slightly.']]},

{n:'03',t:'The Rocket Equation',s:'Tsiolkovsky\'s equation: the one formula that decides what is possible, and why staging exists.',goal:'You can compute any rocket\'s Δv and design backwards from a mission budget.',
 lessons:[
  L('Δv: the real currency',11,['Delta-v (Δv) is how much a spacecraft can change its velocity. Missions are priced in Δv, not distance: low Earth orbit costs ≈ 9.4 km/s of Δv from the pad, the Moon\'s surface ≈ 15+ km/s round trip. Your rocket is a wallet; Δv is the money.','Why 9.4 when orbital speed is 7.8? Gravity and air steal ≈ 1.6 km/s during ascent. Engineers call these gravity loss and drag loss, and budget for them like taxes.'],
   'Δv budget to LEO ≈ 7.8 (orbit) + 1.3 (gravity) + 0.3 (drag) ≈ 9.4 km/s','In DOME Space Company, every contract is secretly a Δv price tag. CubeSat to LEO ≈ 9.4 km/s; GTO ≈ 11.9 km/s from the pad; trans-lunar injection adds ≈ 3.15 km/s beyond LEO.',null,
   'A mission needs 9.4 km/s and your rocket has 8.9 km/s. Result?',['Arrives slowly','Falls short — no orbit','Arrives early'],1,'Δv is a hard budget. 0.5 km/s short means re-entry, not delay.'),
  L('Tsiolkovsky\'s equation',14,['In 1903 Konstantin Tsiolkovsky derived: Δv = vₑ · ln(m₀/mf), where m₀ is full mass and mf is empty mass (structure + payload). Only two levers exist: faster exhaust (vₑ) or a bigger mass ratio. There is no third lever. That is the tyranny.','Worked example: vₑ = 3,000 m/s, m₀ = 100 t, mf = 10 t. Ratio = 10, ln(10) = 2.30, Δv = 3,000 × 2.30 = 6,900 m/s. To reach 9,400 m/s with this engine you would need ln(ratio) = 3.13, ratio ≈ 23 — meaning 96% of the rocket is propellant. Structures cannot be that light. Enter staging.'],
   'Δv = vₑ · ln(m₀ / mf)','Falcon 9 first stage: ≈ 433 t full, ≈ 25 t dry + ≈ 116 t upper stage & payload above it. Its Δv contribution ≈ 3.5–4 km/s before separation — the second stage does the rest.','rocketEq',
   'vₑ = 3,000 m/s, mass ratio = e² ≈ 7.39. Δv?',['3,000 m/s','6,000 m/s','22,170 m/s'],1,'ln(e²)=2, so Δv = 3,000 × 2 = 6,000 m/s.'),
  L('Staging: drop the dead weight',12,['A stage is a rocket that carries a smaller rocket. When its tanks empty, you drop the tanks and engines — dead mass your remaining fuel no longer has to accelerate. Each stage gets its own mass ratio, and Δv simply adds.','Two stages each with ratio 4 (ln 4 = 1.39) at vₑ = 3,200 m/s give 2 × 3,200 × 1.39 ≈ 8,900 m/s. One stage would need ratio 16 — 94% propellant including engines and tanks. Staging turns impossible into routine.'],
   'Δv total = Δv₁ + Δv₂ + … (each stage: vₑ·ln(m₀/mf))','Saturn V used three stages: S-IC (kerosene) → S-II (hydrogen) → S-IVB (hydrogen). Each drop reset the mass ratio. Every orbital rocket ever flown is staged.',null,
   'Why does dropping an empty stage help?',['Less drag only','Remaining fuel accelerates less dead mass','It looks dramatic'],1,'Mass ratio of the next stage improves instantly.')],
 lab:{t:'Rocket equation calculator',brief:'Set Isp, full mass and empty mass. Try to reach 9,400 m/s in one stage — feel the tyranny, then see what mass ratio it demands.'},
 project:{t:'Paper rocket design',brief:'Design on paper a two-stage rocket for 500 kg to LEO (Δv 9.4 km/s). Choose vₑ per stage (3,000 and 3,400 m/s are realistic), split the Δv, and compute each stage\'s mass ratio with ratio = e^(Δv/vₑ).',steps:['Split 9.4 km/s between two stages','Compute each mass ratio e^(Δv/vₑ)','Work backwards from 500 kg payload to liftoff mass']},
 quiz:[Q('Δv depends on…',['Thrust and time only','Exhaust velocity and mass ratio','Rocket colour'],1,'Tsiolkovsky: vₑ and ln(m₀/mf).'),
  Q('Doubling propellant (same dry mass)…',['Doubles Δv','Adds a fixed Δv increment','Halves Δv'],1,'Logarithm: equal ratio steps add equal Δv.'),
  Q('Mass ratio 10 means propellant fraction…',['10%','90%','50%'],1,'(10−1)/10 = 90%.'),
  Q('Gravity loss happens because…',['Fuel is heavy','Engine thrust fights gravity during ascent','Air is thick'],1,'≈1.3 km/s of the LEO budget.')],
 exam:[E('Isp = 300 s (vₑ = 300 × 9.81 = 2,943 m/s), m₀ = 100 t, mf = 10 t. Δv? (ln 10 ≈ 2.303)','m/s',6778,80,'Δv = 2,943 × ln(10) = 2,943 × 2.303 ≈ 6,778 m/s.'),
  E('What mass ratio gives Δv exactly equal to vₑ?','',2.718,0.03,'Need ln(ratio)=1, so ratio = e ≈ 2.718.'),
  E('m₀ = 100 t, mf = 8 t. Propellant fraction in %?','%',92,0.5,'(100−8)/100 = 92%.')],
 cards:[['Rocket equation?','Δv = vₑ·ln(m₀/mf). Only exhaust speed and mass ratio matter.'],['Δv budget to LEO?','≈9.4 km/s: 7.8 orbit + ~1.3 gravity loss + ~0.3 drag.'],['Why staging?','Dropping empty tanks resets mass ratio; Δv of stages adds.']]},

{n:'04',t:'Propellants & Engines',s:'RP-1, methane, hydrogen, solids — Isp, density, turbopumps, nozzles, and how engines survive their own fire.',goal:'You can choose a propellant for a mission and defend the choice with numbers.',
 lessons:[
  L('Specific impulse: engine efficiency',12,['Specific impulse Isp (seconds) is exhaust velocity in disguise: vₑ = Isp × 9.81. An Isp of 300 s means vₑ ≈ 2,943 m/s. Higher Isp = more Δv per kilogram of propellant. It is the single most quoted engine number.','Typical vacuum Isp: solid ≈ 270–290 s, RP-1/LOX ≈ 311–340 s, methane/LOX ≈ 350–380 s, hydrogen/LOX ≈ 450–465 s, hypergolics ≈ 320 s. Hydrogen wins efficiency; the next lesson shows why it does not always win the rocket.'],
   'vₑ = Isp × g₀ (g₀ = 9.81 m/s²)','RL10 (hydrogen upper stage): Isp ≈ 465 s, vₑ ≈ 4,560 m/s. Merlin Vacuum: 311 s. Same Δv needs far less hydrogen mass — but wait for density.','raptor',
   'Isp = 350 s means vₑ ≈ …',['350 m/s','3,434 m/s','35,000 m/s'],1,'350 × 9.81 ≈ 3,434 m/s.'),
  L('The propellant trade: density vs efficiency',13,['A rocket carries two liquids: fuel + oxidizer (usually liquid oxygen, LOX, −183 °C). RP-1 (refined kerosene, 810 kg/m³) is dense and room-temperature: small tanks, huge thrust — perfect first stage, but sooty. Methane (422 kg/m³, −162 °C) burns clean for reuse and can be made on Mars from CO₂ + water. Hydrogen (71 kg/m³, −253 °C) is 11× less dense than RP-1: enormous insulated tanks, but the best Isp — perfect upper stage.','Solids (aluminium + ammonium perchlorate) are simple and high-thrust but cannot throttle or stop. Hypergolics ignite on contact and store for years — ideal for spacecraft thrusters, but toxic. Every DOME design decision is this trade.'],
   'Density: LH2 71 · LCH4 422 · RP-1 810 · LOX 1,141 kg/m³','Saturn V: kerosene first stage (dense, mighty), hydrogen upper stages (efficient). Starship: methane everywhere (reuse + Mars). Electron: RP-1/LOX. Ariane 6: hydrogen core + solid boosters.',null,
   'Best first-stage propellant for compact high thrust?',['Hydrogen','RP-1/LOX','Hypergolics'],1,'Dense, storable, high thrust. Hydrogen\'s tanks would be huge.'),
  L('Inside the engine: pumps, chamber, nozzle',14,['Tanks sit at low pressure; the combustion chamber needs 100–350 bar. Turbopumps — spinning at 30,000+ rpm, driven by burning a little propellant — force tonnes per second uphill into that pressure. The F-1\'s turbopump alone produced ≈ 41 MW (55,000 hp).','Chamber gas reaches ≈ 3,300 °C, above steel\'s melting point. Solution: regenerative cooling — cold fuel flows through channels in the chamber and nozzle walls before burning, carrying heat away. The bell nozzle then expands gas from Mach 1 at the throat to Mach 3–5, turning heat into exhaust speed. Bigger bell = better vacuum Isp, but it over-expands and can tear itself apart at sea level.'],
   'Chamber ≈ 100–350 bar · gas ≈ 3,300 °C · throat Mach 1 → exit Mach 3–5','RS-25: Isp 452 s vacuum, chamber 207 bar, reusable. Raptor: full-flow staged combustion, ≈ 300+ bar. Merlin: simpler gas-generator cycle, 97 bar, cheap and reliable. Cycle choice = cost vs performance.','printed',
   'Regenerative cooling means…',['Cooling with ice','Fuel cools the walls before burning','Engine rests between firings'],1,'Cryogenic fuel absorbs wall heat en route to the chamber.')],
 lab:{t:'Propellant comparison bench',brief:'Pick a propellant and tank volume. Compare propellant mass, Isp and the Δv it could give a fixed dry mass — density vs efficiency, in numbers.'},
 project:{t:'Propellant pitch',brief:'You are DOME\'s chief engineer. Pitch a propellant combo for (a) a reusable first stage and (b) a deep-space upper stage. Defend each with Isp, density, storage temperature and one operational fact.',steps:['Choose for reusable booster + justify','Choose for upper stage + justify','Name one risk of each choice']},
 quiz:[Q('Highest Isp chemical propellant?',['RP-1/LOX','Methane/LOX','Hydrogen/LOX'],2,'≈450–465 s vacuum.'),
  Q('Hydrogen\'s main penalty is…',['Low Isp','Very low density → huge tanks','It is toxic'],1,'71 kg/m³, −253 °C.'),
  Q('Turbopumps exist to…',['Cool the rocket','Raise propellant to chamber pressure','Steer the rocket'],1,'Tanks are low-pressure; chambers are 100–350 bar.'),
  Q('Solids cannot…',['Produce thrust','Throttle or shut down','Be stored'],1,'Once lit, they burn to completion.')],
 exam:[E('Isp = 450 s. Exhaust velocity vₑ = Isp × 9.81?','m/s',4415,45,'450 × 9.81 = 4,415 m/s.'),
  E('A 10 m³ tank of liquid hydrogen (71 kg/m³) holds how many kg?','kg',710,8,'10 × 71 = 710 kg. (Same tank of RP-1: 8,100 kg.)'),
  E('Hydrogen engine mixture ratio 6:1 (oxidizer:fuel). For 100 kg fuel, total propellant?','kg',700,8,'Oxidizer = 600 kg; total = 700 kg.')],
 cards:[['Isp to exhaust velocity?','vₑ = Isp × 9.81. 300 s → 2,943 m/s; 450 s → 4,415 m/s.'],['Propellant densities?','LH2 71, LCH4 422, RP-1 810, LOX 1,141 kg/m³.'],['Why methane for Starship?','Clean burn for reuse, decent density/Isp, makeable on Mars.']]},

{n:'05',t:'Rocket Structure',s:'Tanks, fairings, avionics, drag and Max-Q — the body that must survive its own launch.',goal:'You can read a rocket like an engineer: every part, its job, its mass cost.',
 lessons:[
  L('Anatomy of a launch vehicle',11,['From top: payload inside a fairing (a protective shell dropped once air is thin, ~3 min in), upper stage, interstage, first stage with its tanks and engines, thrust structure spreading engine force into the body, and avionics — flight computer, sensors, batteries — the brain.','Tanks are most of the structure. Modern tanks are aluminium-lithium or carbon composite, or stainless steel on Starship. Falcon 9\'s first stage dry mass is only ≈ 25 t against ≈ 400 t of propellant: the structure fraction is what the rocket equation punishes.'],
   'Structure fraction = dry mass / full mass (lower = better)','Electron is carbon-composite, 13 t liftoff, 300 kg to LEO. Falcon 9: 549 t, up to 22.8 t expendable. Payload fraction to LEO is typically just 2–4% of liftoff mass — the rest is propellant and structure.',null,
   'The fairing is dropped when…',['At liftoff','Air is thin enough (~100 km region)','In orbit'],1,'Its job ends once aerodynamic heating/pressure fade, typically ~3 min.'),
  L('Drag and Max-Q',12,['Aerodynamic pressure q = ½·ρ·v². Early on, speed rises faster than air thins, so q climbs to a peak — Max-Q, around 11–14 km at Mach 1–2 — then falls as air vanishes. Max-Q is the hardest structural moment of ascent; rockets often throttle down ("throttle bucket") to soften it.','Drag loss totals only ≈ 0.1–0.3 km/s of Δv, small next to gravity loss — but the forces can crush a badly designed rocket. Shape matters: a blunt fairing on a thin rocket raises bending loads at Max-Q.'],
   'q = ½ · ρ · v²  (ρ = air density, v = speed)','Falcon 9 Max-Q ≈ 35 kPa at ~12 km, about T+70 s. Saturn V, unable to throttle its F-1s much, was simply built stronger — mass it carried all the way.','sideways',
   'Max-Q happens when…',['Speed is highest','½ρv² peaks as air thins but speed grows','Engines stop'],1,'The product peaks mid-ascent, not at top speed.'),
  L('Guidance, thrust vectoring, stability',11,['Rockets steer by gimbaling engines — swivelling the thrust a few degrees so the force line misses the centre of mass and torques the rocket. Fins help in air; in vacuum only thrust vectoring and small thrusters work.','The flight computer runs the gravity turn (Module 6), watches acceleration limits, and can trigger flight termination if the rocket veers toward danger. Avionics mass is small; avionics failure is total. Redundancy — triple computers voting — is standard on crewed vehicles.'],
   'Steering torque = thrust × gimbal angle × lever arm','Falcon 9 Merlins gimbal ±5°. Saturn V\'s outer F-1s gimballed; the centre engine was fixed. Electron\'s Rutherfords gimbal with electric pumps — no turbopump exhaust at all.',null,
   'In vacuum, a rocket steers mainly by…',['Fins','Gimbaling its engines','Wings'],1,'No air for fins; thrust direction is the control.')],
 lab:{t:'Max-Q simulator',brief:'Slide altitude and velocity through a typical ascent. Find where dynamic pressure peaks and why throttling there saves structure.'},
 project:{t:'Label the rocket',brief:'Sketch any orbital rocket and label: fairing, payload, upper stage, interstage, tanks, engines, avionics. Beside each, write its job in five words or fewer and estimate its share of liftoff mass.',steps:['Draw and label 7 parts','One-line job for each','Estimate mass share; check payload is 2–4%']},
 quiz:[Q('Payload fraction to LEO is typically…',['30–40%','2–4%','15%'],1,'Mostly propellant, then structure.'),
  Q('q in Max-Q means…',['Heat','Dynamic pressure ½ρv²','Fuel flow'],1,'Peak aerodynamic pressure.'),
  Q('Throttle bucket at Max-Q…',['Saves fuel','Reduces structural load','Cools engines'],1,'Trades a little Δv for survival.'),
  Q('Gimbaling means…',['Spinning the rocket','Swivelling engines to steer','Dropping stages'],1,'Thrust vector control.')],
 exam:[E('Falcon 9: thrust 7,600 kN, weight 5,380 kN. Liftoff TWR?','',1.41,0.03,'7,600/5,380 ≈ 1.41.'),
  E('Dynamic pressure: ρ = 0.4 kg/m³, v = 400 m/s. q = ½ρv² in kPa?','kPa',32,1,'½ × 0.4 × 160,000 = 32,000 Pa = 32 kPa.'),
  E('Payload 10 t, liftoff mass 500 t. Payload fraction in %?','%',2,0.1,'10/500 = 2%.')],
 cards:[['Max-Q?','Peak dynamic pressure q=½ρv², ~11–14 km up; rockets throttle down through it.'],['Typical payload fraction to LEO?','2–4% of liftoff mass.'],['How do rockets steer in vacuum?','Gimballed engines (thrust vector control) + small thrusters.']]},

{n:'06',t:'Orbits',s:'Why orbit is falling sideways at 7.8 km/s, the gravity turn, circularisation and Hohmann transfers.',goal:'You can compute orbital speed, period and transfer Δv for real missions.',
 lessons:[
  L('Orbit = falling and missing',12,['Newton\'s cannonball: fire horizontally faster and faster from a mountain; eventually the ground curves away as fast as the ball falls. That is orbit. At 400 km the required sideways speed is ≈ 7.67 km/s, one lap every ≈ 92.6 minutes.','Circular orbit speed v = √(μ/r), μ = 398,600 km³/s² for Earth, r = distance from Earth\'s centre (6,371 km + altitude). Higher orbit = slower speed but longer lap: GEO at 35,786 km moves at 3.07 km/s, period 24 h — it hovers over one longitude.'],
   'v = √(μ/r) · μ⊕ = 398,600 km³/s² · r = 6,371 + altitude (km)','ISS: 400 km, 7.66 km/s, 92.9 min. GPS: 20,200 km, 3.87 km/s, ~12 h. GEO: 35,786 km, 3.07 km/s, 23 h 56 m. One formula, all of them.','orbit',
   'A higher circular orbit has…',['Faster speed','Slower speed, longer period','Same speed'],1,'v = √(μ/r): bigger r, smaller v.'),
  L('The gravity turn and circularisation',12,['Rockets launch vertically to clear the tower and thick air, then pitch over gradually, letting gravity bend the trajectory — the gravity turn. By stage separation the rocket is mostly horizontal; the upper stage\'s job is sideways speed, not height. Space is close (100 km); orbit is fast (7.8 km/s).','Typically the upper stage burns to an elliptical transfer orbit, coasts to apogee (highest point), then burns again to circularise — raising perigee so the orbit no longer dips into air. Two burns, one ellipse: this pattern runs all of spaceflight.'],
   'Ascent: vertical → pitch program → gravity turn → MECO → stage → circularise','Falcon 9: liftoff TWR 1.41, Max-Q ~T+70 s, MECO ~T+2:30 at ~2.3 km/s, SECO ~T+8:30 at ~7.8 km/s. Height at SECO is almost an afterthought; speed is the product.','sideways',
   'Most of a launch\'s Δv buys…',['Altitude','Sideways orbital speed','Escape from gravity'],1,'7.8 of 9.4 km/s is horizontal speed.'),
  L('Hohmann transfers and Δv maps',13,['To move between circular orbits: burn prograde to raise the far side of your ellipse to the target radius, coast half an ellipse, burn again to circularise. Walter Hohmann, 1925. LEO (400 km) to GEO costs ≈ 2.44 + 1.47 ≈ 3.9 km/s.','Δv maps price the solar system: LEO → trans-lunar ≈ 3.15 km/s, LEO → Mars transfer ≈ 3.6–4.3 km/s, LEO → escape 3.22 km/s. Notice: leaving Earth entirely costs less extra Δv than reaching GEO and stopping there. Stopping is expensive; flying by is cheap.'],
   'Hohmann: burn → coast half-ellipse → burn · LEO→GEO ≈ 3.9 km/s','Apollo: Saturn V\'s S-IVB burned ≈ 3.15 km/s for trans-lunar injection, then the spacecraft coasted 3 days. The burn took ~6 minutes. Patience is a propellant.',null,
   'LEO to GEO via Hohmann costs about…',['0.9 km/s','3.9 km/s','9.4 km/s'],1,'≈2.44 + 1.47 km/s in two burns.')],
 lab:{t:'Orbit calculator',brief:'Slide altitude from 300 km to GEO. Watch speed fall and period grow — then read the Hohmann price to GEO.'},
 project:{t:'Plan a transfer',brief:'Your satellite sits in a 400 km orbit and must reach GEO. Using the lab numbers, write the two burns, coast time (~5.3 h), and total Δv. Then check: if the satellite has 4.2 km/s of Δv, what margin remains?',steps:['Record burn 1, burn 2, total','State coast time and where each burn happens','Compute margin vs 4.2 km/s']},
 quiz:[Q('Orbital speed at 400 km ≈',['3.1 km/s','7.7 km/s','11.2 km/s'],1,'ISS territory. 11.2 is escape at surface.'),
  Q('GEO altitude is…',['2,000 km','20,200 km','35,786 km'],2,'Period matches Earth\'s rotation.'),
  Q('Circularisation burn happens at…',['Perigee','Apogee','Liftoff'],1,'Raise perigee at the top of the ellipse.'),
  Q('Escape from LEO costs extra ≈',['3.2 km/s','7.8 km/s','0.5 km/s'],0,'√2 × circular speed minus circular speed.')],
 exam:[E('Circular speed at r = 6,771 km (400 km alt): v = √(398,600/6,771). Answer km/s, 2 dp.','km/s',7.67,0.05,'398,600/6,771 ≈ 58.87; √58.87 ≈ 7.67 km/s.'),
  E('Δv budget: 7.8 orbit + 1.3 gravity + 0.3 drag = ?','km/s',9.4,0.05,'Sum the budget: 9.4 km/s.'),
  E('Hohmann LEO→GEO: burns 2.44 and 1.47 km/s. Total?','km/s',3.91,0.05,'2.44 + 1.47 = 3.91 km/s.')],
 cards:[['Circular orbit speed formula?','v = √(μ/r), μ⊕ = 398,600 km³/s², r from Earth\'s centre.'],['Key orbit numbers?','400 km: 7.67 km/s, ~93 min. GEO 35,786 km: 3.07 km/s, 24 h.'],['Hohmann transfer?','Burn prograde, coast half-ellipse, burn to circularise. LEO→GEO ≈3.9 km/s.']]},

{n:'07',t:'Satellites & Missions',s:'CubeSats to GEO comsats to Mars probes: payloads, power, comms, and what missions actually cost in Δv.',goal:'You can spec a satellite — mass, power, data, orbit — and price its launch.',
 lessons:[
  L('Anatomy of a satellite',11,['Every satellite = bus + payload. The bus keeps it alive: structure, power (solar arrays + batteries for eclipse), attitude control (reaction wheels, star trackers), propulsion, thermal control, computer, radio. The payload does the job: camera, transponder, telescope, experiment.','CubeSats standardised the small end: 1U = 10×10×10 cm, ≈ 1–2 kg. A 3U CubeSat (~4 kg) can image Earth; a GEO comsat is 3–6 tonnes with 15-year life; JWST is 6.5 t at Sun-Earth L2. Same bus ideas, wildly different budgets.'],
   'Satellite = bus (power, pointing, comms, propulsion) + payload','Starlink v2 Mini: ≈ 800 kg, huge solar wings, ion thrusters. GPS III: ≈ 4.3 t, atomic clocks accurate to nanoseconds. Planet\'s Doves: 3U CubeSats imaging Earth daily.','cubesat',
   'The "bus" of a satellite is…',['Its ride to orbit','The support systems: power, pointing, comms','Only the camera'],1,'Payload does the mission; bus keeps it alive and pointed.'),
  L('Power and data budgets',12,['Sunlight at Earth delivers 1,361 W/m². A 30%-efficient array of 2 m² makes ≈ 817 W in sun — then eclipse (~35 min per LEO orbit) runs on batteries. Power budgeting is survival: every subsystem draws watts, and the sum must close with margin.','Data is the second budget. A camera may generate gigabytes; a ground pass lasts ~10 minutes. Downlink rate × contact time = data home. Deep space is brutal: Voyager 1 transmits at ~160 bits/s from 15 billion km. Antenna size and distance rule everything (inverse-square law).'],
   'Power ≈ 1,361 W/m² × area × efficiency · data = rate × contact time','ISS arrays: ≈ 2,500 m², up to 120 kW. A 3U CubeSat lives on 5–20 W. Mars Reconnaissance Orbiter downlinks up to 6 Mbit/s — a firehose by deep-space standards.',null,
   'A 1 m², 30% efficient panel in full sun makes about…',['136 W','408 W','1,361 W'],1,'1,361 × 1 × 0.30 ≈ 408 W.'),
  L('Mission types and their Δv prices',12,['LEO (300–2,000 km): imaging, stations, Starlink — 9.4 km/s from pad. GTO/GEO: comsats and weather — ≈ 11.9 km/s to GTO, satellite circularises. Lunar: ≈ 12.6 km/s to trans-lunar, more to land. Mars: transfer burn 3.6–4.3 km/s from LEO, 6–9 month coast, entry-descent-landing is its own boss fight.','In DOME, contracts escalate exactly along this ladder. The academy rule: never accept a mission whose Δv price you have not computed. Margin is not waste; margin is how missions survive reality.'],
   'Pad Δv: LEO 9.4 · GTO ≈ 11.9 · TLI ≈ 12.6 km/s (approx, vehicle-dependent)','Falcon Heavy expendable throws ≈ 26.7 t to GTO, ≈ 16.8 t toward Mars. Electron: 300 kg to LEO. Vehicle choice is Δv × payload mass — nothing else matters first.',null,
   'From the pad, the cheapest destination is…',['GEO','LEO','Lunar surface'],1,'9.4 km/s vs ~11.9 GTO and far more to land on the Moon.')],
 lab:{t:'Satellite power & data budget',brief:'Size the solar array and downlink for a small satellite. Close both budgets: watts in eclipse, megabytes per day.'},
 project:{t:'Spec your satellite',brief:'Design a 3U CubeSat mission: choose orbit, payload, power draw, data per day. Show the power budget closes (array watts vs load + eclipse) and the data budget closes (rate × passes).',steps:['Mission + orbit + payload in one line','Power: array W vs load W, eclipse plan','Data: MB/day generated vs downlinked']},
 quiz:[Q('1U CubeSat size/mass ≈',['1 m, 100 kg','10 cm cube, 1–2 kg','1 cm, 10 g'],1,'The standard that democratised space.'),
  Q('Solar constant at Earth ≈',['136 W/m²','1,361 W/m²','13,610 W/m²'],1,'Before panel efficiency.'),
  Q('GEO comsats are heavy mainly because…',['Big cameras','15-year life: propellant, power, redundancy','Steel structure'],1,'Station-keeping + huge transponder power.'),
  Q('Voyager 1 downlink is ~160 bit/s because…',['Old radio only','Inverse-square: signal weakens with distance²','No antenna'],1,'15 billion km does that.')],
 exam:[E('Array 2 m², efficiency 30%, sunlight 1,361 W/m². Power in sun?','W',817,17,'1,361 × 2 × 0.30 ≈ 817 W.'),
  E('Downlink 10 Mbit/s for 600 s. Data in MB (8 bits = 1 byte)?','MB',750,15,'10 × 600 = 6,000 Mbit ÷ 8 = 750 MB.'),
  E('A 3U CubeSat volume in litres (1U = 1 litre)?','L',3,0.1,'3 × 10×10×10 cm = 3,000 cm³ = 3 L.')],
 cards:[['Bus vs payload?','Bus = power/pointing/comms/propulsion. Payload = the mission instrument.'],['Solar constant + typical efficiency?','1,361 W/m²; modern arrays ~30%.'],['Δv ladder from pad?','LEO 9.4 · GTO ~11.9 · trans-lunar ~12.6 km/s.']]},

{n:'08',t:'Mission Design — Graduation',s:'Everything at once: design a complete rocket for a real contract and defend it with physics. Pass this, and DOME Space Company is yours to run.',goal:'You can size a two-stage rocket from payload to liftoff mass and judge any design in the game.',
 lessons:[
  L('Designing backwards',13,['Professionals design from the payload backwards. Contract: 500 kg to 400 km LEO, Δv 9.4 km/s. Split Δv between stages (say 4.2 + 5.2), pick Isp per stage (RP-1 booster 300 s avg, methane upper 350 s), compute mass ratios: stage 2 ratio = e^(5,200/3,434) ≈ 4.55; stage 1 ratio = e^(4,200/2,943) ≈ 4.17.','Then masses: assume upper dry mass 8% of its full mass… iterate until numbers close. This loop — guess, compute, adjust — is real engineering. The graduation lab automates the arithmetic; your job is the judgement: margin, TWR, cost.'],
   'ratio = e^(Δv / vₑ) · design backwards from payload','Electron: 300 kg payload, 13 t liftoff (2.3%). Falcon 9: 22.8 t max, 549 t (4.2% expendable). Your design should land in this family — if it does not, find the error.',null,
   'Design starts from…',['The biggest engine','Payload and Δv budget, working backwards','Tank size'],1,'Payload + Δv price first; everything else follows.'),
  L('Margins, cost, and failure',12,['Real designs carry Δv margin (5–10%), structural margin, and propellant reserves for off-nominal days. Cost drivers: engines (complexity), structure (material + labour), operations. Reusability trades payload (≈ 30–40% on Falcon 9 booster recovery) for not building a new booster each flight.','Failure modes you must now recognise in DOME: TWR < 1 (pad sitter), Δv shortfall (ocean), Max-Q breakup (too fast, too low, too blunt), gravity loss blowout (TWR barely above 1, burning sideways budget going up), upper-stage Isp too low for GTO. Every crash in the game is one of these lessons wearing a costume.'],
   'Margin is not waste — it is how missions survive reality','Falcon 9 reusable LEO payload ≈ 17.5 t vs 22.8 t expendable: recovery costs ≈ 23% payload. SpaceX judged the trade worth it; the market agreed.','printed',
   'Booster recovery costs payload because…',['Heavier paint','Reserved propellant + landing hardware','Slower engines'],1,'Fuel kept for boostback/entry/landing burns is fuel not pushing payload.')],
 lab:{t:'Graduation design studio',brief:'Contract: 500 kg to 400 km LEO (Δv ≥ 9.4 km/s), liftoff TWR 1.2–1.6, budget $30M. Tune stages, propellants and thrust until the design closes with margin.'},
 project:{t:'Graduation defence',brief:'Write your design defence: stage Δv split, propellant choices with Isp/density reasons, liftoff mass, TWR, Δv margin, biggest risk and mitigation. Five short paragraphs — like a real design review.',steps:['Numbers: Δv split, ratios, masses, TWR, margin','Choices: propellants defended with data','Risk: top failure mode + mitigation']},
 quiz:[Q('First step in rocket design?',['Pick paint','Payload + Δv budget','Order engines'],1,'Design backwards.'),
  Q('Healthy Δv margin is about…',['0%','5–10%','50%'],1,'Enough for reality, not so much it bankrupts mass.'),
  Q('TWR 1.05 at liftoff mainly causes…',['Max-Q breakup','Huge gravity loss','Better efficiency'],1,'Slow climb = long gravity tax.'),
  Q('Upper stages favour hydrogen/methane because…',['Cheap','High Isp matters most once thrust needs drop','Dense'],1,'In vacuum, efficiency beats density.')],
 exam:[E('Stage Δv values 4.5 and 5.0 km/s. Total Δv?','km/s',9.5,0.05,'Stage Δv adds: 9.5 km/s.'),
  E('Design Δv 9.5 km/s vs required 9.4 km/s. Margin in m/s?','m/s',100,5,'0.1 km/s = 100 m/s margin.'),
  E('Payload 500 kg, liftoff mass 50,000 kg. Payload fraction in %?','%',1,0.05,'500/50,000 = 1%. Low — check your structure fractions.')],
 cards:[['Design backwards means?','Start at payload + Δv, compute stage ratios e^(Δv/vₑ), grow masses downward.'],['Five classic failure modes?','TWR<1, Δv shortfall, Max-Q breakup, gravity-loss blowout, wrong upper-stage Isp.'],['Reusability trade?','~25–40% payload penalty for recovered hardware; wins on cost per flight.']]}
];
/* ============ STATE ============ */
var S={xp:0,lessons:{},labs:{},projects:{},quizBest:{},examPass:{},cards:{},graduated:false};
try{var _saved=localStorage.getItem('dome-academy-save-v1');if(_saved){var _p=JSON.parse(_saved);if(typeof _p.xp==='number')S=_p}}catch(e){}
var ui={screen:'home',mod:0,tab:'lessons',lesson:null,part:0,quizAns:{},quizDone:null,examAns:{},examDone:null,checkAns:null,deck:null,cardIdx:0,flip:false,labVals:{},labTouched:{},resetArm:false};
var RANKS=[[0,'Cadet'],[300,'Trainee'],[700,'Technician'],[1200,'Flight Engineer'],[1800,'Propulsion Specialist'],[2500,'Mission Designer'],[3200,'Chief Engineer']];
function rank(){var r=RANKS[0][1];for(var i=0;i<RANKS.length;i++)if(S.xp>=RANKS[i][0])r=RANKS[i][1];return r}
function unlocked(i){return i===0||!!S.examPass[i-1]}
function modPct(i){var m=MODULES[i],done=0;m.lessons.forEach(function(_,j){if(S.lessons[i+'-'+j])done++});
 var p=done/m.lessons.length*50+(S.labs[i]?10:0)+(S.projects[i]?10:0)+((S.quizBest[i]||0)/m.quiz.length)*15+(S.examPass[i]?15:0);return Math.round(p)}
function overall(){var s=0;MODULES.forEach(function(_,i){s+=modPct(i)});return Math.round(s/MODULES.length)}
function lessonsDone(){return Object.keys(S.lessons).length}
function totalLessons(){var s=0;MODULES.forEach(function(m){s+=m.lessons.length});return s}
function examsPassed(){return Object.keys(S.examPass).length}
function addXP(n,msg){S.xp+=n;toast('+'+n+' XP — '+msg);syncChip()}
function toast(msg){var t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)}
function syncChip(){document.getElementById('xpChip').textContent=S.xp+' XP · '+rank()}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function bar(p,cls){return '<div class="bar '+(cls||'')+'"><i style="width:'+p+'%"></i></div>'}
function go(screen){ui.screen=screen;ui.lesson=null;
 ['Home','Review','Save'].forEach(function(n){document.getElementById('nav'+n).classList.toggle('on',screen===n.toLowerCase())});
 render();window.scrollTo(0,0)}
function openMod(i){if(!unlocked(i)){toast('Locked — pass the Module '+MODULES[i-1].n+' exam to unlock');return}
 ui.mod=i;ui.tab='lessons';ui.lesson=null;ui.screen='module';ui.quizDone=null;ui.examDone=null;render();window.scrollTo(0,0)}
function setTab(t){ui.tab=t;ui.lesson=null;render()}
function continueCourse(){for(var i=0;i<MODULES.length;i++){if(unlocked(i)&&modPct(i)<100){openMod(i);return}}openMod(MODULES.length-1)}

/* ============ ANATOMY MODEL ============ */
var PARTS=[['Payload fairing','Protects the satellite through air. Dropped at ~3 min when pressure fades. Carbon composite, about 1.9 tonnes on Falcon 9.'],
['Payload','The reason for everything: satellite, capsule, probe. Typically 2–4% of liftoff mass to LEO.'],
['Upper stage','Small, efficient engine (often hydrogen or methane, huge vacuum nozzle). Does most of the sideways speed and circularisation.'],
['Interstage + avionics','Connects stages; houses flight computers, sensors, batteries. The brain that flies the gravity turn.'],
['Propellant tanks','Most of the rocket by volume. Aluminium-lithium, carbon composite, or stainless steel. 90%+ of liftoff mass is propellant inside them.'],
['Engines + thrust structure','Turbopumps, chamber, gimballed nozzle. Thrust structure spreads engine force into the body. Steers by swivelling.']];
function anatomyHTML(){var p=PARTS[ui.part];
 var btns=PARTS.map(function(x,i){return '<button class="partbtn '+(i===ui.part?'on':'')+'" onclick="ui.part='+i+';render()">'+(i+1)+'. '+x[0]+'</button>'}).join('');
 return '<div class="card"><h3>Model: anatomy of a launch vehicle</h3><p class="mut small">Tap each part. This is the machine every module explains.</p><div class="anatomy">'
 +'<svg viewBox="0 0 160 380" role="img" aria-label="Rocket cutaway diagram" style="width:100%;max-width:200px;margin:auto">'
 +'<path d="M80 8 C104 44 112 74 112 104 L48 104 C48 74 56 44 80 8Z" fill="'+(ui.part===0?'#ffb03a':'#2a3c55')+'"/>'
 +'<rect x="66" y="52" width="28" height="34" rx="4" fill="'+(ui.part===1?'#4fd8e8':'#3d5a7a')+'"/>'
 +'<rect x="48" y="108" width="64" height="52" fill="'+(ui.part===2?'#ffb03a':'#22344d')+'"/>'
 +'<rect x="48" y="164" width="64" height="20" fill="'+(ui.part===3?'#4fd8e8':'#2a3c55')+'"/>'
 +'<rect x="48" y="188" width="64" height="128" fill="'+(ui.part===4?'#ffb03a':'#1b2a40')+'"/>'
 +'<line x1="48" y1="252" x2="112" y2="252" stroke="#0d131d" stroke-width="4"/>'
 +'<path d="M58 320 L102 320 L114 356 L46 356Z" fill="'+(ui.part===5?'#ff6b35':'#3d5a7a')+'"/>'
 +'<path d="M66 360 L94 360 L80 380Z" fill="#ffb03a" opacity=".85"/></svg>'
 +'<div>'+btns+'<div class="feedback hint" style="margin-top:12px"><b>'+p[0]+'.</b> '+p[1]+'</div></div></div></div>'}

/* ============ HOME ============ */
function homeHTML(){var ov=overall();
 var mods=MODULES.map(function(m,i){var lk=!unlocked(i),pc=modPct(i);
  return '<button class="mod '+(lk?'locked':'')+'" onclick="openMod('+i+')">'
  +'<span class="no">MODULE '+m.n+'</span><span class="t">'+m.t+'</span><span class="s">'+m.s+'</span>'
  +bar(pc)+'<span class="row" style="justify-content:space-between"><span class="pill '+(pc===100?'done':lk?'lock':'')+'">'+(pc===100?'COMPLETE':lk?'LOCKED — pass previous exam':pc+'%')+'</span>'
  +'<span class="pill">'+m.lessons.length+' lessons · lab · project · exam</span></span></button>'}).join('');
 return '<section class="hero"><div><div class="kicker">DOME Academy · Education first</div>'
 +'<h1>Rocket science,<br>from <span class="hl">zero</span> to orbit.</h1>'
 +'<p class="lede">Nine modules. Real formulas, real rockets, hands-on experiments, projects, quizzes and calculation exams. Graduate here, then run <b>DOME Space Company</b> like you mean it.</p>'
 +'<div class="row"><button class="btn primary" onclick="continueCourse()">'+(ov===0?'Start Module 00':'Continue course')+' →</button>'
 +'<button class="btn" onclick="go(\'review\')">Flashcard review</button></div>'
 +'<div style="margin-top:24px"><div class="row" style="justify-content:space-between"><b>Overall progress</b><span class="mono" style="color:var(--acc)">'+ov+'% · '+rank()+'</span></div>'+bar(ov)+'</div></div>'
 +anatomyHTML()+'</section>'
 +'<div class="stats"><div class="stat"><div class="n">'+S.xp+'</div><div class="l">XP earned</div></div>'
 +'<div class="stat"><div class="n">'+lessonsDone()+'/'+totalLessons()+'</div><div class="l">Lessons done</div></div>'
 +'<div class="stat"><div class="n">'+examsPassed()+'/9</div><div class="l">Exams passed</div></div>'
 +'<div class="stat"><div class="n">'+Object.keys(S.cards).length+'</div><div class="l">Flashcards known</div></div></div>'
 +'<section class="sec"><h2>The curriculum</h2><p class="sub">Each module: lessons with worked examples and a video, an interactive experiment, a project, a quiz, and an exam you must calculate your way through. Passing an exam unlocks the next module.</p>'
 +'<div class="grid mods">'+mods+'</div></section>'
 +'<section class="sec card"><h2>Graduation</h2><p class="mut">Pass all nine exams and close the Module 08 design contract — 500 kg to LEO inside Δv, TWR and budget — and you graduate to chief engineer of your own company.</p>'
 +(S.graduated?'<p class="feedback ok"><b>Graduated.</b> The pad is yours, CEO.</p>':'')
 +'<a class="btn primary" style="display:inline-block;text-decoration:none" href="https://vfa01-wi260041-hue.github.io/ai-projects/dome-space-company/" target="_blank" rel="noopener">Play DOME Space Company →</a></section>'}

/* ============ MODULE ============ */
function sideHTML(){return '<aside class="side">'+MODULES.map(function(m,i){
 return '<button class="'+(i===ui.mod?'on':'')+'" onclick="openMod('+i+')">'+m.n+' · '+m.t+'<span class="pc">'+(unlocked(i)?modPct(i)+'%':'🔒')+'</span></button>'}).join('')+'</aside>'}
function moduleHTML(){var m=MODULES[ui.mod],pc=modPct(ui.mod);
 var tabs=[['lessons','Lessons'],['lab','Experiment'],['project','Project'],['quiz','Quiz'],['exam','Exam']].map(function(t){
  return '<button class="'+(ui.tab===t[0]?'on':'')+'" onclick="setTab(\''+t[0]+'\')">'+t[1]+'</button>'}).join('');
 var body=ui.lesson!==null?lessonHTML():ui.tab==='lessons'?lessonsHTML():ui.tab==='lab'?labHTML():ui.tab==='project'?projectHTML():ui.tab==='quiz'?quizHTML():examHTML();
 return '<div class="layout">'+sideHTML()+'<div><div class="kicker">Module '+m.n+'</div><h2 style="font-size:34px">'+m.t+'</h2>'
 +'<p class="sub">'+m.s+'</p><div class="feedback hint"><b>Goal:</b> '+m.goal+'</div>'
 +'<div class="row" style="justify-content:space-between"><b>Module progress</b><span class="mono" style="color:var(--acc)">'+pc+'%</span></div>'+bar(pc)
 +'<div class="tabs">'+tabs+'</div>'+body+'</div></div>'}
function lessonsHTML(){var m=MODULES[ui.mod];
 return '<div class="grid">'+m.lessons.map(function(l,j){var done=S.lessons[ui.mod+'-'+j];
  return '<button class="lessonrow" onclick="ui.lesson='+j+';ui.checkAns=null;render();window.scrollTo(0,0)">'
  +'<span class="tick '+(done?'done':'')+'">'+(done?'✓':(j+1))+'</span><span style="flex:1"><b>'+l.t+'</b><br><span class="mut small">'+l.min+' min · concept → real example → check question</span></span><span class="pill">'+(done?'DONE':'OPEN')+'</span></button>'}).join('')+'</div>'}
function lessonHTML(){var m=MODULES[ui.mod],l=m.lessons[ui.lesson],done=S.lessons[ui.mod+'-'+ui.lesson];
 var watch=l.watch?'<a class="watch" href="'+V[l.watch].u+'" target="_blank" rel="noopener"><span class="play">▶</span><span><span class="wt">Watch: '+V[l.watch].t+'</span><br><span class="wc">'+V[l.watch].c+' · opens YouTube</span></span></a>':'';
 var opts=l.check.opts.map(function(o,k){var cls='opt';
  if(ui.checkAns!==null){if(k===l.check.a)cls+=' right';else if(k===ui.checkAns)cls+=' wrong'}
  return '<button class="'+cls+'" onclick="answerCheck('+k+')">'+o+'</button>'}).join('');
 var fb=ui.checkAns===null?'':ui.checkAns===l.check.a
  ?'<div class="feedback ok"><b>Correct.</b> '+l.check.why+(done?'':' Lesson complete.')+'</div>'
  :'<div class="feedback no"><b>Not yet.</b> Think again — hint: re-read the worked example above, then retry. No penalty.</div>';
 var next=ui.lesson<m.lessons.length-1
  ?'<button class="btn primary" onclick="ui.lesson++;ui.checkAns=null;render();window.scrollTo(0,0)">Next lesson →</button>'
  :'<button class="btn primary" onclick="setTab(\'lab\')">Go to the experiment →</button>';
 return '<article class="card prose"><div class="kicker">Lesson '+(ui.lesson+1)+' of '+m.lessons.length+' · '+l.min+' min</div>'
 +'<h2 style="font-size:30px;margin:8px 0 16px">'+l.t+'</h2>'
 +l.body.map(function(p){return '<p>'+p+'</p>'}).join('')
 +'<div class="formula">'+l.formula+'</div>'
 +'<div class="example"><b>Real rocket:</b> '+l.example+'</div>'+watch
 +'<h3 style="margin-top:24px">Check yourself</h3><p>'+l.check.q+'</p>'+opts+fb
 +'<div class="row" style="margin-top:18px"><button class="btn ghost" onclick="ui.lesson=null;render()">← All lessons</button>'+next+'</div></article>'}
function answerCheck(k){var l=MODULES[ui.mod].lessons[ui.lesson];ui.checkAns=k;
 if(k===l.check.a&&!S.lessons[ui.mod+'-'+ui.lesson]){S.lessons[ui.mod+'-'+ui.lesson]=true;addXP(20,'lesson complete')}
 render()}
function projectHTML(){var m=MODULES[ui.mod],done=S.projects[ui.mod];
 return '<div class="card"><div class="kicker">Module project · +50 XP</div><h2>'+m.project.t+'</h2><p class="mut">'+m.project.brief+'</p>'
 +'<ol>'+m.project.steps.map(function(s){return '<li style="margin:8px 0">'+s+'</li>'}).join('')+'</ol>'
 +(done?'<div class="feedback ok"><b>Project complete.</b> Keep your notes — later modules build on them.</div>'
  :'<button class="btn primary" onclick="completeProject()">I did the work — mark complete</button>')+'</div>'}
function completeProject(){if(!S.projects[ui.mod]){S.projects[ui.mod]=true;addXP(50,'project complete')}render()}
function quizHTML(){var m=MODULES[ui.mod];
 var qs=m.quiz.map(function(q,qi){var opts=q.opts.map(function(o,k){var cls='opt';
   if(ui.quizDone){if(k===q.a)cls+=' right';else if(ui.quizAns[qi]===k)cls+=' wrong'}
   else if(ui.quizAns[qi]===k)cls+=' sel';
   return '<button class="'+cls+'" onclick="ui.quizAns['+qi+']='+k+';render()">'+o+'</button>'}).join('');
  var fb=ui.quizDone?'<div class="feedback '+(ui.quizAns[qi]===q.a?'ok':'no')+'">'+(ui.quizAns[qi]===q.a?'<b>Correct.</b> ':'<b>Review:</b> ')+q.why+'</div>':'';
  return '<div style="margin-bottom:22px"><h3>'+(qi+1)+'. '+q.q+'</h3>'+opts+fb+'</div>'}).join('');
 var foot=ui.quizDone?'<div class="feedback '+(ui.quizDone>=3?'ok':'hint')+'"><b>Score '+ui.quizDone+'/'+m.quiz.length+'.</b> '+(ui.quizDone>=3?'Quiz passed. The exam is next — bring a calculator.':'Re-read the explanations above and retry. That loop is the learning.')+'</div><button class="btn" onclick="ui.quizDone=null;ui.quizAns={};render()">Retry quiz</button>'
  :'<button class="btn primary" onclick="submitQuiz()">Submit quiz</button>';
 return '<div class="card"><div class="kicker">Module quiz · best score counts</div><h2>Quick check</h2><p class="mut">Best so far: '+(S.quizBest[ui.mod]||0)+'/'+m.quiz.length+'</p>'+qs+foot+'</div>'}
function submitQuiz(){var m=MODULES[ui.mod],score=0;
 m.quiz.forEach(function(q,qi){if(ui.quizAns[qi]===q.a)score++});ui.quizDone=score;
 var prev=S.quizBest[ui.mod]||0;if(score>prev){S.quizBest[ui.mod]=score;addXP((score-prev)*15,'quiz improvement')}render()}
function examHTML(){var m=MODULES[ui.mod];
 var qs=m.exam.map(function(q,qi){var fb='';
  if(ui.examDone){var ok=ui.examDone[qi];
   fb='<div class="feedback '+(ok?'ok':'no')+'">'+(ok?'<b>Correct.</b> ':'<b>Where it broke — work it step by step:</b> ')+q.steps+'</div>'}
  return '<div style="margin-bottom:22px"><h3>Q'+(qi+1)+'. '+q.q+'</h3>'
  +'<div class="row"><input type="number" step="any" id="exam'+qi+'" value="'+(ui.examAns[qi]!==undefined?ui.examAns[qi]:'')+'" placeholder="Your answer" style="width:200px"><span class="mut">'+q.unit+'</span></div>'+fb+'</div>'}).join('');
 var passed=S.examPass[ui.mod];
 var foot=ui.examDone?'<div class="feedback '+(passed?'ok':'hint')+'"><b>'+(passed?'Exam passed — next module unlocked.':'Not passed yet (need 2 of 3). Study the step-by-step feedback, redo the lab numbers, retake.')+'</b></div><button class="btn" onclick="ui.examDone=null;render()">Retake exam</button>'
  :'<button class="btn primary" onclick="submitExam()">Submit exam</button>';
 return '<div class="card"><div class="kicker">Module exam · calculation required · pass 2 of 3</div><h2>'+m.t+' exam</h2>'
 +'<p class="mut">Use a calculator. Show yourself the steps before typing — the feedback will show exactly where reasoning broke.</p>'+qs+foot+'</div>'}
function submitExam(){var m=MODULES[ui.mod],res=[],score=0;
 m.exam.forEach(function(q,qi){var v=parseFloat(document.getElementById('exam'+qi).value);ui.examAns[qi]=isNaN(v)?'':v;
  var ok=!isNaN(v)&&Math.abs(v-q.ans)<=q.tol;res.push(ok);if(ok)score++});
 ui.examDone=res;
 if(score>=2&&!S.examPass[ui.mod]){S.examPass[ui.mod]=true;addXP(100,'exam passed — Module '+(ui.mod<8?MODULES[ui.mod+1].n+' unlocked':'complete'));
  if(ui.mod===8&&S.labs[8])graduate()}
 render()}
function graduate(){if(!S.graduated){S.graduated=true;addXP(200,'GRADUATION — Chief Engineer')}}
/* ============ LABS ============ */
var PROPS=[{name:'RP-1 / LOX',isp:311,dens:810,mix:2.7,temp:'fuel ambient, LOX −183 °C'},
 {name:'Methane / LOX',isp:350,dens:422,mix:3.6,temp:'−162 °C / −183 °C'},
 {name:'Hydrogen / LOX',isp:450,dens:71,mix:6.0,temp:'−253 °C / −183 °C'},
 {name:'Solid (APCP)',isp:280,dens:1700,mix:0,temp:'storable, no tanks/pumps'}];
var LABDEF=[
 [{id:'ratio',label:'Mass ratio m₀/mf',min:1.1,max:25,step:0.1,val:10,unit:'×'}],
 [{id:'force',label:'Net force',min:500,max:20000,step:100,val:5000,unit:'N'},{id:'mass',label:'Mass',min:100,max:2000,step:50,val:500,unit:'kg'}],
 [{id:'mdot',label:'Mass flow ṁ',min:10,max:500,step:5,val:150,unit:'kg/s'},{id:'ve',label:'Exhaust velocity vₑ',min:2000,max:4500,step:50,val:3000,unit:'m/s'},{id:'mass',label:'Rocket mass',min:1000,max:60000,step:500,val:20000,unit:'kg'}],
 [{id:'isp',label:'Specific impulse',min:250,max:465,step:5,val:320,unit:'s'},{id:'m0',label:'Full mass m₀',min:10,max:500,step:5,val:100,unit:'t'},{id:'mf',label:'Empty mass mf',min:2,max:100,step:1,val:10,unit:'t'}],
 [{id:'prop',label:'Propellant (0 RP-1 · 1 Methane · 2 Hydrogen · 3 Solid)',min:0,max:3,step:1,val:0,unit:''},{id:'vol',label:'Fuel tank volume',min:1,max:60,step:1,val:20,unit:'m³'},{id:'dry',label:'Dry mass (structure+payload)',min:500,max:8000,step:100,val:3000,unit:'kg'}],
 [{id:'alt',label:'Altitude',min:0,max:40,step:0.5,val:12,unit:'km'},{id:'vel',label:'Velocity',min:100,max:2500,step:25,val:450,unit:'m/s'}],
 [{id:'alt',label:'Orbit altitude',min:300,max:35786,step:50,val:400,unit:'km'}],
 [{id:'area',label:'Solar array area',min:0.5,max:12,step:0.5,val:3,unit:'m²'},{id:'load',label:'Electrical load',min:50,max:1200,step:25,val:400,unit:'W'},{id:'rate',label:'Downlink rate',min:1,max:60,step:1,val:10,unit:'Mbit/s'},{id:'passes',label:'Ground passes / day',min:1,max:10,step:1,val:5,unit:''}],
 [{id:'s1prop',label:'Stage 1 propellant',min:8,max:60,step:1,val:22,unit:'t'},{id:'s1type',label:'Stage 1 fuel (0 RP-1 · 1 Methane)',min:0,max:1,step:1,val:0,unit:''},
  {id:'s2prop',label:'Stage 2 propellant',min:2,max:25,step:0.5,val:6,unit:'t'},{id:'s2type',label:'Stage 2 fuel (0 Methane · 1 Hydrogen)',min:0,max:1,step:1,val:0,unit:''},
  {id:'thrust',label:'Liftoff thrust',min:250,max:1600,step:10,val:450,unit:'kN'}]
];
function labVals(i){if(!ui.labVals[i]){ui.labVals[i]={};LABDEF[i].forEach(function(c){ui.labVals[i][c.id]=c.val})}return ui.labVals[i]}
function fmt(n,d){return n.toLocaleString('en-US',{maximumFractionDigits:d===undefined?0:d,minimumFractionDigits:d||0})}
function hohmann(altKm){var mu=398600,r1=6371+altKm,r2=6371+35786,a=(r1+r2)/2;
 var v1=Math.sqrt(mu/r1),vt1=Math.sqrt(mu*(2/r1-1/a)),vt2=Math.sqrt(mu*(2/r2-1/a)),v2=Math.sqrt(mu/r2);
 return{d1:vt1-v1,d2:v2-vt2,total:(vt1-v1)+(v2-vt2),coastH:Math.PI*Math.sqrt(a*a*a/mu)/3600}}
function labCalc(i,v){var o=[],verdict='',pass=null;
 if(i===0){var ln=Math.log(v.ratio);o=[['ln(ratio)',ln.toFixed(3)],['Δv at vₑ=3,000 m/s',fmt(3000*ln)+' m/s'],['Propellant fraction',((1-1/v.ratio)*100).toFixed(1)+'%'],['Ratio for ln=3','20.1×']];
  verdict='Ratio '+v.ratio.toFixed(1)+'× gives ln = '+ln.toFixed(2)+'. Doubling the ratio only adds ln(2)=0.69 — that slow growth runs all of rocketry.'}
 if(i===1){var a=v.force/v.mass;o=[['Acceleration',a.toFixed(2)+' m/s²'],['Speed after 10 s',fmt(a*10)+' m/s'],['Distance in 10 s',fmt(0.5*a*100)+' m'],['In g-force',(a/9.81).toFixed(2)+' g']];
  verdict='a = F/m = '+fmt(v.force)+' / '+fmt(v.mass)+' = '+a.toFixed(2)+' m/s². Double the mass, half the acceleration — always.'}
 if(i===2){var F=v.mdot*v.ve,twr=F/(v.mass*9.81);o=[['Thrust',fmt(F/1000)+' kN'],['Weight',fmt(v.mass*9.81/1000)+' kN'],['TWR',twr.toFixed(2)],['Net accel. at liftoff',Math.max(0,(twr-1)*9.81).toFixed(1)+' m/s²']];
  verdict=twr<1?'TWR below 1 — this rocket never leaves the pad. Raise ṁ or vₑ, or cut mass.':twr>2?'TWR above 2 — violent liftoff, high gravity-loss savings but brutal loads. Real rockets: 1.2–1.5.':'Liftoff! TWR '+twr.toFixed(2)+' is in the real-rocket band (1.2–1.5 is typical).'}
 if(i===3){var mf=Math.min(v.mf,v.m0-1),ve=v.isp*9.81,dv=ve*Math.log(v.m0/mf);
  o=[['Exhaust velocity',fmt(ve)+' m/s'],['Mass ratio',(v.m0/mf).toFixed(2)+'×'],['Δv',fmt(dv)+' m/s'],['vs LEO budget 9,400',(dv>=9400?'+':'')+fmt(dv-9400)+' m/s']];
  verdict=dv>=9400?'Δv closes for LEO in ONE stage — check the propellant fraction; structure that light is the hard part. That is why we stage.':'Short of orbit by '+fmt(9400-dv)+' m/s. Push Isp up or mf down and watch how hard the logarithm fights back.'}
 if(i===4){var p=PROPS[Math.round(v.prop)],fuel=v.vol*p.dens,total=fuel*(1+p.mix),ve2=p.isp*9.81,dv2=ve2*Math.log((v.dry+total)/v.dry);
  o=[['Propellant',p.name],['Fuel mass',fmt(fuel)+' kg'],['Total propellant',fmt(total)+' kg'],['Isp / storage',p.isp+' s · '+p.temp],['Δv on '+fmt(v.dry)+' kg dry',fmt(dv2)+' m/s']];
  verdict=p.name+': Isp '+p.isp+' s but density '+p.dens+' kg/m³. Hydrogen wins Δv per kg, loses on tank size. Density is a design variable, not a footnote.'}
 if(i===5){var rho=1.225*Math.exp(-v.alt/8.5),q=0.5*rho*v.vel*v.vel;
  o=[['Air density',rho.toFixed(3)+' kg/m³'],['Dynamic pressure q',(q/1000).toFixed(1)+' kPa'],['Mach (approx)',(v.vel/320).toFixed(2)],['Regime',v.alt<8?'thick air':v.alt<18?'Max-Q zone':'thin air']];
  verdict=q>30000?'q above ~30 kPa — serious structural load. This is where rockets throttle down (the throttle bucket).':'q = ½ρv² = '+(q/1000).toFixed(1)+' kPa. Peak q (Max-Q) for Falcon 9 is ≈35 kPa near 12 km.'}
 if(i===6){var r=6371+v.alt,mu=398600,vel=Math.sqrt(mu/r),per=2*Math.PI*Math.sqrt(r*r*r/mu)/60,h=hohmann(v.alt);
  o=[['Orbital speed',vel.toFixed(2)+' km/s'],['Period',per>=600?(per/60).toFixed(2)+' h':per.toFixed(1)+' min'],['Hohmann to GEO',v.alt>=35786?'you are there':h.total.toFixed(2)+' km/s'],['Transfer coast',v.alt>=35786?'—':h.coastH.toFixed(1)+' h']];
  verdict='At '+fmt(v.alt)+' km you fall around Earth at '+vel.toFixed(2)+' km/s. Higher = slower + longer lap. GEO (35,786 km) laps in exactly one sidereal day.'}
 if(i===7){var psun=1361*v.area*0.30,pavg=psun*0.65,data=v.rate*600*v.passes/8;
  o=[['Power in sun',fmt(psun)+' W'],['Orbit-average power',fmt(pavg)+' W'],['Load',fmt(v.load)+' W'],['Data home / day',fmt(data)+' MB']];
  verdict=pavg>=v.load?'Power budget closes with '+fmt(pavg-v.load)+' W margin (before battery losses). Data: '+fmt(data)+' MB/day.':'Power budget FAILS by '+fmt(v.load-pavg)+' W on orbit average. Bigger array or smaller load — satellites die by arithmetic.'}
 if(i===8){var s1isp=v.s1type?330:300,s2isp=v.s2type?450:350;
  var s2dry=v.s2prop*1000*(v.s2type?0.16:0.11)+300,s2mf=s2dry+500,s2m0=s2mf+v.s2prop*1000;
  var dvS2=s2isp*9.81*Math.log(s2m0/s2mf);
  var s1dry=v.s1prop*1000*0.075+400,s1mf=s1dry+s2m0,s1m0=s1mf+v.s1prop*1000;
  var dvS1=s1isp*9.81*Math.log(s1m0/s1mf),dvT=dvS1+dvS2;
  var twr8=v.thrust*1000/(s1m0*9.81);
  var cost=5+v.s1prop*0.18+v.s2prop*0.35+(v.s2type?4:0)+(v.s1type?1.5:0)+v.thrust/1000*2;
  var okDv=dvT>=9400,okTwr=twr8>=1.2&&twr8<=1.6,okCost=cost<=18;pass=okDv&&okTwr&&okCost;
  o=[['Stage 1 Δv',fmt(dvS1)+' m/s'],['Stage 2 Δv',fmt(dvS2)+' m/s'],['Total Δv',fmt(dvT)+' m/s '+(okDv?'✓':'✗ need 9,400')],['Liftoff mass',fmt(s1m0/1000,1)+' t'],['TWR',twr8.toFixed(2)+' '+(okTwr?'✓':'✗ need 1.2–1.6')],['Cost','$'+cost.toFixed(1)+'M '+(okCost?'✓':'✗ budget $18M')]];
  verdict=pass?'CONTRACT CLOSED. Δv margin '+fmt(dvT-9400)+' m/s, TWR '+twr8.toFixed(2)+', $'+cost.toFixed(1)+'M. Record the experiment and pass the exam to graduate.':
   'Not closed: '+[!okDv?'Δv short by '+fmt(9400-dvT)+' m/s':null,!okTwr?'TWR '+twr8.toFixed(2)+' outside 1.2–1.6':null,!okCost?'over budget by $'+(cost-18).toFixed(1)+'M':null].filter(Boolean).join(' · ')+'. Adjust like an engineer: one variable at a time.'}
 return{outs:o,verdict:verdict,pass:pass}}
function labHTML(){var i=ui.mod,m=MODULES[i],v=labVals(i),c=labCalc(i,v);
 var ctls=LABDEF[i].map(function(ctl){return '<div class="ctl"><label>'+ctl.label+'<output>'+v[ctl.id]+' '+ctl.unit+'</output></label>'
  +'<input type="range" min="'+ctl.min+'" max="'+ctl.max+'" step="'+ctl.step+'" value="'+v[ctl.id]+'" oninput="labInput(\''+ctl.id+'\',this.value)" aria-label="'+ctl.label+'"></div>'}).join('');
 var outs=c.outs.map(function(o){return '<div><div class="k">'+o[0]+'</div><div class="v" style="font-size:17px">'+o[1]+'</div></div>'}).join('');
 var done=S.labs[i];
 return '<div class="card"><div class="kicker">Experiment · +30 XP</div><h2>'+m.lab.t+'</h2><p class="mut">'+m.lab.brief+'</p>'
 +'<div class="labgrid"><div>'+ctls+'<canvas id="labCanvas" width="520" height="300"></canvas></div>'
 +'<div><div class="readout">'+outs+'</div><div class="verdict">'+c.verdict+'</div>'
 +'<div style="margin-top:16px">'+(done?'<div class="feedback ok"><b>Experiment recorded.</b> Keep playing with it — intuition compounds.</div>'
   :'<button class="btn primary" '+(ui.labTouched[i]?'':'disabled')+' onclick="recordLab()">Record experiment</button>'+(ui.labTouched[i]?'':' <span class="mut small">Move a slider first — predict, then test.</span>'))
 +'</div></div></div></div>'}
function labInput(id,val){var v=labVals(ui.mod);v[id]=parseFloat(val);ui.labTouched[ui.mod]=true;render()}
function recordLab(){var i=ui.mod;if(!S.labs[i]){S.labs[i]=true;addXP(30,'experiment recorded');
  if(i===8){var c=labCalc(8,labVals(8));if(c.pass&&S.examPass[8])graduate();
   else if(c.pass)toast('Design closes! Pass the Module 08 exam to graduate.')}}render()}
function drawLab(){var cv=document.getElementById('labCanvas');if(!cv)return;var x=cv.getContext('2d'),i=ui.mod,v=labVals(i);
 x.clearRect(0,0,520,300);x.strokeStyle='#243146';x.fillStyle='#9db0c6';x.font='13px ui-monospace,monospace';
 function rocket(cx,base,h,flame){x.fillStyle='#dbe6f4';x.beginPath();x.moveTo(cx,base-h);x.quadraticCurveTo(cx+16,base-h+34,cx+14,base);x.lineTo(cx-14,base);x.quadraticCurveTo(cx-16,base-h+34,cx,base-h);x.fill();
  x.fillStyle='#ffb03a';x.beginPath();x.moveTo(cx-9,base);x.lineTo(cx+9,base);x.lineTo(cx,base+flame);x.fill()}
 if(i===0){x.beginPath();for(var r=1;r<=25;r+=0.25){var px=40+(r/25)*440,py=260-Math.log(r)/3.3*220;r===1?x.moveTo(px,py):x.lineTo(px,py)}x.strokeStyle='#4fd8e8';x.lineWidth=3;x.stroke();
  var mx=40+(v.ratio/25)*440,my=260-Math.log(v.ratio)/3.3*220;x.fillStyle='#ffb03a';x.beginPath();x.arc(mx,my,7,0,7);x.fill();
  x.fillStyle='#9db0c6';x.fillText('ln(mass ratio) — growth slows forever',40,30);x.fillText('ratio →',440,285)}
 else if(i===1){var a=v.force/v.mass,d=Math.min(430,0.5*a*100);x.strokeStyle='#243146';x.beginPath();x.moveTo(30,240);x.lineTo(490,240);x.stroke();
  rocket(50+d,235,90,26);x.fillStyle='#9db0c6';x.fillText('position after 10 s (scaled)',40,30)}
 else if(i===2){var F=v.mdot*v.ve;rocket(260,210,150,Math.min(80,10+F/12000));x.fillText('flame ∝ thrust '+fmt(F/1000)+' kN',170,30)}
 else if(i===3){var mf=Math.min(v.mf,v.m0-1);x.fillStyle='#ff6b35';x.fillRect(60,90,400*(1-mf/v.m0),44);x.fillStyle='#4fd8e8';x.fillRect(60+400*(1-mf/v.m0),90,400*(mf/v.m0),44);
  x.fillStyle='#eef3fa';x.fillText('propellant',70,118);x.fillText('dry',70+400*(1-mf/v.m0),118);
  var dv=v.isp*9.81*Math.log(v.m0/mf);x.fillStyle='#243146';x.fillRect(60,190,400,20);x.fillStyle=dv>=9400?'#4ade80':'#ffb03a';x.fillRect(60,190,Math.min(400,400*dv/11000),20);
  x.fillStyle='#9db0c6';x.fillText('Δv vs 9,400 m/s LEO budget',60,180)}
 else if(i===4){var p=PROPS[Math.round(v.prop)];x.strokeStyle='#4fd8e8';x.lineWidth=3;x.strokeRect(190,40,140,220);
  x.fillStyle='#ffb03a';x.fillRect(193,257-Math.min(214,v.vol*3.6),134,Math.min(214,v.vol*3.6));
  x.fillStyle='#eef3fa';x.fillText(p.name+' tank '+v.vol+' m³',170,290)}
 else if(i===5){x.beginPath();for(var alt=0;alt<=40;alt+=0.5){var rho=1.225*Math.exp(-alt/8.5),vv=150+alt*55,q=0.5*rho*vv*vv;
   var px2=40+alt/40*440,py2=260-Math.min(220,q/45000*220);alt===0?x.moveTo(px2,py2):x.lineTo(px2,py2)}
  x.strokeStyle='#ffb03a';x.lineWidth=3;x.stroke();x.fillStyle='#9db0c6';x.fillText('typical ascent q(altitude) — the Max-Q hump',40,30);x.fillText('altitude →',420,285)}
 else if(i===6){var rr=55+Math.log10(v.alt/300+1)*95;x.strokeStyle='#243146';x.beginPath();x.arc(260,150,rr,0,7);x.stroke();
  x.fillStyle='#2a6db0';x.beginPath();x.arc(260,150,42,0,7);x.fill();x.fillStyle='#4ade80';x.beginPath();x.arc(260+rr*0.7,150-rr*0.7,6,0,7);x.fill();
  x.fillStyle='#9db0c6';x.fillText(fmt(v.alt)+' km orbit (not to scale)',180,290)}
 else if(i===7){x.fillStyle='#2a6db0';x.fillRect(70,110,v.area*26,60);x.strokeStyle='#4fd8e8';for(var gx=70;gx<70+v.area*26;gx+=26){x.beginPath();x.moveTo(gx,110);x.lineTo(gx,170);x.stroke()}
  x.fillStyle='#dbe6f4';x.fillRect(400,120,54,44);x.fillStyle='#ffb03a';x.beginPath();x.arc(70,60,24,0,7);x.fill();
  x.fillStyle='#9db0c6';x.fillText('array '+v.area+' m² · 1,361 W/m² sunlight',150,250)}
 else if(i===8){var h1=60+v.s1prop*2.2,h2=34+v.s2prop*3.4;rocket(260,250,h1+h2,44);
  x.strokeStyle='#0d131d';x.lineWidth=3;x.beginPath();x.moveTo(244,250-h1);x.lineTo(276,250-h1);x.stroke();
  x.fillStyle='#9db0c6';x.fillText('stage 2',300,250-h1-h2/2);x.fillText('stage 1',300,250-h1/2);x.fillText('500 kg payload to 400 km LEO',160,30)}}
/* ============ FLASHCARDS ============ */
function allCards(){var out=[];MODULES.forEach(function(m,i){m.cards.forEach(function(c,j){out.push({id:i+'-'+j,mod:m.n+' '+m.t,q:c[0],a:c[1]})})});return out}
function reviewHTML(){if(!ui.deck){ui.deck=allCards();ui.cardIdx=0}
 var known=Object.keys(S.cards).length,card=ui.deck[ui.cardIdx%ui.deck.length];
 return '<section class="sec"><div class="kicker">Spaced review</div><h2 style="font-size:32px">Flashcards</h2>'
 +'<p class="sub">Recall beats re-reading. Say the answer out loud before flipping. Cards you mark "still learning" come back sooner in the deck. Known: '+known+' / '+allCards().length+'</p>'
 +bar(Math.round(known/allCards().length*100),'cyan')
 +'<div class="flash '+(ui.flip?'flip':'')+'" style="margin-top:22px"><div class="flashin">'
 +'<div class="face"><span class="pill">'+card.mod+'</span><div class="q">'+card.q+'</div><button class="btn primary" onclick="ui.flip=true;render()">Flip card</button></div>'
 +'<div class="face back"><span class="pill">'+card.mod+'</span><div class="a">'+card.a+'</div></div>'
 +'</div></div>'
 +'<div class="row" style="justify-content:center;margin-top:18px">'
 +'<button class="btn" onclick="cardAnswer(false)">Still learning</button>'
 +'<button class="btn primary" onclick="cardAnswer(true)">I know this ✓</button>'
 +'<button class="btn ghost" onclick="shuffleDeck()">Shuffle</button></div></section>'}
function cardAnswer(known){var card=ui.deck[ui.cardIdx%ui.deck.length];
 if(known&&!S.cards[card.id]){S.cards[card.id]=true;addXP(5,'flashcard known')}
 if(!known){ui.deck.push(card)}
 ui.cardIdx++;ui.flip=false;render()}
function shuffleDeck(){ui.deck=allCards().sort(function(){return Math.random()-0.5});ui.cardIdx=0;ui.flip=false;render()}
/* ============ SAVE CODE ============ */
function saveCode(){return btoa(unescape(encodeURIComponent(JSON.stringify(S))))}
function saveHTML(){return '<section class="sec" style="max-width:760px"><div class="kicker">Your progress</div><h2 style="font-size:32px">Save code</h2>'
 +'<p class="sub">Copy this code somewhere safe (notes app is perfect). Paste it back here on any device to restore XP, lessons, exams and unlocks.</p>'
 +'<div class="card"><h3>Export</h3><textarea readonly id="exportBox">'+saveCode()+'</textarea>'
 +'<div class="row" style="margin-top:10px"><button class="btn primary" onclick="copyCode()">Copy save code</button></div>'
 +'<h3 style="margin-top:26px">Import</h3><textarea id="importBox" placeholder="Paste a save code…"></textarea>'
 +'<div class="row" style="margin-top:10px"><button class="btn" onclick="importCode()">Restore progress</button></div>'
 +'<h3 style="margin-top:26px">Reset</h3><p class="mut small">Start the academy from zero. This cannot be undone.</p>'
 +(ui.resetArm?'<button class="btn" style="border-color:var(--bad);color:var(--bad)" onclick="resetAll()">Yes, erase everything</button> <button class="btn ghost" onclick="ui.resetArm=false;render()">Cancel</button>'
  :'<button class="btn ghost" onclick="ui.resetArm=true;render()">Reset progress…</button>')
 +'</div></section>'}
function copyCode(){var b=document.getElementById('exportBox');b.select();
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(b.value).then(function(){toast('Save code copied')},function(){toast('Select and copy manually')})}
 else toast('Select and copy manually')}
function importCode(){try{var data=JSON.parse(decodeURIComponent(escape(atob(document.getElementById('importBox').value.trim()))));
  if(typeof data.xp!=='number')throw 0;S=data;syncChip();toast('Progress restored — welcome back, '+rank());go('home')}
 catch(e){toast('That code did not parse — check for missing characters')}}
function resetAll(){S={xp:0,lessons:{},labs:{},projects:{},quizBest:{},examPass:{},cards:{},graduated:false};
 ui.resetArm=false;ui.deck=null;syncChip();toast('Fresh start. Module 00 awaits.');go('home')}
/* ============ RENDER ============ */
function render(){try{localStorage.setItem('dome-academy-save-v1',JSON.stringify(S))}catch(e){} var app=document.getElementById('app');
 app.innerHTML=ui.screen==='home'?homeHTML():ui.screen==='review'?reviewHTML():ui.screen==='save'?saveHTML():moduleHTML();
 if(ui.screen==='module'&&ui.tab==='lab'&&ui.lesson===null)drawLab();
 syncChip()}
render();
