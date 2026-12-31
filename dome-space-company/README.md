# DOME Space Company

A hard, real-numbers space company tycoon game. You run **DOME**, sign satellite contracts, design your own rockets from real parts, and fly them through a real physics simulation. Learn as you play.

## How to play
Open the live link below on PC, or open `index.html` in any browser. No install, works offline.

- **Contracts** — sign satellite/mission contracts with deadlines and payouts
- **Vehicle Assembly** — build rockets stage by stage: real engines (Rutherford, Merlin, Raptor, RS-25, RL10), real propellants (RP-1/LOX, methane, LH2, hypergolics, solids), tanks, fairings, avionics
- **Launch** — live physics: gravity, drag, Max-Q, staging, gravity turn, coast, circularisation. Undersized rockets fail on Δv; oversized ones break up. Real reasons.
- **R&D** — 14 technologies: bigger engines, better tanks, reusability
- **Academy** — learn the rocket equation, Isp, turbopumps, Max-Q and more; quizzes earn science
- **Progression** — CubeSats → GTO → lunar → Mars → crew missions. Days pass with operating costs, weather and events.

## Physics used
- Tsiolkovsky rocket equation: Δv = Isp · g₀ · ln(m₀/m_f)
- Thrust-to-weight ratio, gravity and drag losses
- Orbital velocity ~7.8 km/s for LEO; total budget ~9.4–9.6 km/s with losses

## Controls
- Mouse for everything; keyboard `1`–`6` switches sections
- Save is automatic in your browser (localStorage)
- Export/Import buttons move your save between PCs

## Files
- `index.html` — page structure
- `style.css` — styling
- `script.js` — game and physics engine

## Live
https://vfa01-wi260041-hue.github.io/ai-projects/dome-space-company/

Built with AI assistance (Muse / Zoro), Dec 2026. Always curious. Always building.
