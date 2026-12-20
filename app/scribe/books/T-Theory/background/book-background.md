---
title: "[T]-Theory: Background"
subtitle: "The course's companion: what to know first"
author: "Alistair Johnson"
orcid: "0009-0007-2194-0850"
institute: "Independent Researcher, Zurich, Switzerland"
date: "2026"
lang: en-GB
abstract: |
  [T]-Theory is new, so a reader cannot simply ask a search engine or a chat assistant about it. They can
  ask about the ideas it is built from: a Green's function, Kramers' escape over a barrier, Kaluza and
  Klein's fifth dimension, Gestalt therapy. What no general source can give is the bridge: how the theory
  uses each idea, where, and how well established that use is. This book collects those bridges, by
  subject. It is the companion of *[T]-Theory: A Course*: what to know first, beside each chapter. Its record
  is the programme's own conversations, compiled by the Universal Semantic Compiler; every explanation is
  checked before it is printed.
---

# How to read this book {.unnumbered}

Each chapter is a subject around the theory. Its entries, as they are written, give the standard idea first
(with a reference a library can supply), then its role in [T]-Theory (the papers, the proofs, the method's
verdict), then its evidence label. The conversations behind the programme discussed all of these at
length, and not always correctly: the compiler's checks found several explanations that were wrong, and
an entry follows the check, not the conversation.

Below each chapter's introduction is the record it is written from: the threads of the conversations on
that subject, laid out by the build from the conversations' affidavits, with what became of each. Nothing
is quoted from the conversations, and personal threads are never listed. The entries themselves are being
written (ISS-134); the record grows as the conversations are triaged. The entries describe models, not treatments: where an entry touches
the clinic, it says what a model predicts, never what a reader should do.

# The theory's own ideas

The ideas [T]-Theory adds: the field and its dimensions, the zoom across scales, the Televator's sideways step into the mind. Each entry will say which standard idea it rests on (the next chapters) and where the papers state it.

## The field and its dimensions {#sec:bg-usf}

**The idea.** A field gives a value to every point of a space, and its response to a source is its Green's
function (the physics chapter's first entry).

**In [T]-Theory.** The Universal Somatic Field: one master equation of that kind, read at every scale, on
{{Val dimensions | form=word}} dimensions decomposed as $4 + 3 + 1 + 3$, spacetime, the propagator, the limbic dimension and cortex
[@P20]. The cosmology paper counts the same eleven as $7 + 3 + 1$: seven compact, three spatial, one of time
[@P21].

**The method's verdict.** The counts are arithmetic and kernel-checked; that the dimensions are these is the
programme's modelling choice. The master equation's sign is read by regime (decided 9 December 2026): a
disturbance faster than a level's own frequency $kv$ oscillates, a slower one is screened (`TTLib.Chapters.Reading.regime`).
Labels: `kernel-verified` for the counts and the regimes, `interpretive` for the reading.

## The zoom: one equation at every scale {#sec:bg-zoom}

**The idea.** Physics at different scales is related by a flow: the renormalisation group follows how a
theory's parameters change as the scale changes [@wilson1971].

**In [T]-Theory.** The zoom operator: the same equation at every scale from the Planck length to the cosmic
horizon, with a scale-dependent $k(\sigma)$, and the dial continuous between named positions [@P11]: {{Val levels | form=word}} levels, $\sigma$ from {{Level quantum-foam}} to {{Level cosmic-web}}, the universal
catalogue the papers count (settled 9 December 2026; the Field Atlas counts its own {{Val atlas-levels | form=word}}, a finer model).

**Worked through.** Paper P21 proposed a zoom ladder: twenty equal steps in the logarithm of length from the Planck
length, $\log_{10} L(\sigma) = -34.79 + 3.0465\,\sigma$, ending at the Hubble length. A ladder of equal steps between
fixed ends has its step fixed by the ends: $(26.14 + 34.79)/20 \approx 3.05$ decades. So the ladder itself says nothing
beyond the two lengths; the test is whether the dial's named levels sit on its rungs.

**In [T]-Theory.** The Physics volume tests (`Physics.z1-ladder`) the ladder against the dial and it fails: only four of the
{{Val levels}} levels lie within two decades of it, the two ends by construction, the string boundary beside the first and the
compact objects, whose range spans seven decades (`Physics.zoom`). The levels' log lengths rise by about 2.70 decades a
step, 11.5 per cent below the ladder's (`Physics.z2-slope` refuted), and fewer than 14 lie near it (`Physics.z3-majority`
refuted). The ladder's step carries nothing beyond the Hubble rate (`Physics.z-forced`), and the atomic level is set by a
coupling, the Bohr radius, not by a step (`Physics.z-bohr`).

**The method's verdict.** The level hierarchy is a formal structure in Lean; that one response grammar holds at
every level is an organising idea, testable level by level. Labels: `kernel-verified` for the
structure, `interpretive` for the grammar.

## Coarse-graining: Kadanoff's blocks {#sec:bg-kadanoff}

**The idea.** Kadanoff's insight was to describe a system at a coarser scale by grouping its parts into blocks and
asking what rule the blocks obey [@kadanoff1966scaling]. If the blocks obey the same kind of rule as the parts, with
changed parameters, repeating the step traces a flow of the parameters with scale; Wilson made that flow the
renormalisation group [@wilson1971rg]. At a critical point the flow stops at a fixed point, which is why systems as
different as magnets and fluids share the same behaviour there.

**Worked through.** Take a grid of magnetic spins, each up or down, and group them into blocks of two by two. Give each
block the direction of its majority. The blocks form a coarser grid of spins, and the coupling between neighbouring
blocks is some new value. Below the critical temperature it grows with each step and the grid flows to complete
order; above it, it shrinks and the grid flows to disorder; exactly at it, the coupling holds, and the picture looks
the same at every scale. Coarse-graining has a direction: many fine pictures give the same coarse one, so the step
loses information and cannot be undone from the fine side.

**In [T]-Theory.** The zoom is a coarse-graining, and the Formal Mathematics volume proves (`FormalMathematics.rosetta-coarse`) that a block step has a
dagger but no inverse. The Complex Systems volume registered that the
programme's coupling renormalises rather than vanishes under blocking; at blocks of sixteen it had fallen to {{Val ComplexSystems.rg-a-16}},
against the 0.25 registered (`ComplexSystems.r2-coupling-renormalises`). The Complex Systems volume tests
(`ComplexSystems.t1-diffusive-clock`) whether a block given time to answer keeps its coupling: on the diffusive clock it
recovers part, {{Val ComplexSystems.clock-a-16-diffusive}} at sixteen birds a block, short of the registered 0.25, and less on the ballistic
(`ComplexSystems.t2-ballistic-clock` refuted); the coupling still falls with the block (`ComplexSystems.rg-clock-helps`).

**The method's verdict.** Kadanoff and Wilson's method is foundational `sourced`; the dagger theorem is proved
`kernel-verified`; the programme's coupling, tested, flowed to weakness `empirical-result`.

## Shape and rate {#sec:bg-shape-rate}

**The idea.** Not borrowed: a pattern the programme found in its own proofs and tests. Where a theory meets two
scales, or two quantities that must be weighed against each other, it fixes the shape of the answer and leaves one
number free, an exchange rate between the two, which the world must supply.

**Worked through.** Four proofs show it side by side. Proportionate punishment fixes which sentences rank above which,
and leaves the rate between harm and culpability free (`Proportionality.tradeoff-free`). Summing people's well-being
needs their differences in a common unit, not their levels, and the unit is the missing rate
(`SocialChoice.landscape-sum-levels-free`); Nash's bargaining product is the one aggregate that does without it
(`Bargaining.units`). The master equation's response with no mass is Newton's $1/r$, but Newton's constant, the
strength of gravity, stays an input (`Physics.gravity-newton`). Each theorem gives a form and asks for one number.

**In [T]-Theory.** The Astrophysics and Cosmology volume draws the lesson from the record: the programme's numbers
failed where it tried to derive a rate from the grammar alone, its budget's fractions, and held where it took a rate
the world supplies and built on it, the galaxies' acceleration scale from the Hubble rate.

**The method's verdict.** The four theorems are proved `kernel-verified`; the pattern across them is the programme's
reading of its own results, and its best advice to itself about where to aim `interpretive`.

## The poke {#sec:bg-poke}

**The idea.** Not borrowed in name: the programme's word for an impulse, the single knock whose answer is a Green's
function (the physics chapter's first entries). What is new is the claim that every level has one.

**Worked through.** At the quantum level a poke is the energy that creates a particle out of the field; at a
galaxy's level, a collision; at a person's, a cue, a word or a belief; in a group, a piece of news. In each case the
same question is asked: given the knock, what comes back, how fast, and does it settle, ring or tip? A poke button
per level in the Soma Machine asks exactly that, and the three answers fight, flight and freeze become three
different Green's functions of one landscape.

**Where it came up.** In August 2026: [the poke as the energy that creates a particle, the lowest Green's propagator
as the string]{.chat ref="20260825_025816" p="5-9"}, and [a poke button for each level, a belief as a poke, and fight,
flight and freeze as different Green's functions]{.chat ref="20260825_025816" p="10-15"}.

**The method's verdict.** The impulse response is standard; that every level is described by one is the programme's
organising idea `interpretive`.

## Eight mechanisms and the limbic gain {#sec:bg-limbic-gain}

**The idea.** A network of units whose outputs saturate, each pulled back to rest and pushed by the others, is the
standard model of a population of neurons [@wilson1972excitatory]. Its behaviour depends on one number above all,
the gain: how steeply each unit's output rises with its input. Below a critical gain every state returns to rest;
above it, the network holds patterns, and the patterns are its valleys.

**Worked through.** One unit is enough to see it: $\dot e = -e + w\tanh(ge)$. At rest, $e = 0$, the slope of the right
side is $wg - 1$, so rest is stable while $wg < 1$ and unstable beyond. Past that point two new rests appear, at $\pm e^*$
with $e^* = w\tanh(ge^*)$: for $w = 2$ and $g = 1$, at about $\pm1.92$. That is the pitchfork of the groups chapter,
with gain as its parameter. With eight units coupled, more valleys appear as the gain rises, each a pattern across
all eight.

**In [T]-Theory.** The model's eight units are Juslin's eight mechanisms of musical emotion (the music chapter), and
its gain is the limbic system's. Below a gain of 2/5 the library proves one valley, rest (`LimbicGain.one-valley`); at
gain 1 it certifies four, about the patterns of fear, nostalgia, awe and entrainment (`LimbicGain.four-valleys`).
Because the model is symmetric under a change of sign, each valley has a mirror: fear's is safety, the reading the
learned-fear entry tests.

**Where it came up.** On 14 December 2026 the eight-mechanism model was found to have no basins and was [repaired
with a saturating term, the limbic gain as its dial]{.chat ref="20261127_033130" p="825-828"}.

**The method's verdict.** Saturating networks are standard `sourced`; the valleys are proved `kernel-verified`; that
they are emotions is the programme's reading `interpretive`.

## A thought as a path {#sec:bg-thought-path}

**The idea.** Thinking is not always in words. Hurlburt's sampling of moments of inner experience found unsymbolised
thinking, a thought known without words or images, to be common [@hurlburt2008unsymbolized]. Physics has a language
for a process known by its route: Feynman's path integral weighs every path between two states by its action
[@feynman1948].

**Worked through.** Take a thought as a route through a space of concepts, from where it starts to where it ends. Its
cost can lie at the end, the effort of arriving, or along the way, the effort of each step, or both; a hundred small
steps and one hard one can cost the same in total and feel quite different. A path integral sums over all the routes,
each weighted by its cost, so that cheap routes dominate and the most likely thought is the one that costs least.

**In [T]-Theory.** The papers already wrote path integrals of thought; the chats made the reading explicit, and the
Soma Machine flies through a thought as a waypoint with its inner route folded (ISS-162).

**Where it came up.** On 7 December 2026: [a thought as a path, unsymbolised, its stress at the end, along the way, or
both]{.chat ref="20261127_033130" p="368-371"}, and [a thought as just another waypoint, its inner route
folded]{.chat ref="20261127_033130" p="373"}.

**The method's verdict.** Unsymbolised thinking is an empirical finding `sourced`; the path reading is the programme's
`interpretive`.

## Awareness as a threshold {#sec:bg-threshold}

**The idea.** Theories of consciousness divide on whether awareness comes in degrees or switches on. Integrated
information theory grades it by a single quantity, more or less of it in any system [@tononi2004iit]; others treat it
as an ignition, all or nothing once a threshold is passed.

**Worked through.** A threshold account predicts a step: as a stimulus strengthens, report jumps from absent to present
over a narrow range, and the brain's response jumps with it. A graded account predicts a ramp. Both can be fitted to
the same data if the step is blurred by noise, which is why the dispute persists.

**In [T]-Theory.** The papers take the threshold side: awareness is a split around a critical value of the limbic
field's amplitude, proved as arithmetic over a defined predicate (`consciousness_dichotomy`). A field present
everywhere but below the threshold, as the vacuum's would be, carries the dimensions of mind and is not a mind: a
cosmic ruler, not a cosmic mind.

**The method's verdict.** The dispute is open in consciousness science `sourced`; the dichotomy is arithmetic
`kernel-verified`; that awareness is this amplitude is the programme's `open-hypothesis`.

## The Televator {#sec:bg-televator}

**The idea.** Not borrowed: a device of the programme's own.

**In [T]-Theory.** The Soma Machine's way of moving: up and down the scales, sideways from the brain to the mind
at the same scale, and through time; the visual form of the zoom.

**The method's verdict.** A design for navigation, not a claim about nature. Label `interpretive`.

**Where it was discussed.** The conversations' threads on these ideas, as the record has them now:

::: {.chronicle topic="TTLib,TTheoryCore,Televator" flat="true"}
:::

# Physics, Einstein and the equations

The physics the theory borrows: fields and their Green's functions, waves and their damping, Kaluza and Klein's extra dimension, the cosmological budget, and Einstein's own route to E = mc², which the compiler was tested on. Each entry: the standard idea with a textbook reference, then its role in the theory, then the method's verdict where there is one (sherlock/Fishing).

## Impulse responses and convolution: the guitar cabinet {#sec:bg-ir}

**The idea.** A linear system that does not change with time is described completely by its impulse response:
what comes out when a single click goes in. Any input is a train of clicks of different sizes, so the output is
the sum of the system's responses to each, the input *convolved* with the impulse response, $y = h * x$
[@oppenheim1997signals]. Guitarists use this every day. A speaker cabinet, its microphone and the room are such a
system to a good approximation, so a recording of how the cabinet answers one click, or a sine sweep from which
the click's answer is computed [@farina2000simultaneous], can stand in for the cabinet: the dry signal of a guitar
convolved with that "IR" sounds as if it had been played through the real one.

**Worked through.** Take a system whose answer to one click is the click itself followed by two fading echoes,
$h = (1, \tfrac12, \tfrac14)$, and play into it a click, a pause of two steps, and a click twice as loud,
$x = (1, 0, 0, 2)$. Each input click starts its own copy of $h$, scaled by its size and shifted to its time, and
the output is their sum: $y_n = \sum_m x_m h_{n-m}$, which gives $y = (1, \tfrac12, \tfrac14, 2, 1, \tfrac12)$.
Nothing else is needed: knowing $h$, every output can be computed for every input, which is what "described
completely" means. In frequencies the same statement is simpler still: convolution becomes multiplication,
$Y(\omega) = H(\omega)\,X(\omega)$, so a cabinet is a filter whose gain at each frequency is $|H(\omega)|$. The
exponential sine sweep is used to measure $h$ because it separates the cabinet's linear answer from its
distortion in time: after the sweep is deconvolved, the harmonics a slightly overdriven speaker adds arrive
before the linear response and can be cut away [@farina2000simultaneous].

**In [T]-Theory.** This is where the programme's central reading began, first stated in May through music
(the counterpoint entry, in the music chapter). The author's working hypothesis of the
summer of 2026 was that the string of string theory is in fact an impulse response, a Green's function, and
he said where the idea came from: [the guitar effects pedal]{.chat ref="20260808_045540" p="19"}. A Green's
function is the impulse response of a field (next entry), and the programme's master equation asks of every level
what a cabinet's IR answers for a guitar: given a click here, what is heard there. Earlier, in June, the
author had asked [what to tell a guitar shop's staff, who already know impulse responses from their pedals]{.chat
ref="20260605_204722" p="159"}, and had taken up an assistant's phrase, [the mind as the impulse response of the somatic
manifold]{.chat ref="20260605_204722" p="190"}, asking it to go further; and he had asked whether
[the Green's function is the missing oscillator of string theory, scalable from level to level]{.chat
ref="20260605_204722" p="199"}.

**The method's verdict.** The idea is standard signal theory, and convolution with a measured impulse response is
an everyday engineering fact `sourced`. That a field's Green's function plays the cabinet's role at every level
is the programme's reading, and its strength is only as good as each level's linearity: a cabinet pushed into
distortion is no longer described by one IR, and nor is a field driven past its linear range. Label
`interpretive`.

## The harmonic oscillator, and the one M-theory lacks {#sec:bg-sho}

**The idea.** A simple harmonic oscillator is anything pulled back towards rest with a force proportional to how
far it is displaced: a weight on a spring, a pendulum's small swing. It is the one system physics can solve
exactly in every form, classical and quantum, and every small vibration about a stable state is one. Quantum field
theory is built on it: a free field is a collection of harmonic oscillators, one for each mode
[@peskin1995introduction]. The vibrating string of string theory is the same: its modes are oscillators.

**Worked through.** Newton's law for a mass $m$ on a spring of stiffness $k$ is $m\ddot x = -kx$, solved by
$x = A\cos(\omega_0 t + \phi)$ with $\omega_0 = \sqrt{k/m}$. A 100 g weight on a spring of 10 N/m swings at
$\omega_0 = 10$ rad/s, a period of 0.63 s, whatever the swing's size: the period does not depend on the amplitude,
which is why a pendulum keeps time. The energy, $E = \tfrac12 kA^2$, passes back and forth between the spring and
the motion. Struck once at $t = 0$ with a unit impulse, the oscillator answers $G(t) = \sin(\omega_0 t)/(m\omega_0)$
for $t > 0$ and nothing before: that is its Green's function, its impulse response in the sense of the entry
above, and every other motion it can make under a force is a sum of such answers. In quantum mechanics the
same system has energies $E_n = \hbar\omega_0(n + \tfrac12)$, evenly spaced, with a zero-point energy
$\tfrac12\hbar\omega_0$ it can never lose; a free field is one such ladder for every mode.

**In [T]-Theory.** In June 2026 the author put the programme's case against M-theory in these terms: [M-theory never
found its harmonic oscillator, so it is no more zoomable than [T]-Theory without its zoom operator]{.chat
ref="20260605_204722" p="11"}. The programme's answer is the Green's function: the response of the field to a
single knock, which at each level plays the oscillator's part, the one solvable building block from which every
other response is summed (the next entry, and the impulse response's above).

**The method's verdict.** The harmonic oscillator's place in physics is standard `sourced`. "M-theory lacks its
oscillator" is the author's reading of a real gap, that M-theory has no complete formulation; string theory itself
has oscillators in abundance. That the Green's function fills the gap at every scale is the programme's
`interpretive`.

## Green's functions and the screened potential {#sec:bg-green}

**The idea.** A Green's function is a system's response to a point source; once it is known, the response
to any source is a sum of point responses. For the static operator with a mass term, $(\nabla^2 - k^2)G =
-\delta$, the response is the screened (Yukawa) potential $e^{-kr}/4\pi r$, which becomes Newton's $1/r$
as $k \to 0$ [@yukawa1935interaction]. With the opposite sign, $(\nabla^2 + k^2)G = -\delta$, the response
oscillates, $\cos kr/4\pi r$: a wave, not a decay.

**Worked through.** The screened potential follows in two lines from Fourier's transform. Writing $G$ as a sum of
plane waves, $\nabla^2$ becomes multiplication by $-p^2$, so $(\nabla^2 - k^2)G = -\delta$ turns into $(p^2 + k^2)
\tilde G = 1$, and $\tilde G = 1/(p^2 + k^2)$. Transforming back in three dimensions gives $G = e^{-kr}/4\pi r$.
The length $1/k$ is the screening range. At a distance of one range the response is $e^{-1}$, about 37 per
cent of Newton's; at three ranges, 5 per cent; at ten, less than one part in twenty thousand. A field with $k = 0$
has no range, which is why gravity and electrostatics reach across the universe and the nuclear force,
Yukawa's case, stops at about a femtometre. And because $G$ answers one point source, two masses are answered by
two copies of it added: $\varphi(\mathbf r) = -G_N m_1/|\mathbf r - \mathbf r_1| - G_N m_2/|\mathbf r - \mathbf r_2|$ for
Newton, with $G_N$ his constant, the superposition every later entry relies on.

**In [T]-Theory.** The master equation is of this kind, and the programme reads gravity as the field's static
response to a mass.

**The method's verdict.** `COID-GRAV-1`: exploratory, scope S1, five open assumptions. The first is the sign:
the documents write $+k^2$ (a wavenumber, oscillation) where gravity needs $-k^2$ (a mass, decay), and the
equation census found the source term written with three different signs. The sign is now read by regime
(decided 9 December 2026): both forms come from the time-dependent master equation, the oscillating one for a
disturbance faster than $kv$, the screened one for a slower or static source, and on gravity's own levels $k = 0$,
where the two coincide with Newton (`TTLib.Chapters.Reading`). `COID-GRAV-2` adds the bound on a
massive graviton from gravitational waves, $m_g \le 1.27 \times 10^{-23}$ eV/$c^2$, which limits how large $k$
can be where gravity is measured. Labels: the physics `kernel-verified`; the reading
`open-hypothesis`.

## The Klein-Gordon equation and memory {#sec:bg-kg}

**The idea.** $(\partial_t^2/v^2 - \nabla^2 + k^2)\varphi = 0$ is the wave equation of a field with mass $k$:
waves with $\omega^2 = v^2(p^2 + k^2)$. In imaginary (Euclidean) time $\tau$ the same operator gives
correlations that fall off as $e^{-kv\tau}$.

**Worked through.** Put a plane wave $e^{i(px - \omega t)}$ into the equation and each derivative becomes a
factor: $-\omega^2/v^2 + p^2 + k^2 = 0$, so $\omega = v\sqrt{p^2 + k^2}$. Long waves ($p \ll k$) all oscillate at
nearly the same frequency $kv$; short ones ($p \gg k$) travel at speed $v$ as if the mass were not there. A pulse
made of many waves spreads, because its parts travel at the group velocity $d\omega/dp = v^2p/\omega$, less than
$v$. None of this fades: the equation conserves energy, and a mode once set ringing rings for ever. Add friction,
$\ddot\varphi + \gamma\dot\varphi + \omega_0^2\varphi = 0$ for a single mode of frequency $\omega_0$, and the mode rings
at $\omega_d = \sqrt{\omega_0^2 - \gamma^2/4}$ inside an envelope $e^{-\gamma t/2}$: its memory time is $2/\gamma$, set by the
friction alone. That is the reading the programme keeps for real time, and the next entry follows it to its three
regimes.

**In [T]-Theory.** The time-dependent master equation and its memory kernel {{Eq kernel-memory}},
$\tau_m = 1/kv$.

**The method's verdict.** `COID-KG-1`: exploratory, S1, two open assumptions. The Lean shows that the kernel
does not solve the real-time equation: it is the field's Euclidean correlation, right in imaginary time and
wrong when read as a memory in real time. Both readings are kept (decided 9 December 2026): as a memory in real
time the kernel is the damped equation's, a term $\gamma\partial_t\varphi$ added, whose solutions are proved to decay
as $e^{-\gamma t/2}$; whether the field is damped so is open. Labels: the findings `kernel-verified`; the memory
reading `open-hypothesis`. A warning for the student: a correlation that decays in imaginary time is not a
memory that fades in real time. The real-time equation without the damping term oscillates for ever; forgetting
needs the friction, not the rotation to imaginary time.

## Three ways back to rest: damping {#sec:bg-damping}

**The idea.** A system pushed from rest and pulled back by a restoring force returns in one of three ways
[@strogatz1994nonlinear]. Lightly damped, it overshoots and rings, swinging back and forth as the swings fade.
Heavily damped, it creeps back without crossing. Between them, critically damped, it returns as fast as it can
without overshooting: its response to a single push rises once and falls away. For a second-order equation the
three are told apart by its discriminant, negative for ringing.

**Worked through.** Write the equation as $\ddot x + \gamma\dot x + \omega_0^2 x = 0$ and try $x = e^{rt}$: then
$r^2 + \gamma r + \omega_0^2 = 0$, with roots $r = -\gamma/2 \pm \sqrt{\gamma^2/4 - \omega_0^2}$. If $\gamma < 2\omega_0$ the
square root is imaginary and the system rings; if $\gamma > 2\omega_0$ both roots are real and negative and it creeps,
its slow root near $-\omega_0^2/\gamma$ when the friction is heavy; at $\gamma = 2\omega_0$ the roots meet and the answer to a
single push is $x(t) = t\,e^{-\omega_0 t}$. That critically damped kernel is worth a moment, because the Social Science
volume uses it. It peaks at $t = 1/\omega_0$, and it is not symmetric: in units of $1/\omega_0$ it climbs from half its
peak to its peak in about 0.77 and falls back to half in about 1.68, so it falls a little more than twice as slowly
as it rises. A name's popularity that followed one such pulse would show exactly that lopsidedness; the record
shows less of it (below), which is how the volume learns that adoption is spread out in time.

**In [T]-Theory.** The books use all three. The Social Science volume reads a name's popularity as the critically
damped response to a pulse of adoption, and the library proves that such a kernel only rises before its peak and
only falls after it (`SocialScience.fashion-kernel-shape`). The Economics volume states Samuelson's
multiplier-accelerator, the oldest model of the business cycle as a ringing economy, and proves its condition for
ringing (`Economics.multiplier-accelerator-rings`); its registered test then found that American output growth
does not ring but fades, an overdamped valley (`Economics.b1-cycle-rings`, refuted).

**The method's verdict.** The three regimes are textbook dynamics, and the conditions the books use are proved
`kernel-verified`. Which regime a real system is in is an empirical question, asked case by case. Fashion's names fall more
slowly than they rise, the critically damped kernel's asymmetry (`SocialScience.f1-falls-slower`) `empirical-result`,
though by about half as much as a single pulse through the kernel would give, as if adoption were spread over years;
the economy's growth fades without ringing, as reported above.

## A fifth dimension: Kaluza and Klein {#sec:bg-kk}

**The idea.** A massless field in five dimensions, with one dimension curled into a small circle of radius
$R$, appears in four dimensions as a tower of fields with masses $n/R$ [@kaluza1921unitatsproblem;
@klein1926quantentheorie]. On an interval, the orbifold $S^1/\mathbb{Z}_2$, the same holds with a wall at each
end [@horava1996].

**Worked through.** Let the field depend on the four familiar coordinates $x$ and a fifth, $y$, a circle of
circumference $2\pi R$. Any function on a circle is a Fourier series, $\varphi(x, y) = \sum_n \varphi_n(x)\,e^{iny/R}$, and the
five-dimensional wave operator acting on the $n$-th term gives $\partial_y^2 \to -n^2/R^2$: a four-dimensional field
$\varphi_n$ with mass $|n|/R$ (in units where $\hbar = c = 1$). The $n = 0$ mode stays massless; it is the field the
four-dimensional world sees at low energy. The others form a tower whose spacing tells the circle's size: with
$\hbar c = 0.197$ eV µm, a circle of radius 10 µm puts the first heavy mode at about 0.02 eV. A circle that large
would also change Newton's law below about its own size, which is what torsion balances test, down to tens of
micrometres. On the interval $S^1/\mathbb Z_2$ only the cosine modes, or only the sine modes, survive, depending on
how a field behaves under the reflection $y \to -y$; a field that is even keeps its massless mode, an odd one loses
it, and that choice is the first of the two open assumptions below.

**In [T]-Theory.** The master equation's mass term $k$, with the limbic dimension D8 as the orbifold.

**Where it came up.** On 27 November 2026 the step from four dimensions to eight was asked about directly: [the extra
field as a witness of a fifth dimension, as Kaluza and Klein had it, good news or bad, bulk or brane]{.chat
ref="20261127_033130" p="26-28"}.

**The method's verdict.** `COID-KK-1`: exploratory, S1, two open assumptions: which fields cross the bulk and
which stay on the walls, and a radius below the torsion-balance bound. If the reduction is accepted, it is
the witness for the sign of $k^2$ above: one row's theorem closing another's open assumption. Label
`open-hypothesis`.

## The cosmological budget {#sec:bg-budget}

**The idea.** In Friedmann's cosmology the energy fractions add to one, $\Omega_\Lambda + \Omega_m + \Omega_r
+ \Omega_K = 1$. Planck 2018 measures $\Omega_\Lambda = 0.6847 \pm 0.0073$ [@planck2018cosmology].

**Worked through.** Friedmann's equation gives the expansion rate at every size $a$ of the universe (today $a = 1$):
$H^2 = H_0^2(\Omega_r a^{-4} + \Omega_m a^{-3} + \Omega_K a^{-2} + \Omega_\Lambda)$. Each term dilutes at its own rate, matter as the
volume grows and the cosmological constant not at all, so their shares change with time. Matter and $\Lambda$ were
equal when $a^3 = \Omega_m/\Omega_\Lambda$; with Planck's $\Omega_m \approx 0.315$ that is $a \approx 0.77$, a redshift of about
0.3, a few billion years ago. Whether the expansion speeds up is told by the deceleration parameter, which for a
flat universe of matter and $\Lambda$ is $q = \Omega_m/2 - \Omega_\Lambda$: about $-0.53$ today, accelerating, and positive in the
past when matter's share was larger. That is the arithmetic behind `COID-COSMO-3` below. If the fractions were
fixed at $3/11 + 1/22$ for matter and $7/11$ for $\Lambda$ at every epoch, $q$ would be $7/44 - 28/44 = -21/44$ for
ever, and the universe would never have decelerated, which the supernovae and the growth of structure say it
did.

**In [T]-Theory.** Dimension counting: $\Omega_\Lambda = 7/11$, $\Omega_c = 3/11$, $\Omega_b = 1/22$, read as the leading
order, the ideal value before its corrections, as Boyle's law is for a real gas. The Physics volume tests
(`Physics.p1-pact`) the shares against the newest data: the matter share $3/11 + 1/22 = 7/22$ agrees with ACT and Planck's
microwave background alone [@louis2025act], within 0.9σ, and misses once DESI's baryon acoustic oscillations are added
[@desi2025dr2], by 4.3σ (`Physics.p1-desi` refuted). $7/11$ misses $1 - \Omega_m$ in every dataset by 7σ or more
(`Physics.p2-desi` refuted), and $3/11$ and $1/22$ each miss the measured fractions by more than 5.5σ (`Physics.p3-dm`
refuted). A cosmological constant, $w = -1$, survives the programme's own 5σ falsifier against evolving dark energy
(`Physics.p4-falsifier`), but three of four DESI combinations prefer evolution beyond 3σ (`Physics.p4-evidence` refuted;
`Physics.sky`).

**The method's verdict.** `COID-COSMO-1`, read as exact, is falsified: $7/11 = 0.636$ lies 6.6σ below Planck,
7.1 per cent low, and the three fractions sum to $21/22$, a shortfall, not a fit; as the leading order it stands,
with its correction (the $G_2$ moduli) open. `COID-COSMO-2` pre-registers the flat closure, $\Omega_\Lambda = 15/22
= 0.682$, a reading proposed in the AI-assisted analysis, within 0.4σ of Planck; but a grid of 22nds comes that close to any value about 13 per cent of the
time, so the next surveys decide. `COID-COSMO-3`, the fractions fixed at every epoch, is falsified: it would
leave the universe no decelerating era. Labels: the arithmetic `kernel-verified`; the counting
`open-hypothesis`.

## Tunnelling: Gamow and WKB {#sec:bg-wkb}

**The idea.** A quantum particle crosses a barrier it could not cross classically, with probability $T
\approx \exp(-\tfrac{2}{\hbar}\int\sqrt{2m(V - E)}\,dx)$; Gamow used it to explain alpha decay
[@gamow1928quantentheorie].

**Worked through.** For a flat barrier of height $V_0$ above the particle's energy and width $a$ the integral is
simple, and $T \approx e^{-2\kappa a}$ with $\kappa = \sqrt{2m(V_0 - E)}/\hbar$. For an electron 1 eV below the top,
$\kappa \approx 5.1 \times 10^9$ per metre: through 1 nm it gets through about four times in a hundred thousand, through
2 nm about once in a billion. Doubling the width squares the suppression; that exponential sensitivity is what
the scanning tunnelling microscope reads as height. For the limbic double well $V = W(x^2 - 1)^2$, with $m = \hbar = 1$
and the energy at a well's floor, the barrier runs from $x = -1$ to $x = 1$ and the exponent is
$\int_{-1}^{1}\sqrt{2W}\,(1 - x^2)\,dx = \tfrac43\sqrt{2W}$, so $T \approx \exp(-\tfrac83\sqrt{2W})$: about 0.02 for $W = 1$ and
about $5 \times 10^{-4}$ for $W = 4$. The approximation is good only when the exponent is large, so the second
figure is more trustworthy than the first.

**In [T]-Theory.** Tunnelling between the wells of the limbic double well $V = W(x^2 - 1)^2$, and the
QUANT-EXP-1 simulation.

**The method's verdict.** `COID-WKB-1`: exploratory, S1, three open assumptions: units with $m = \hbar = 1$
and the energy at the well's bottom (both assumed, as in the standard calculation), and $e^{-2S}$ called an
amplitude, which is a probability ($|e^{-S}|^2$): a word now corrected (`wkbProbability`, ISS-130). Label
`open-hypothesis`.

## Quantum annealing {#sec:bg-anneal}

**The idea.** Quantum annealing searches for the lowest valley of a landscape by starting in a simple quantum state and
slowly changing the system's energy towards the landscape of interest; if the change is slow enough, the system stays
in its lowest state throughout and ends in the landscape's lowest valley [@farhi2002quantum]. How slow is slow enough
depends on the smallest gap between the lowest state and the next, which can shrink fast as problems grow
[@childs2008stability].

**Worked through.** Compare it with a cold classical search that starts at random and rolls downhill. On a landscape
with one deep valley and a few shallow ones, the classical search finds the deep valley whenever it starts in its
catchment. The anneal can in principle tunnel out of a shallow valley that would trap the classical search, but only
if it runs slowly enough for the gap; run too fast, it ends in an excited state, often a shallow valley. The fair test
compares both on the same landscapes as their size grows.

**In [T]-Theory.** The quantum paper claimed the anneal reaches valleys a classical dynamics cannot. The Physics volume
registered the scaling test on random Hopfield landscapes of six to ten modes, and both predictions failed: the
classical runs found the ground state more often on every landscape, the anneal's advantage negative at every size with
no trend towards zero (`Physics.f1-scaling`, `Physics.f2-ten`).

**The method's verdict.** Quantum annealing is an established method whose advantage is problem-dependent and debated
`sourced`; here, at these sizes and this duration, it lost `simulated`.

## Escape over a barrier: Kramers {#sec:bg-kramers}

**The idea.** A particle pushed about by noise of strength $D$ escapes over a barrier of height $W$ at a
rate proportional to $e^{-W/D}$, with a prefactor that depends on the friction $\gamma$ [@kramers1940;
@hanggi1990reaction].

**Worked through.** In the high-friction limit Kramers' rate is $r = \dfrac{\omega_a\omega_b}{2\pi\gamma}\,e^{-W/D}$, where
$\omega_a^2$ is the curvature of the potential at the well's floor and $\omega_b^2$ its curvature, turned upside down, at the
barrier's top (mass set to one). For the double well of the last entry, $V'' = W(12x^2 - 4)$, so $\omega_a = \sqrt{8W}$ at
$x = \pm1$ and $\omega_b = 2\sqrt W$ at $x = 0$, and $r = \dfrac{2\sqrt2\,W}{\pi\gamma}\,e^{-W/D}$. The mean time spent in a well is
$1/r$. The exponential dominates: halving the noise when the barrier stands at five times it, from $W/D = 5$ to
$10$, multiplies the dwell time by $e^5$, about 150. Friction enters only the prefactor, and it lengthens the dwell
in proportion. Where noise is classical and the barrier is high, escape is this thermal hop over the top, not
the tunnelling through it of the last entry; which of the two a model invokes is a choice the papers have to
state.

**In [T]-Theory.** The persistence of a trauma state: a state held in a deep well.

**Where it came up.** In August 2026 a trigger was read as [the chemicals, then freeze: a strong attractor that needs
tunnelling to escape, and a large shot of adrenaline as one route out]{.chat ref="20260805_170944"
p="7-13,21-27,43-45"}, and in June [a focused paper on tunnelling, the Cookie Monster through the barrier]{.chat
ref="20260605_204722" p="290,303-311"} was proposed. Whether escape is a hop over the barrier or a tunnel through it
was not separated then; this entry and the last separate it.

**The method's verdict.** `COID-KRAMERS-1`: exploratory, S1, three open assumptions: $\gamma = 1$ (the
summary sheet's formula omits it), $W \gg D$, and that a clinical state is a coordinate in such a well,
which is interpretive. Label `open-hypothesis`.

## A landscape that cools: Landau, Kibble and Zurek {#sec:bg-landau}

**The idea.** Near a phase transition a system's state can be described by one quantity, its order parameter
$\phi$, and its free energy by a landscape in $\phi$: Landau's $V(\phi) = \phi^4/4 - a\phi^2/2$, with $a$ rising as the
temperature falls through the critical point [@landau1937theory]. Above it there is one valley; below it, two. A
system that cools through the transition must choose a valley, and where distant regions choose differently and
meet, the seams cannot relax away. Kibble saw that the early universe would be left with such defects
[@kibble1976topology]; Zurek showed how many, from how fast the cooling crosses the critical point
[@zurek1985cosmological].

**Worked through.** The slope $\phi^3 - a\phi$ vanishes at $\phi = 0$ and, once $a > 0$, at $\phi = \pm\sqrt a$. There
$V = -a^2/4$, so the ridge between the two valleys stands $a^2/4$ above their floors: at $a = 2$ the floors are at
$\pm1.41$ and the ridge one unit up. Tilt the landscape by adding $-h\phi$ and the two valleys survive together only
while $|h|$ is less than $2(a/3)^{3/2}$; at $a = 1$ that is 0.385, the fold of the groups chapter. Inside that
window the state depends on the way it came: raised from the left it stays left until the left valley vanishes,
lowered from the right it stays right. Zurek's argument is a race between the system's own relaxation, which slows
as the transition approaches, and the cooling: the system falls out of step at a time set by the cooling rate, and
the regions that froze independently by then set the spacing of the defects. Cool faster and the seams lie closer.

**In [T]-Theory.** The Astrophysics and Cosmology volume reads the early universe and the clinical landscapes as
one model cooled: cooling makes one valley two, a tilt opens a window of two states, and noise sets how long a
state is remembered, each proved in the library (`AstrophysicsCosmology.cooled-onset`,
`AstrophysicsCosmology.cooled-window`, `AstrophysicsCosmology.cooled-memory`). The Soma Machine's condition
dials turn this model's knobs: temperature for ADHD and autism, a barrier's depth for C-PTSD.

**Where it came up.** On 15 December 2026 the Soma Machine's time slider was to hold [the first second of the
universe]{.chat ref="20261127_033130" p="937-938"}, and the author asked how the ADHD, C-PTSD and autism sliders
would work [at the first second and around two black holes, and what physical model that needs]{.chat
ref="20261127_033130" p="942-945"}: the question this model answers.

**The method's verdict.** Landau's theory and the Kibble–Zurek mechanism are established physics, the latter
confirmed in laboratory systems `sourced`. The landscape's properties are proved `kernel-verified`. That the
conditions are temperatures and depths in such a landscape is the programme's reading, tested in the clinical
volumes and so far failing more often than it holds `open-hypothesis`.

## Near a critical point: exponents {#sec:bg-critical}

**The idea.** As a system approaches a continuous transition, the distance over which its parts are correlated grows
without limit, and so does the time it takes to settle. Both grow as powers of the distance from the critical point,
with exponents that depend only on broad features, dimension and symmetry, not on the details: the universality
that lets magnets and fluids share them [@stanley1971phase]. The dynamic exponent says how the settling time grows
with the correlation length [@hohenberg1977dynamic].

**Worked through.** For a field whose squared mass is $k^2 - \kappa W$, with $\kappa$ a coupling and $W$ its strength, the
mass vanishes at $\kappa_c = k^2/W$, and below it the squared mass is $W(\kappa_c - \kappa)$, falling linearly. The
correlation length is one over the mass, so it grows as $(\kappa_c - \kappa)^{-1/2}$: the exponent $\nu = 1/2$ of mean
field theory. With damping, the memory time is the damping over the squared mass, so it grows as $(\kappa_c - \kappa)^{-1}$:
halve the distance to the critical point and the correlation length rises by $\sqrt2$ while the memory doubles.
Real systems in three dimensions have slightly different exponents, $\nu$ near 0.63 for the Ising class, because
fluctuations matter there; the mean-field values are the starting point.

**In [T]-Theory.** The Physics volume proves both laws for the master equation (`Physics.critical-gap`,
`Physics.critical-memory`): the programme's field is a mean-field theory near its critical coupling.

**The method's verdict.** Critical exponents and universality are established `sourced`; the mean-field laws are
proved `kernel-verified`; whether any real system of the programme's sits near such a point is open
`open-hypothesis`.

## Collapse and self-excitation: Jeans and Van der Pol {#sec:bg-jeans}

**The idea.** A damped mode obeys $s^2 + \gamma s + \kappa = 0$, with stiffness $\kappa$ and damping $\gamma$. While both are
positive it settles. It can lose that in exactly two ways. If the stiffness turns negative, a root becomes real
and positive and the mode grows without swinging: collapse. Jeans found this in a gas cloud in 1902, where pressure
resists a compression more the shorter it is and gravity reinforces it equally at every length
[@jeans1902stability]. If instead the damping turns negative, the mode swings ever wider: a self-sustaining cycle,
which Van der Pol described in valve circuits and the heart [@vanderpol1926relaxation].

**Worked through.** For a compression of wavenumber $k$ in gas of sound speed $c$ and density $\rho$, $\kappa = c^2k^2 -
4\pi G\rho$, negative for wavelengths longer than Jeans' length $\lambda_J = \sqrt{\pi c^2/G\rho}$. In the cold cores of
molecular clouds, at about ten kelvin and ten thousand molecules per cubic centimetre, that is about a fifth of a
parsec and a few solar masses: the scale at which stars form. A self-exciting cycle needs something to stop its
growth, a valve that works less well as the swing grows; on average over each cycle its amplitude then obeys
$\dot A = (\mu/2)A(1 - A^2/4)$, which has a repelling rest at $A = 0$ and an attracting cycle at $A = 2$. Start it with a
tremor or with a shove and it ends at the same size, which is why a Cepheid's swing is the star's own and not a
memory of how it began.

**In [T]-Theory.** The Astrophysics and Cosmology volume proves both crossings (`AstrophysicsCosmology.pole-stiffness`,
`AstrophysicsCosmology.pole-damping`) and Van der Pol's two rests (`AstrophysicsCosmology.pole-saturates`), and
reads the damped mode's three regimes, settling, collapse and the
self-sustaining cycle, at every level; the Sun's cycle, tested, sits between a bell struck by noise and a clock
(`AstrophysicsCosmology.su1-not-noise-driven`).

**The method's verdict.** Jeans' criterion and Van der Pol's oscillator are textbook `sourced`; the library's
versions are proved `kernel-verified`. That a person's or a group's swing is such a cycle is a hypothesis with a
signature, a size that comes back to the same value whatever started it `open-hypothesis`.

## Rotation curves and Tully and Fisher {#sec:bg-tully}

**The idea.** The outer stars of spiral galaxies orbit faster than their visible matter can hold them. Tully and
Fisher found that a spiral's luminosity rises steeply with its rotation speed [@tully1977new]; counted in stars and
gas, its mass rises as the fourth power of the speed of its flat outer rotation. Across many galaxies the observed
acceleration at each radius follows the acceleration the visible matter would give by a single curve, with one scale
of about $1.2 \times 10^{-10}$ m/s² [@mcgaugh2016radial]. Dark matter halos and modified dynamics both aim to explain
it.

**Worked through.** Far below the scale, modified dynamics replaces Newton's acceleration $g_N$ with $\sqrt{g_N g_\dagger}$. A
star in a circular orbit needs $V^2/r$; with $g_N = GM/r^2$ the radius cancels and $V^4 = GMg_\dagger$: the flat speed
depends on the mass alone, as the fourth power, with nothing to fit once $g_\dagger$ is fixed. Milgrom noticed that $g_\dagger$
is close to $cH_0/2\pi$, about $1.04 \times 10^{-10}$ m/s², the speed of light times the Hubble rate over $2\pi$.

**In [T]-Theory.** The programme fixed the scale in advance at $cH_0/2\pi$, the dial's top rate, and tested it blind
on galaxies: it described the radial acceleration relation as well as the fitted scale, failed on clusters by nearly
a factor of two, and failed as a law for every galaxy's flat speed, where the fastest galaxies hold more speed than
the deep limit gives (`AstrophysicsCosmology.t1-btfr-slope`, `AstrophysicsCosmology.t2-btfr-scale`). The Astrophysics
volume tests (`AstrophysicsCosmology.s2-scale-describes`) the scale on SPARC's {{Val AstrophysicsCosmology.sparc-points}} points in 147 galaxies
[@lelli2016sparc]: it describes {{Val AstrophysicsCosmology.sparc-hubble-pct}} per cent within 0.15 dex, where Newton on the visible matter alone describes {{Val AstrophysicsCosmology.sparc-newton-pct}}
(`AstrophysicsCosmology.s1-newton-fails`), and does as well as the published fitted scale
(`AstrophysicsCosmology.s3-programme-scale`). The Astrophysics volume tests (`AstrophysicsCosmology.c1-halo-describes`) the
rival plug, a cold dark matter halo with no freedom per galaxy [@moster2013galactic; @dutton2014cold]: it describes {{Val AstrophysicsCosmology.plugc-pct}}
per cent, within five points of the scale (`AstrophysicsCosmology.c2-halo-matches-scale`): both plugs work, and the data do
not choose. An oscillating field's cored halo [@schive2014cosmic] fixes no mass (`AstrophysicsCosmology.f0-cores-fix-mass`
refuted): trained on half the galaxies, its best mass is the grid's heaviest, where the cores vanish and it becomes the
cold halo (`AstrophysicsCosmology.f2-cored-matches-cdm`). On ten relaxed clusters [@vikhlinin2006chandra] the scale
describes none, short by a factor of about 1.75 (`AstrophysicsCosmology.x1-scale-clusters` refuted), while the cosmic
baryon fraction describes eight (`AstrophysicsCosmology.x2-baryon-fraction`): on clusters the plugs part company
(`AstrophysicsCosmology.x3-plugs-part`).

**Where it came up.** On 15 December 2026 the author asked for [the dial's proper fix with SPARC's rotation curves,
and both plugs as functions in Lean, the data choosing]{.chat ref="20261127_033130" p="913-915"}.

**The method's verdict.** The relations are established data `sourced`. The programme's results are
`empirical-result`, mixed: a regularity of galaxies, not a law of gravity, and not a replacement for dark matter.

## The galaxy's low hum: pulsar timing arrays {#sec:bg-pta}

**The idea.** Pulsars are clocks accurate to a fraction of a microsecond over years. A gravitational wave passing between
Earth and a pulsar stretches the path and shifts the ticks' arrival, and waves of periods of years, from pairs of
supermassive black holes spiralling together across the universe, shift every pulsar's ticks in a correlated way. In
2023 three arrays reported evidence for that background [@agazie2023nanograv; @epta2023second; @reardon2023search]. Its
spectrum's slope says what makes it.

**Worked through.** Binaries on circular orbits that lose energy only to gravitational radiation give a characteristic
strain falling as $f^{-2/3}$; in the timing residuals' power that is a spectral index $\gamma = 13/3 \approx 4.33$. A
flatter spectrum, a smaller $\gamma$, means the binaries lose energy to something else too, stars and gas near the galaxy
centres, which hurries the widest orbits, or that some of the signal is not binaries at all. Each array reports a
credible interval for $\gamma$: does 13/3 lie inside it?

**In [T]-Theory.** The Astrophysics volume tests (`AstrophysicsCosmology.g1-binary-slope`) the binary slope against the
three arrays, and it fails: 13/3 lies within PPTA's interval only, not NANOGrav's or EPTA's, both below it
(`AstrophysicsCosmology.g-only-ppta`). All three arrays' median indices lie between 2 and 5, a steep red spectrum
(`AstrophysicsCosmology.g2-steep-red`).

**The method's verdict.** The arrays' results are `sourced`; the verdict is `empirical-result`: radiation-driven circular
binaries alone are not favoured by two of the three arrays.

## A star's ringing: asteroseismology {#sec:bg-seismo}

**The idea.** Convection near a star's surface shakes the whole star, and the star answers in sound waves trapped
between core and surface. In a red giant's power spectrum the modes form a comb of peaks spaced $\Delta\nu$ apart under
a hump centred on $\nu_{\max}$. The spacing is the inverse of the time sound takes to cross the star and back, and
scales with the square root of its mean density; the hump's centre is set by the surface. Kepler measured both for
thousands of red giants [@yu2018asteroseismology].

**Worked through.** Each peak is a mode driven by noise, and its width at half height is its damping rate exactly: a
well-damped mode is broad and low, a lightly damped one narrow and tall. A giant with $\nu_{\max}$ ten spacings above
the comb's start has about ten harmonics under its hump. The number of teeth under the hump, $\nu_{\max}/\Delta\nu$, and
the hump's width relative to its centre are pure numbers, the shape; $\nu_{\max}$ itself is the star's rate.

**In [T]-Theory.** The Astrophysics and Cosmology volume reads a star as a noisy cavity and registered a test of
shape against rate on Kepler's red giants. Over the middle ninety per cent of nearly sixteen thousand stars the
rate spreads elevenfold and the harmonics' count less than twofold; the hump's relative width drifts a little more
than the registered band allowed (`AstrophysicsCosmology.sc1-shape-against-rate`,
`AstrophysicsCosmology.sc3-envelope-shape`).

**The method's verdict.** Asteroseismology is established `sourced`. Two of the three registered tests held and the
third failed narrowly `empirical-result`: the shape is not fixed, but it drifts slowly while the rate ranges widely.

## A black hole's ringing {#sec:bg-ringdown}

**The idea.** When two black holes merge, the single black hole they form settles by ringing: its gravitational waves
fade as damped sinusoids, the quasinormal modes, whose frequencies and damping depend only on the remnant's mass and
spin [@berti2009quasinormal]. LIGO's first detection showed such a ringdown [@abbott2016gw].

**Worked through.** The dominant mode's frequency scales as one over the mass, and its quality factor, the number of
cycles the ringing lasts, depends on spin alone: about 2.1 for a black hole that does not spin and about 3.3 at a spin
of 0.7. A remnant of some sixty Suns spinning at 0.7 rings at roughly 250 to 300 hertz for three or so cycles. Frequency
is the rate, set by the mass; quality factor is the shape, set by the spin: the cleanest case of shape and rate the
book has.

**In [T]-Theory.** The Astrophysics and Cosmology volume registered that Kerr's quality factor would lie within the
measured bounds in nine of ten fitted ringdowns, and that every median quality factor would lie between two and five.
On the five usable ringdowns, four hold Kerr's value (`AstrophysicsCosmology.ringdown-four-of-five`), so both
registered tests failed as worded (`AstrophysicsCosmology.r1-kerr-shape`, `AstrophysicsCosmology.r2-shape-and-rate`).

**The method's verdict.** Quasinormal modes are established general relativity `sourced`; the tests failed on few and
noisy ringdowns `empirical-result`.

## Pulsar glitches {#sec:bg-glitch}

**The idea.** A pulsar spins down steadily, then occasionally speeds up abruptly: a glitch. The leading account is a
superfluid inside the star whose vortices stay pinned while the crust slows, store angular momentum, and release it in a
sudden unpinning [@anderson1975pulsar]. The Jodrell Bank catalogue records hundreds of glitches across many pulsars
[@espinoza2011study].

**Worked through.** The Vela pulsar glitches every two or three years, its rotation jumping by about a millionth. If
glitches release stored stress, a large release should leave longer to wait before the next, while the wait before a
glitch should say little about its size; and pulsars that spin down faster, loading the reservoir faster, should glitch
more often. Each of these is a rank comparison a catalogue can make.

**In [T]-Theory.** The volume registered four tests and all held: most pulsars have a typical glitch size
(`AstrophysicsCosmology.gl1-typical-size`); size sets the wait after (`AstrophysicsCosmology.gl2-release-sets-wait`); the
spin-down drive sets the rate (`AstrophysicsCosmology.gl3-drive-sets-rate`); and size does not follow the wait before,
the control (`AstrophysicsCosmology.gl4-not-the-wait-before`).

**The method's verdict.** The superfluid picture is the standard account `sourced`; the tests held `empirical-result`.

## Tides round an orbit {#sec:bg-tides}

**The idea.** A planet close to its star is squeezed by tides, and the friction of that squeezing damps its orbit's
eccentricity, making it round [@goldreich1966q; @hut1981tidal]. The damping time grows steeply with the orbit's period,
so close planets should be circular and distant ones keep the eccentricity they formed with.

**Worked through.** In the standard estimate the circularisation time grows as the period to the power thirteen
thirds: double the period and the time grows more than twentyfold. A planet on a three-day orbit can be rounded within the
star's life; one on a thirty-day orbit cannot. The fraction of circular orbits should therefore fall band by band as
the period grows.

**In [T]-Theory.** The volume registered three tests on giant planets from the exoplanet archive. The circular share
falls band by band (`AstrophysicsCosmology.td3-shape-in-period`), and most planets from ten to a hundred days are not
circular (`AstrophysicsCosmology.td2-far-eccentric`); under three days {{Val AstrophysicsCosmology.tides-short-circ}} of {{Val AstrophysicsCosmology.tides-short-n}} are circular, one short of the three
quarters registered (`AstrophysicsCosmology.td1-close-circular`). A registered check, counting the fits whose
eccentricity was fixed at zero, gives {{Val AstrophysicsCosmology.tides-fixed-short-pct | form=word}} per cent (`AstrophysicsCosmology.td4-close-circular-with-fixed`): the miss
was the selection.

**The method's verdict.** Tidal circularisation is established `sourced`; two tests held and one failed by a single
planet `empirical-result`.

## Mass and energy: Einstein, 1905 {#sec:bg-einstein}

**The idea.** A body that emits light of energy $L$ loses mass $L/c^2$ [@einstein1905inertia], confirmed to
four parts in $10^7$ [@rainville2005direct].

**Worked through.** The argument fits on a page. A body at rest emits two equal pulses of light in opposite
directions, carrying energy $L$ between them; it does not move, and its energy falls by $L$. Seen from a frame in
which the body moves at speed $v$, the two pulses are Doppler-shifted, one up and one down, and together carry
$L/\sqrt{1 - v^2/c^2}$, more than $L$. The body's speed has not changed, so the extra must come from its kinetic
energy, which therefore falls by $L(1/\sqrt{1 - v^2/c^2} - 1) \approx \tfrac12 (L/c^2)v^2$ at low speed. A kinetic energy
$\tfrac12 mv^2$ that falls by $\tfrac12(L/c^2)v^2$ at the same speed means the mass fell by $L/c^2$. The step critics
questioned is the one that equates the difference of the body's energies in the two frames with its kinetic
energy, up to a constant. The scale of the result is everyday astronomy: the Sun radiates $3.8 \times 10^{26}$ W and
so loses about four million tonnes of mass every second.

**In [T]-Theory.** The compiler's calibration: before it was pointed at the theory, it was given Einstein's
argument, and it found the result and the lemma his first proof left unstated (the course, chapter 15).

**Where it came up.** On 26 November 2026: [the 1905 and 1907 papers, the first proof and the circularity Planck
caught]{.chat ref="20261126_140957" p="8-9"}, and the proposal to [give the system Einstein's work before the result
and see whether it predicts it]{.chat ref="20261126_140957" p="15-18"}.

**The method's verdict.** `COID-EINSTEIN-1905`: validated, scope S3, every assumption witnessed. Label
`kernel-verified` for the derivation, `empirical-result` for the measurement.

**Where it was discussed.** The conversations' threads on these ideas, as the record has them now:

::: {.chronicle topic="Physics,Einstein,EinsteinBacktest,Equations" flat="true"}
:::

# Mind, body and the clinic

The clinical and psychological ideas the theory reads in field terms: trauma and its persistence, attunement, autism and ADHD, Gestalt therapy, the emotions of music (BRECVEMA), and the uses in teaching. Models and readings, not medical advice: every entry carries its evidence label.

## Locking: Adler {#sec:bg-adler}

**The idea.** Two oscillators with frequencies $\Delta\omega$ apart lock when their coupling $K$ is strong
enough: Adler's equation $\dot\varphi = \Delta\omega - K\sin\varphi$ has a fixed point when $|\Delta\omega|
< K$ [@adler1946locking].

**Worked through.** Where $\sin\varphi = \Delta\omega/K$ the phase difference stops changing: the two have locked, at a
fixed lag. Of the two solutions the stable one is where $\cos\varphi > 0$, so a pair whose frequencies differ by half the
coupling locks with one trailing the other by 30 degrees. Push the difference past the coupling and the lock breaks:
the phase now slips through a full turn again and again, lingering near where the lock used to be and rushing
through the rest, once every $2\pi/\sqrt{\Delta\omega^2 - K^2}$. Just past the edge the slips are rare and slow, which is
how locking announces that it is about to fail; at a difference of $1.25K$ a slip comes every $8.4/K$.

**In [T]-Theory.** Rapport as frequency locking between two people's rhythms.

**The method's verdict.** `COID-ADLER-1`: exploratory, S1, two open assumptions: that rapport is a phase
difference between two people's rhythms, and that $K$ grows with the coupling the theory names. Label
`open-hypothesis`; not medical advice.

## The brain's electromagnetic field: CEMI {#sec:bg-cemi}

**The idea.** Johnjoe McFadden's conscious electromagnetic information (CEMI) field theory proposes that
consciousness is not in the firing of neurons alone but in the electromagnetic field their synchronous firing
makes, which integrates information across the brain and can act back on it [@mcfadden2002a; @mcfadden2002b]. It is
a minority view in consciousness science, argued from the physics of the brain's field and from synchrony's role in
awareness.

**In [T]-Theory.** The author brought it into the programme early, [pasting McFadden's own account of the theory into
a conversation in June 2026]{.chat ref="20260605_204722" p="72"}: a field theory of consciousness already exists at
the brain's level, and the programme reads it as the brain's level of its own field, the place where a field with an
intrinsic side would be felt.

**The method's verdict.** CEMI is a published, contested theory `sourced`. That it is the Universal Somatic Field at
the brain's level is the programme's `interpretive`.

## Dwell times and the clinical operators {#sec:bg-dwell}

**The idea.** With noise $D = 1/\beta$, the time spent in a well of depth $W$ grows as $e^{\beta W}$
(Arrhenius and Kramers; see the entry on Kramers in the physics chapter): colder means longer in the same well, not a deeper one.

**Worked through.** The dwell time depends on depth and temperature only through their product $\beta W$. A well of
depth 2.5 at $\beta = 2$ and a well of depth 5 at $\beta = 1$ hold a state for the same time; double either, to $\beta W =
10$, and the stay lengthens by $e^5$, about 150 times. So a measured dwell time cannot say whether a person's
landscape is colder or deeper: the two readings predict the same number. Telling them apart needs a second
measurement that depends on one and not the other, such as how sharply the state responds to a small push, which
depends on the curvature of the well and not on the temperature. That is the gap behind the second open assumption
below.

**In [T]-Theory.** The summary sheet's clinical operators: autism with C-PTSD as "high $\beta$, deeper wells",
ADHD as a flat landscape at high temperature.

**The method's verdict.** `COID-CLIN-1`: exploratory, S1, two open assumptions: the readings themselves
(interpretive), and "deeper wells", which the formula does not give (a higher $\beta$ lengthens the stay in a
well of the same depth). A model and a reading, not medical advice. Label `interpretive`.

## Freeze, and the paralysis that is not freeze {#sec:bg-freeze}

**The idea.** Faced with threat, mammals move through a sequence of defence states: alert, then fight or flight, then
freezing, and at the extreme a collapsed immobility; Kozlowska and colleagues set out this defence cascade and its
clinical faces [@kozlowska2015fear]. Freezing is an active state, braced and watchful, not the absence of action.

**Worked through.** Two landscapes can both hold a person still. A plateau, flat and wide, has no barrier: a state on it
wanders by noise and leaves in a time that grows with the plateau's width squared over the noise, and a small steady
push shortens that to the width over the push. A well has a barrier: the state leaves at Kramers' rate, exponentially
slowly, and a small push hardly helps, while lowering the barrier helps enormously. The two kinds of stillness call
for different help: company that nudges for the first, safety that lowers the barrier for the second.

**In [T]-Theory.** The Clinical Psychology volume ran both landscapes in simulation and registered four tests, all of
which held: a plateau is left by diffusion alone (`ClinicalPsychology.ep1-plateau-diffuses`); a small constant push,
the body double, cuts the time to leave it by {{Val ClinicalPsychology.paralysis-push-factor}} times (`ClinicalPsychology.ep2-push-frees-paralysis`); the same push
leaves a well {{Val ClinicalPsychology.paralysis-well-times}} times slower than the plateau (`ClinicalPsychology.ep3-push-leaves-freeze`); and halving the well's
barrier, safety, frees it {{Val ClinicalPsychology.paralysis-safety-factor}} times faster against the push's {{Val ClinicalPsychology.paralysis-well-push-factor}} (`ClinicalPsychology.ep4-freeze-needs-safety`).

**Where it came up.** In June 2026: [executive paralysis beside fight, flight and freeze, waiting for someone to
push]{.chat ref="20260614_191425" p="1-7"}.

**The method's verdict.** The defence cascade is a clinical framework `sourced`; the tests are of the model in
simulation `simulated`. Not clinical advice.

## The mask: camouflaging {#sec:bg-masking}

**The idea.** Many autistic people camouflage: they suppress or compensate for autistic traits to fit in socially, at a
cost to their wellbeing that grows the longer it goes on [@hull2017camouflaging].

**Worked through.** Model the mask as a force holding a person's state away from its home valley. Held briefly, the
state springs back once the force is removed. Held long, the landscape itself adapts: a new valley forms where the mask
held the state, and removing the force no longer brings it home. A learned mask is then a second home, and the question
is whether it is cheaper to hold than the first mask was.

**In [T]-Theory.** The Clinical Psychology volume registered three tests of this model in simulation. After a short mask
nearly every run returns home (`ClinicalPsychology.mk1-short-mask-returns`); after a long one none does
(`ClinicalPsychology.mk2-long-mask-stays`); and the learned mask is not cheaper to hold, the home valley still pulling
as hard as before (`ClinicalPsychology.mk3-habit-not-cheaper`): the cost persists after the habit forms.

**The method's verdict.** Camouflaging and its costs are documented `sourced`; the model's tests are `simulated`. Not
clinical advice.

## Starting: dopamine's tilt {#sec:bg-starting}

**The idea.** Reaction times in ADHD vary more than in typical development, and much of the excess lies in an
occasional very slow response: in the ex-Gaussian description, a Gaussian core plus an exponential tail whose length
$\tau$ is larger. Stimulant medication, which raises dopamine's signal, shortens that tail in placebo-controlled
trials [@epstein2011effects].

**Worked through.** Read a decision as an escape from a resting valley towards one of several actions. Heat, noise in
the system, speeds every escape and scatters them over the wrong exits too; a tilt towards the chosen action, which
is what dopamine's gain would add, speeds the right escape and raises its share. A system short of tilt but not of
heat would start late and wander: a long tail and more wrong presses. That is a prediction a reaction-time record can
test.

**In [T]-Theory.** The Psychiatry and Neurodevelopment volume proves the tilt's two effects (`PsychiatryASD.tilt-directs`)
and registered the prediction on an open dataset of go trials. All three tests failed: the ADHD group's tail was not
longer (`PsychiatryASD.s1-adhd-tail`), not larger relative to the centre (`PsychiatryASD.s2-adhd-tail-share`), and its
wrong-direction presses were not more frequent (`PsychiatryASD.s3-adhd-wrong-direction`); whether the group was
medicated was not recorded.

**The method's verdict.** The longer tail in ADHD and its response to stimulants are published findings `sourced`; the
tilt is proved `kernel-verified`; on this dataset the predictions failed `empirical-result`. Not clinical advice.

## Memories as valleys: Hopfield networks {#sec:bg-hopfield}

**The idea.** Hopfield showed that a network of on-off units with symmetric connections has an energy, $E = -\tfrac12
\sum_{ij} w_{ij}s_is_j - \sum_i b_is_i$, that each unit's update can only lower; the network therefore runs downhill and
stops in a valley, and stored patterns can be made the valleys [@hopfield1982]. Given part of a pattern, it completes
the rest: memory addressed by content. The modern version, with an exponential energy, stores vastly more patterns,
and its update is the attention of today's language models [@ramsauer2020hopfield].

**Worked through.** Store a pattern $\xi$ of $\pm1$ values with Hebb's rule, $w_{ij} = \xi_i\xi_j/N$. Start the network
with a quarter of its units flipped: each unit then feels a field pulling it towards $\xi$, the flipped ones turn back,
and the energy falls until the pattern is whole. Store more patterns by summing their rules and they begin to
interfere; the classical network recalls reliably up to about $0.14N$ random patterns before recall collapses into
mixtures. Raise a temperature and the units flip at random: the network then wanders between valleys at a rate set
by their depth, the dwell time of the entry above.

**In [T]-Theory.** The programme's landscapes are Hopfield energies with a field added; the books use the energy as
the shared currency of attractors, and the Neuroscience volume states the modern network's link to attention
(`Neuroscience.modern-hopfield-networks-connect`). The library proves that, for a linear Gaussian model, Friston's
variational free energy is a Hopfield energy plus a constant (`FreeEnergy.hopfield`), the bridge of the next
entry. The Computer Science volume tested the programme's own network against the modern one: calm, it retrieves
exactly as the modern network does (`ComputerScience.f2-correspondence`); the limbic heat never helps retrieval, so
the early claim that it supersedes the modern network failed (`ComputerScience.f1-fmhn-supersedes`); and at very
high load neither retrieves at all (`ComputerScience.f3-modern-beats-classical-high-load`).

**Where it came up.** The chats set the bar in June 2026: [a better model than Hopfield's of 2016, with M-theory,
field theory and Green's functions proved in Lean]{.chat ref="20260613_155133" p="7-18"}. In July a first test was
proposed, [Hopfield's learning time against the limbic shortcut]{.chat ref="20260716_203112" p="10-11"}, and in
October the network was given [a matrix that is a three-dimensional quantum field]{.chat ref="20261027_203739"
p="2-7"}.

**The method's verdict.** Hopfield's networks are established `sourced`; the identities are proved `kernel-verified`;
that a mind's states are such valleys is the programme's working picture `interpretive`.

## Excitation and inhibition {#sec:bg-ei}

**The idea.** Cortex balances excitatory neurons, which make their targets fire, against inhibitory ones, which hold
them back. Wilson and Cowan's equations for the two populations show how that balance sets whether activity dies away,
settles, or oscillates [@wilson1972excitatory]; a common view is that inhibition sharpens what the network stores, so
that memories stay distinct.

**Worked through.** Turn inhibition down and an excitatory population's activity spreads: in a memory network that
widens each memory's valley, so a cue far from a stored pattern can still fall into it, and recall rises, until the
valleys run together and every cue falls into the same one. Turn it up and the valleys narrow, recall falls, and the
network's rhythms, which come from the loop between the two populations, change too. A working range would be a level
of inhibition at which the network both recalls and keeps its rhythms.

**In [T]-Theory.** The Neuroscience volume's working model registered both predictions. Weaker inhibition never lowered
recall, but never brought it near the registered 90 of 100 either (`WorkingModel.ei-v1-inhibition-narrows`), and no
level of inhibition both recalled and kept the rhythms (`WorkingModel.ei-v2-window`): inhibition is not what keeps
this model's valleys narrow.

**The method's verdict.** The Wilson–Cowan picture is standard `sourced`; the model's tests failed `simulated`.

## Prediction and surprise: the free-energy principle {#sec:bg-friston}

**The idea.** Friston's free-energy principle says that a brain, or any system that keeps itself apart from its
surroundings, acts and perceives so as to keep down a bound on its surprise, the variational free energy of a model
of its world [@friston2010free]. Perception updates the model's guesses; action changes the world to fit them.

**Worked through.** For the simplest model, a hidden cause $\mu$ with a Gaussian prior and an observation $y = W\mu$ plus
Gaussian noise, the free energy is a sum of two squared errors, each weighted by its precision: how far the guess
is from the prior, and how far its prediction is from what was seen. Minimising it is a weighted compromise
between expectation and evidence; the more precise side wins. Written out, the sum is quadratic in $\mu$: a coupling
matrix and a bias, which is to say a Hopfield energy, the identity the library proves.

**In [T]-Theory.** The identity places the programme's energy landscapes and Friston's inference on one footing: a
landscape's valleys are the guesses a precision-weighted model settles on (`FreeEnergy.hopfield`).

**The method's verdict.** The principle is influential and debated, partly because it is general enough to fit
almost any behaviour `sourced`. The identity holds for the linear Gaussian case only `kernel-verified`; beyond it the
link is a reading `interpretive`.

## Learned fear and learned safety {#sec:bg-fear}

**The idea.** A fear learned by pairing a cue with harm can be extinguished by presenting the cue safely, but
extinction does not erase it: the original learning survives, and the fear returns with a change of context, after a
lapse of time, or after an unrelated shock [@bouton2004context]. Extinction is new learning, inhibitory and tied to
the place it happened.

**Worked through.** Train fear in room A, extinguish it in room B, and test in both. In B the fear is low; in A, and
in a new room C, it comes back, because the safety was learned as a fact about B. That is renewal, the commonest of
the returns, and the reason therapists vary the settings in which exposure happens.

**In [T]-Theory.** The repaired eight-mechanism model proves the asymmetry in its own terms: learned fear captures a
state started in safety (`LearnedFear.safety-lost`); removing the fear does not bring safety back
(`LearnedFear.fear-persists`); learning safety, the opposite pull, does (`LearnedFear.safety-learned`). The Clinical
Psychology volume's registered check that extinction works at first held, with fear returning from none of the cues
right after it (`ClinicalPsychology.r1-extinction-works`). Its next tests follow the memory research that found fear
can be rewritten when recalled, if it is updated within a window after recall [@nader2000fear; @monfils2009extinction;
@schiller2010preventing]: in the model, when the extinction learning fades the fear returns from every cue
(`ClinicalPsychology.r2-spontaneous-recovery`), under stress as often (`ClinicalPsychology.r4-stress`), but after an
update made during recall it returns from none (`ClinicalPsychology.r3-update-blocks-return`): the old memory was
outcompeted in the first case and rewritten in the second.

**Where it came up.** On 14 December 2026 an assistant proposed awe as fear's opposite, and the author's intuition said
no: the opposite is [safety, as C-PTSD work uses the word, fear actively negated]{.chat ref="20261127_033130"
p="829-832"}, and [learned safety against learned fear]{.chat ref="20261127_033130" p="848-849"} followed.

**The method's verdict.** Fear's return after extinction is among the best-replicated findings in learning
`sourced`; the model's theorems are proved `kernel-verified`; that safety is a valley of its own and not the absence
of fear is the programme's reading, which the theorems make precise `interpretive`. Not clinical advice.

## EMDR in a model memory {#sec:bg-emdr}

**The idea.** In eye movement desensitisation and reprocessing (EMDR), a person recalls a traumatic memory while
following a moving stimulus with the eyes; it is a recommended treatment for post-traumatic stress [@shapiro2018eye].
One account of why it works is working memory: the eye movements load working memory during recall, so the memory is
held less vividly and stored again less intense.

**Worked through.** Put that account in a network that stores memories as valleys. Recall with no load returns the
memory whole; recall under load pushes the state partway out of the valley. If the valley is shallow, an ordinary
memory, the push leaves it softened; if it is deep, an over-learned trauma memory, the same push may do nothing, and
only a larger load gets out. The account then predicts a dose: more load, more softening, and a window of load that
softens the trauma memory without erasing everything else.

**In [T]-Theory.** The Clinical Psychology volume registered these predictions on its model and most failed. Twenty
recalls under a load left the trauma memory as recallable as without (`ClinicalPsychology.e1-load-softens`), with no
dose effect (`ClinicalPsychology.e2-dose`), while the same load erased an ordinary memory completely
(`ClinicalPsychology.e3-not-trauma-specific`): here the account removes what is shallow and leaves what is deep. A window
exists at a high enough load, where the trauma memory is gone within five recalls (`ClinicalPsychology.w1-window-exists`),
but the network has no graded middle, a memory whole or gone (`ClinicalPsychology.w3-more-recalls`). Softening the
orienting units first did not help either (`ClinicalPsychology.d1-dbr`).

**The method's verdict.** EMDR's effectiveness is supported by trials `sourced`; the model's tests are `simulated`, and
they say more about the model than about the therapy. Not clinical advice.

## Polyvagal theory, used with care {#sec:bg-polyvagal}

**The idea.** Porges' polyvagal theory describes three states of the autonomic nervous system, engaged and social,
mobilised for fight or flight, and shut down, recruited in a fixed order as threat rises, the newest first
[@porges2011; @porges2025polyvagal]. It is widely used in trauma therapy as a language for states. Its evolutionary
and anatomical claims are disputed by physiologists, and the book states that dispute rather than settling it.

**Worked through.** The theory's order is a ladder: a mild threat moves a person from the first state to the second,
an overwhelming one past the second to the third, and recovery climbs back in reverse. Read as a scale it has a
consequence the theory does not state: cues of equal threat must recruit the same state, the parity any monotone
scale has, which the programme found by carrying the shape of a sentencing scale across to it.

**In [T]-Theory.** The Clinical Psychology volume uses the categories only as state language with the caveats
attached (`ClinicalPsychology.polyvagal-categories-used-clinical`), and the library proves the parity the shape
implies (`Shapes.polyvagal-parity`).

**Where it came up.** On 13 December 2026: [polyvagal theory, contested but popular, stated plainly and modelled in
Lean, with a language in which an academic could model it without knowing Lean]{.chat ref="20261127_033130"
p="778-780"}.

**The method's verdict.** Popular and contested `sourced`; the parity is proved of the model `kernel-verified`; its
use is descriptive `interpretive`. Not clinical advice.

## Double empathy {#sec:bg-double-empathy}

**The idea.** Milton's double empathy problem turns the deficit account of autism around: misunderstanding between
autistic and non-autistic people runs both ways, a mismatch between two styles, not a lack in one of them
[@milton2012double]. It predicts that autistic people understand each other well, and that the difficulty lies in
mixed pairs.

**Worked through.** The two accounts make opposite predictions that a recording can check. The deficit account says
autistic pairs coordinate least; double empathy says mixed pairs do. Measure how closely two people's movements
synchronise in conversation, in all three kinds of pair, and compare the medians.

**In [T]-Theory.** The Psychiatry and Neurodevelopment volume registered both predictions and ran them on recorded
dyads: autistic pairs synchronised most, with a median of {{Val PsychiatryASD.synchrony-asd}} against {{Val PsychiatryASD.synchrony-nt}} for non-autistic pairs, refuting the
deficit account (`PsychiatryASD.de2-deficit`); mixed pairs fell between, at {{Val PsychiatryASD.synchrony-mixed}}, refuting the double-empathy
prediction as registered too (`PsychiatryASD.de1-double-empathy`).

**Where it came up.** The account entered the programme when a journal issue on concepts in interaction showed that
[its social theory had no account of language between people]{.chat ref="20261127_033130" p="347"}; the chapter that
followed was written around double empathy and [shared as a note with the literature]{.chat ref="20261127_033130"
p="362-363"}. A week later the chats asked about [non-verbal communication and dance in autism]{.chat
ref="20261127_033130" p="759-762"}.

**The method's verdict.** Double empathy is a published account with growing support `sourced`. On this measure and
these data neither account's ordering held `empirical-result`; synchrony may not be the channel in which either
difference shows.

## The brain's rhythms: Berger's alpha {#sec:bg-alpha}

**The idea.** In 1929 Berger recorded the human brain's electrical activity from the scalp and found a rhythm of about
ten cycles a second, strongest with the eyes closed and at rest, which he called alpha [@berger1929elektrenkephalogramm].
It remains the most prominent feature of the resting electroencephalogram, between 8 and 13 Hz.

**Worked through.** A rhythm in a noisy recording is a peak in its power spectrum. A peak's position is its frequency,
and its width says how long the rhythm keeps its phase: a mode driven by noise has a peak whose width at half its
height is its damping rate, so a narrow peak is a long-lived oscillation and a broad one a briefly coherent burst. The
alpha peak is narrow enough to be a damped mode that noise keeps ringing, the same picture as a red giant's modes
in the physics chapter.

**In [T]-Theory.** The Neuroscience volume reads the alpha peak as a damped mode and checked its line on a second
dataset, where the peak fell in the alpha band as registered (`Neuroscience.r3-alpha-band-replicated`); the next entry
asks what memory the rhythm's amplitude carries beyond its spectrum.

**The method's verdict.** The alpha rhythm is one of neuroscience's oldest findings `sourced`; the replication is
`empirical-result`.

## A line's width as a memory {#sec:bg-linewidth}

**The idea.** A damped oscillator driven by noise has a spectral line of a particular shape, the Lorentzian, whose full
width at half its height is set by the damping alone. Read the other way, a line's width is a memory: the time
$\tau_m = 1/(\pi\,\text{FWHM})$ over which the rhythm keeps its phase. The programme's temporal-dynamics paper read the
alpha line so and expected a memory of seconds to minutes. A pure noise burst gives a Gaussian line instead, so the
shape is a test of the reading before its number is.

**Worked through.** An alpha line 1.1 Hz wide at half height gives $\tau_m = 1/(\pi \times 1.1) \approx 0.29$ s: the rhythm
forgets its phase in under a third of a second. A memory of a full second would need a line only 0.32 Hz wide, and a
minute one of 0.005 Hz, narrower than a minute's recording can resolve. The heart has a slower line, near 0.1 Hz, the
baroreflex's rhythm; a memory of 5 s there means a width of about 0.064 Hz.

**In [T]-Theory.** The Neuroscience volume tests (`Neuroscience.e1-damped-oscillator`) the shape on {{Val Neuroscience.linewidth-kept | form=word}} resting EEGs
[@schalk2004bci2000], and the Lorentzian wins in {{Val Neuroscience.linewidth-lorentz}}; the peak sits in the alpha band (`Neuroscience.e3-alpha-check`); but
every subject's memory is below a second, {{Val Neuroscience.linewidth-tau-lo}} to {{Val Neuroscience.linewidth-tau-hi}} s, median {{Val Neuroscience.linewidth-tau}} (`Neuroscience.e2-memory-seconds` refuted;
`Neuroscience.linewidth-below-second`). Replicated on {{Val Neuroscience.sheffield-kept}} adults from an independent dataset [@dickinson2021eeg], the
short memory holds again, median {{Val Neuroscience.sheffield-tau}} s (`Neuroscience.r2-tau-second-replicated` refuted again), but the Lorentzian
wins in only {{Val Neuroscience.sheffield-lorentz}} of {{Val Neuroscience.sheffield-kept}} (`Neuroscience.r1-lorentz-replicated` refuted): the damped shape does not replicate. The
Neuroscience volume tests (`Neuroscience.m1-slow-line-damped`) the heart's 0.1 Hz line on two-hour resting records
[@iyengar1996age; @goldberger2000physionet]: where it stands out, the Lorentzian fits better in {{Val Neuroscience.slowline-lorentz}} of {{Val Neuroscience.slowline-found}}, and its memory is
seconds, median {{Val Neuroscience.slowline-tau}} s (`Neuroscience.m2-slow-memory-seconds`), seventeen times the alpha line's, but not minutes
(`Neuroscience.m3-slow-memory-minutes` refuted); the line was found in fewer records than registered, {{Val Neuroscience.slowline-found}} of 40
(`Neuroscience.m4-slow-line-found` refuted), in {{Val Neuroscience.slowline-young}} of 20 young adults and 8 of 20 elderly.

**The method's verdict.** The line shape and its width are standard physics `sourced`; the verdicts are
`empirical-result`, the paper's seconds-to-minutes refuted for the alpha line.

## The cortex and the thalamus as one loop: Robinson's model {#sec:bg-robinson}

**The idea.** Robinson and colleagues model the resting EEG as the cortex and thalamus exciting each other round a loop
with a delay of about 80 milliseconds. The loop's propagator, its response to a pulse, has poles; the alpha rhythm is the
pole near 10 Hz, and the model fits the shape of resting spectra with a handful of physiological parameters
[@robinson2001prediction]. If the alpha line's width is a memory, the model offers a mechanism: it should be the decay of
that pole.

**Worked through.** A signal round a loop with delay $t_0$ returns in phase every $t_0$, so its resonance lies near
$1/t_0$: a delay of about 100 ms rings near 10 Hz. Each pass loses some of the signal, so the pole has a decay time; if it
loses half in a pass, the rhythm keeps its phase for about 1.4 passes, roughly 0.14 s. The test compares that decay time,
taken from each subject's fitted loop, with the memory the measured line gives.

**In [T]-Theory.** The Neuroscience volume tests (`Neuroscience.n1-loop-fits-spectrum`) Robinson's model on the {{Val Neuroscience.fitline-mmi-n | form=word}}
resting spectra: it fits {{Val Neuroscience.loop-fits}} with a physiological delay in {{Val Neuroscience.loop-delay}} (`Neuroscience.n3-loop-delay-physiological`), but its alpha
pole decays faster than the measured line implies in {{Val Neuroscience.loop-faster}} of {{Val Neuroscience.loop-near}}, within a factor of 1.5 in only 6
(`Neuroscience.n2-memory-is-loop-damping` refuted): the line's width is not the loop's damping. The Neuroscience volume
finds (`Neuroscience.l3-fit-ratio`) why the fitted loop is too brief: fitted to log power over 1 to 40 Hz, it draws the
alpha line broader than measured in {{Val Neuroscience.fitline-broader-shef}} of {{Val Neuroscience.fitline-shef-n}} and {{Val Neuroscience.fitline-broader-mmi}} of {{Val Neuroscience.fitline-mmi-n}} recordings, by a median factor of {{Val Neuroscience.fitline-ratio-shef}}
(`Neuroscience.l1-fit-broader-sheffield`, `Neuroscience.l2-fit-broader-eegmmidb`). Weighting the alpha band tenfold draws
each line within {{Val Neuroscience.weighted-ratio}} of its width (`Neuroscience.p1-weighted-fit-width`), yet a typical brain built from the fits'
median parameters still forgets fast (`Neuroscience.p2-weighted-brain-memory` refuted), and so does the single
recording nearest the medians (`Neuroscience.md1-medoid-memory` refuted): a median of parameters falls off a fine
balance.

**The method's verdict.** The model is established `sourced`; the fits and verdicts are `empirical-result` and, for the
typical brains, `simulated`.

## Beneath the rhythms: the 1/f background and complexity {#sec:bg-aperiodic}

**The idea.** Under the brain's rhythmic peaks lies a background whose power falls with frequency roughly as
$1/f^\chi$; its exponent $\chi$, separated from the peaks by spectral parameterisation, has been proposed as a marker of the
balance of excitation and inhibition [@donoghue2020parameterizing]. A different measure of the same signal is its
Lempel–Ziv complexity: how many new patterns appear as the signal is read in order, after it is reduced to ones and
zeros [@lempel1976complexity].

**Worked through.** A pure rhythm, binarised, repeats the same pattern and has low complexity; white noise has the
highest; a brain signal sits between. Opening the eyes suppresses alpha and is widely expected both to flatten the
background and to raise complexity. Both predictions are simple to register on a resting recording with eyes closed
and open.

**In [T]-Theory.** The volumes registered both. Opening the eyes did not reliably flatten the background, at a single
channel or over eight (`Neuroscience.r1-flatter-open-specparam`, `Neuroscience.r2-flatter-open-set`): it moved either
way about equally (`Neuroscience.aperiodic-no-direction`). Complexity did not rise in most subjects either, in {{Val ComputerScience.lz-rises}} of 30
(`ComputerScience.z1-eyes-open-complexity`), though the working model's own complexity rose with its eyes-open setting
and lay within the subjects' range (`ComputerScience.z2-model-complexity`, `ComputerScience.z3-model-in-range`). The
Computer Science volume tests (`ComputerScience.z4-band-complexity-new`) an earlier finding on thirty unseen subjects:
band-passed, complexity rises with the eyes open in {{Val ComputerScience.lznew-rises-band}} of 30, so the first set's 20 of 30, found after looking, does not
replicate; raw, fewer rise (`ComputerScience.z5-raw-fewer`).

**The method's verdict.** Both measures are established `sourced`; the expected effects did not appear on these data
`empirical-result`.

## Memory in a fluctuating signal: detrended fluctuation analysis {#sec:bg-dfa}

**The idea.** Some signals remember: a high value now makes a high value later more likely, over times far longer
than any single rhythm in them. Detrended fluctuation analysis measures that memory by one exponent $\alpha$
[@peng1995quantification]; applied to the brain's alpha rhythm, it showed that the rhythm's amplitude carries such
memory over many seconds [@linkenkaer2001longrange].

**Worked through.** Add up the signal's departures from its mean, cut the running sum into windows of $n$ samples, fit
and remove a straight line in each, and measure what is left, $F(n)$. As the windows grow, $F(n) \propto n^\alpha$. Noise
without memory gives $\alpha = 0.5$; a signal with persistent memory gives between 0.5 and 1; $1/f$ noise gives 1;
a random walk gives 1.5. The control that matters is a copy of the signal with its phases scrambled, which keeps the
spectrum and destroys any memory beyond it: if the real signal's exponent is not above the copy's, the memory was
in the spectrum all along.

**In [T]-Theory.** The Neuroscience volume registered four tests on recorded rhythms. The alpha amplitude's exponent
was at least 0.55 in {{Val Neuroscience.dfa-persistent}} of 30 subjects (`Neuroscience.d2-alpha-amplitude-persistent`), and resting heart rate's in all
40 records (`Neuroscience.d3-heart-memory`); but the alpha amplitude beat its scrambled copy in {{Val Neuroscience.dfa-beyond}} of 30, one short of
the registered 20 (`Neuroscience.d1-alpha-amplitude-memory`), and the copies themselves came out at 0.633 rather than
0.5, a bias from a minute of recording (`Neuroscience.d4-dfa-control`).

**The method's verdict.** The method is standard `sourced`; the memory is there, and the part of it the spectrum cannot
explain missed its registered bar by one subject `empirical-result`.

## A working model of the cortex {#sec:bg-working-model}

**The idea.** A neural field model treats the cortex as a continuous sheet on which activity spreads as waves, coupled
to the thalamus in Robinson's loop [@robinson2001prediction]. On a real cortex the sheet is folded, and its own vibration
modes, the eigenmodes of its surface, shape the waves [@robinson2016eigenmodes; @pang2023geometric]. The programme's
working model is such a field, built from the median of thirty subjects' fitted loops, and run until it can be held to
the same measurements as a real recording: the alpha peak, the line's memory, the background slope and the amplitude's
memory in time.

**Worked through.** A model is tested here the way a subject is measured. Run it for three minutes, compute its spectrum
as an EEG's is computed, and ask whether each of four numbers falls within the thirty subjects' range. Then change one
thing the way Berger did, opening the eyes, and ask whether the alpha power at least halves. A model built from medians
can land inside every range and still behave unlike any one person, which is why the eyes-open change is the sharper
test: it asks for a response, not a resemblance.

**In [T]-Theory.** The Neuroscience volume finds (`WorkingModel.v8-propagator-flat`) the flat sheet's simulated spectrum
matches its analytic form to {{Val Neuroscience.sheet-err}} decades, and its alpha peak, {{Val Neuroscience.sheet-peak}} Hz (`WorkingModel.v1-alpha-peak-flat`), line memory,
background slope and amplitude memory lie within the subjects' ranges; but the registered eyes-open setting leaves {{Val Neuroscience.sheet-open}} per
cent of the alpha power (`WorkingModel.v4-eyes-open-flat` refuted). Fitted to the eyes-open minutes, the loop weakens in {{Val Neuroscience.openfit-weakens}}
of 30 subjects (`WorkingModel.eo2-loop-weakens`), and the setting the data give, the loop to a third and the cortex's own
excitation more than threefold, leaves {{Val Neuroscience.openfit-open}} per cent (`WorkingModel.w4-eyes-open-data`). On a folded left hemisphere, in
the cortex's own 200 lowest modes, the rhythms stay within range (`WorkingModel.fold-rhythms`), and the fold does not move
the peak beyond a minute's scatter (`WorkingModel.f1-loop-sets-rhythm` refuted, by {{Val Neuroscience.fold-shift}} Hz; again on the MNI template,
`WorkingModel.f1-mni-loop-sets-rhythm`). The Neuroscience volume tests (`Neuroscience.q1-peak-iqr`) the typical brain
against a second population: within its range on all four, but within its middle half only on the peak
(`Neuroscience.q2-memory-iqr` refuted), briefer and flatter than most. In the browser the cortex runs in real time in its
200 slowest modes (`WorkingModel.w9-modes-real-time`), not patch by patch, which is {{Val Neuroscience.browser-times}} times too slow
(`WorkingModel.w9-patches-real-time` refuted).

**The method's verdict.** The field models are established `sourced`; the working model's results are `simulated`
against `empirical-result` measurements.

## Memories on the sheet {#sec:bg-sheet-memory}

**The idea.** The working model adds Hopfield's memory to the cortical sheet [@hopfield1982]: patterns stored in the
connections between patches of cortex, recalled when a cue falls into their valley. The question is whether memory and
rhythm can share one sheet: whether the sheet can recall a pattern from a damaged cue and still keep an alpha rhythm
that halves when the eyes open.

**Worked through.** A Hopfield network of $N$ units holds about $0.14N$ random patterns before recall collapses
[@amit1985storing]. On 64 parcels that is about nine; six patterns load it to two thirds of capacity, where cues with 30
per cent of their signs wrong often fall into the wrong valley or none. On 256 parcels the same six patterns load it to a
sixth, and the valleys are wide. So the number of parcels, not only the strength of the memory, decides whether recall
from a noisy cue can succeed.

**In [T]-Theory.** The Neuroscience volume tests (`WorkingModel.h6-recall-hopfield-norm`) recall on the sheet, after two
first attempts that held nothing: read through the wave field, no pattern was held, because the patterns are finer than
the wave's reach (`WorkingModel.m6-recall-wave-readout` refuted), and the first memory equation weakened every pattern as
more were stored (`WorkingModel.u6-recall-local-readout` refuted). With Hopfield's form, wired through the wave field,
{{Val Neuroscience.memm-recall}} cues of 100 are recalled, and a stronger memory does not help (`WorkingModel.r6-recall-margin` refuted): the valleys
are narrow, not shallow, and six memories leave the rhythms within the subjects' ranges (`WorkingModel.rhythm-with-memory`);
wired to the local firing, {{Val Neuroscience.memg-recall}} (`WorkingModel.g6-recall-local`); an
ideal Hopfield network on the same 64 parcels recalls {{Val Neuroscience.ideal-recall}} (`WorkingModel.i1-ideal-reaches-bar` refuted), so the sheet
matches the ideal (`WorkingModel.i2-sheet-matches-ideal`). On 256 parcels it recalls all {{Val Neuroscience.memf-recall}}
(`WorkingModel.f6-recall-fine`), and the limbic heat costs nothing so far from capacity
(`WorkingModel.f7-heat-fine` refuted). Memory holds the rhythm up: without memories the nonlinear sheet halves its alpha
when the eyes open, with six it does not (`WorkingModel.memory-holds-the-rhythm`). On the folded cortex recall is perfect
(`WorkingModel.g6-fold-recall`) but with memories stored the alpha peak is lost (`WorkingModel.rhythm-with-fold-memory`).
The Neuroscience volume tests (`Neuroscience.m1-fold-band`) whether a band of memory strengths keeps both: on the fold
only one strength does, and recall there is {{Val Neuroscience.foldband-recall}} of 100 (`Neuroscience.m2-fold-band-recall` refuted); on a fold four times
finer the band is real, two strengths (`Neuroscience.f1-fold-fine-band`), with recall still {{Val Neuroscience.foldfine-recall}}
(`Neuroscience.f2-fold-fine-recall` refuted). Memory and rhythm share the folded cortex only on a knife-edge.

**The method's verdict.** Hopfield's model and its capacity are established `sourced`; the sheet's results are
`simulated`.

## Autism in the resting EEG {#sec:bg-autism-eeg}

**The idea.** One account of autism holds that the balance of excitation and inhibition in cortex is shifted. Gao,
Peterson and Voytek proposed that the slope of the EEG's background reads that balance: more excitation, a flatter
background [@gao2017inferring]. The programme's working model predicts the opposite direction, weaker inhibition
steepening the background, and from its own reading of autism as narrower coupling, a longer-lived alpha line and more
persistent amplitude.

**Worked through.** Two predictions in opposite directions on the same number make a clean test: whichever way the
groups' medians differ, one prediction fails. Overlap is the second question. A median difference can sit on two
distributions that overlap almost entirely; the area under the curve, the chance that a random autistic adult ranks
above a random neurotypical one, says how far apart they are: 0.5 is no separation at all.

**In [T]-Theory.** The Psychiatry and ASD volume tests (`PsychiatryASD.x1-ei-steeper`) the slope on Dickinson, Jeste and
Milne's open EEG [@dickinson2021eeg]: the autistic median is steeper by {{Val PsychiatryASD.ei-difference}} (`PsychiatryASD.x3-ei-not-trivial`), against
the flattening the other mapping predicted (`PsychiatryASD.x2-ei-flatter` refuted), but the groups overlap almost entirely,
an AUC of 0.51: no group difference. The Psychiatry and ASD volume tests (`PsychiatryASD.n1-line-memory-longer`) the line
and the amplitude memory, and both fail (`PsychiatryASD.n2-dfa-higher` refuted); after the verdicts, labelled so, the
difference runs the other way, {{Val PsychiatryASD.lines-tau-asd}} against {{Val PsychiatryASD.lines-tau-nt}} ms.

**The method's verdict.** The E/I account is a hypothesis in the field `sourced`; the verdicts are `empirical-result`, on
small groups.

## A mood in one person's life: is there a well? {#sec:bg-mood-well}

**The idea.** The programme reads a lasting low mood as a well: a state that captures, holding a person longer than
ordinary persistence would. That has a failure condition in one person's data. Kossakowski and colleagues published the
momentary ratings of one person with depression, 1,474 of them over 239 days, during a reduction of medication
[@kossakowski2017data].

**Worked through.** Ordinary persistence, an AR(1) process, already makes low moods cluster: today's rating leans on
yesterday's. A well must do more. So compare runs: how long the feeling stays above its median, in the data and in
surrogate series that share its persistence and nothing else, rounded to the same steps and with the same weekly level
removed. If the real runs are longer than 95 per cent of the surrogates', something captures beyond persistence. A
two-humped distribution of the feeling would be a second sign.

**In [T]-Theory.** The Clinical Psychology volume tests (`ClinicalPsychology.wc1-mood-basins`) the well and it fails here:
feeling down is not bimodal, and with the weekly level removed negative feeling stays no longer than persistence predicts,
on the raw item (`ClinicalPsychology.wc2-capture-beyond-ar1` refuted), rounded (`ClinicalPsychology.wc3-capture-discrete`
refuted) and on a composite of seven items (`ClinicalPsychology.wc4-capture-composite` refuted). The Clinical Psychology
volume tests (`ClinicalPsychology.op1-fight-reads`) whether a response's regime can be read from a noisy trace: an
overshoot is read every time, but calm and freeze are confused, {{Val ClinicalPsychology.regimes-light-pct}} per cent read overall at light noise
(`ClinicalPsychology.op2-all-read` refuted) and 68.7 at heavier (`ClinicalPsychology.op3-noise-limit`).

**The method's verdict.** The data are published `sourced`; the verdicts are `empirical-result`, the well claim's own
failure condition met for this person and this measure.

## Thresholds and rumours: Granovetter {#sec:bg-granovetter}

**The idea.** Granovetter modelled a crowd in which each person joins in once enough others have: each has a
threshold, the number already acting that will make them act [@granovetter1978threshold]. The outcome depends on the
whole distribution of thresholds, not on the average.

**Worked through.** A hundred people have thresholds 0, 1, 2 and so on up to 99. The one with threshold 0 starts; that
brings in the one with threshold 1, then 2, and the whole crowd joins. Change one person's threshold from 1 to 2 and
only the first acts: the cascade stops at once. Two crowds almost alike in every person can do completely different
things, which is why collective behaviour is so hard to predict from individual attitudes.

**In [T]-Theory.** The Social Science volume proves (`SocialScience.rumour-threshold`) the rumour's version: a story spread by people who stop only on
meeting others who know has no threshold, and forgetting brings one back, so that a story whose recruiting does not
beat its forgetting dies at every size.

**The method's verdict.** Threshold models are standard `sourced`; the rumour's threshold is proved `kernel-verified`.

## Monotropism {#sec:bg-monotropism}

**The idea.** Murray, Lesser and Lawson proposed that autistic attention is monotropic: concentrated on few interests
at a time, deeply, rather than spread over many [@murray2005attention]. Recent work measures monotropism by
questionnaire across autistic and ADHD groups [@dwyer2024transdiagnostic].

**Worked through.** If monotropism is one dimension, its measures should move together: people who report intense
interests should also report hyper-focus, and the groups should order the same way on both. A test therefore needs
two predictions, one about the order of groups and one about the link between the measures, and both stated before
the data are read.

**In [T]-Theory.** The Psychiatry and Neurodevelopment volume registered three: ADHD adults above comparison adults in
intense interests, seen in direction but not reliably (`PsychiatryASD.mo1-adhd-intense-interests`); autistic adults
above ADHD adults, the same (`PsychiatryASD.mo2-autistic-above-adhd`); and hyper-focus and intense interests as one
parameter, refuted, their correlations {{Val PsychiatryASD.mo-rho-others-lo}} to {{Val PsychiatryASD.mo-rho}} (`PsychiatryASD.mo3-one-parameter`).

**The method's verdict.** Monotropism is a published account with growing measurement `sourced`; on these data the two
measures are not one dimension `empirical-result`.

## Arousal and telling feelings apart {#sec:bg-arousal}

**The idea.** Russell's circumplex places emotions on two axes, pleasant against unpleasant and calm against aroused
[@russell1980circumplex]. People also differ in how finely they tell their feelings apart, their emotional
differentiation, measured by how little their ratings of different moods move together.

**Worked through.** If a person rates twelve moods several times a day, and the ratings rise and fall together, the
person is reporting one general feeling under twelve names: low differentiation. If they move independently, the
person distinguishes them: high. Sorting the moments by arousal then asks whether differentiation depends on it.

**In [T]-Theory.** The repaired eight-mechanism model predicts that differentiation rises from low to middle arousal and
falls again at high, as its valleys multiply and then merge. The Neuroscience volume registered both halves: the rise
holds (`Neuroscience.v2-arousal-rising`), the inverted U as a whole does not (`Neuroscience.v1-arousal-inverted-u`). The
Neuroscience volume tests (`Neuroscience.a1-flatter-open`) arousal in the EEG as the memory network's heat, reading the eyes
opening as arousal: the background was expected flatter and the alpha line broader, and with the eyes open the background
is steeper, not flatter, in {{Val Neuroscience.arousal-steeper}} of 30 subjects (`Neuroscience.arousal-steeper`); the line is broader in only {{Val Neuroscience.arousal-broader}} of {{Val Neuroscience.arousal-both}}
(`Neuroscience.a2-broader-open` refuted), though alpha weakens as Berger found (`Neuroscience.a3-berger-check`).

**The method's verdict.** The circumplex is a standard description `sourced`; half the model's prediction held
`empirical-result`.

## Wholes before parts: Gestalt {#sec:bg-gestalt}

**The idea.** Gestalt psychology began with Wertheimer's study of apparent motion: two lights flashed in turn are seen
as one light moving, a whole that is in neither part [@wertheimer1912]. Köhler argued that perception organises
itself into the simplest stable form, as a physical system settles [@kohler1929gestalt]; Lewin carried the idea into
behaviour as a field, behaviour a function of the person and their surroundings together [@lewin1936]; and Perls,
Hefferline and Goodman made a therapy of it, attending to how a person forms figures against a ground
[@perls1951].

**Worked through.** Draw a row of dots spaced in pairs and the eye sees pairs, by proximity; colour every other dot and
it sees colours, by similarity; break a circle's outline and it still sees a circle, by closure. Each grouping is the
one that makes the picture simplest, the way a ball settles in the lowest valley. That is the sense in which
Köhler's account is a field account: the percept is the state the field of the visual system settles into.

**In [T]-Theory.** The programme reads the Gestalt principles as valleys and couplings in a field model
(`ComplexSystems.gestalt-principles-read-basin`), and Gestalt therapy is the clinical tradition its clinical volumes
speak to most directly.

**Where it came up.** In October 2026 the first clinical use was imagined as [a presentation read by Gestalt
therapists, with emotion and thought as types]{.chat ref="20261008_190711" p="52,55,58-61"}.

**The method's verdict.** The principles are established descriptions of perception `sourced`; the field reading is the
programme's `interpretive`.

**Where it was discussed.** The conversations' threads on these ideas, as the record has them now:

::: {.chronicle topic="Clinical,Teaching" flat="true"}
:::

# Groups, games and the Earth

The ideas the theory borrows for many bodies at once: networks, games, and the statistics of earthquakes.
The conversations discussed them under the theory's own name, so their record is in the first chapter.

## Consensus on a network: Fiedler {#sec:bg-fiedler}

**The idea.** On a network with diffusive coupling, how fast the members come to agree is set by the second
smallest eigenvalue $\lambda_2$ of the network's Laplacian, its algebraic connectivity [@fiedler1973algebraic].

**Worked through.** The Laplacian of a network has a row per member: its number of links on the diagonal and $-1$
for each neighbour. Under diffusive coupling every disagreement decays as a sum of the Laplacian's modes, the
slowest as $e^{-\lambda_2 t}$. Three people in a line, A–B–C, have eigenvalues 0, 1 and 3, so $\lambda_2 = 1$; close the
triangle with a link from A to C and they become 0, 3 and 3: one extra link triples the speed at which the group
agrees. Long chains are slow, $\lambda_2 \approx \pi^2/n^2$ for $n$ in a line; a group where everyone is linked to everyone
has $\lambda_2 = n$. The eigenvector of $\lambda_2$ does more than time the agreement: the signs of its entries split the
network along its weakest seam, which is how the same quantity is used to find communities.

**In [T]-Theory.** The social quotient SQ as a community's synchronisation rate.

**The method's verdict.** `COID-SQ-1`: exploratory, S1, two open assumptions: that SQ means $\lambda_2$ (the
summary sheet writes $\lambda_1$, which is $\lambda_2$ only when the count starts at $\lambda_0$), and that a
community's trust network is such a graph. Label `open-hypothesis`.

## Synchrony in crowds: Kuramoto {#sec:bg-kuramoto}

**The idea.** Adler's equation describes two oscillators locking (the clinic's chapter); Kuramoto's model describes
many. Each oscillator has its own natural frequency and is pulled towards the others' average phase. Below a critical
coupling they drift independently; above it, a group falls into step and grows as the coupling rises, a transition
measured by a single order parameter [@kuramoto1984chemical; @strogatz2000kuramoto].

**Worked through.** Each oscillator obeys $\dot\theta_i = \omega_i + \frac{K}{N}\sum_j \sin(\theta_j - \theta_i)$, and the order
parameter $r$ is the length of the average of the unit arrows $e^{i\theta_j}$: zero when the phases are scattered, one when
all point together. If the natural frequencies spread about their mean like a Lorentzian of half-width $\gamma$, the
model can be solved exactly: nothing happens until $K = 2\gamma$, and above it $r = \sqrt{1 - 2\gamma/K}$. At twice the
critical coupling about 71 per cent of the group's rhythm is shared. Two features carry over to any group. The
threshold is set by how different the members are, not how many there are, and just above it synchrony grows
steeply, as the square root of the excess coupling, so a crowd can look disordered and then, with a little more
coupling, move as one.

**In [T]-Theory.** The programme reads rapport, a crowd moving to one beat and a dancehall's shared rhythm as coupling
of this kind. The books tested what that reading predicts and found less than it promised: pairs moving in step
without words did not grow fonder of each other (`SocialScience.n1-synchrony-rapport`, refuted), and autistic pairs
synchronised most, against both the deficit and the double-empathy predictions (`PsychiatryASD.de2-deficit` and
`PsychiatryASD.de1-double-empathy`, refuted).

**The method's verdict.** Kuramoto's transition is textbook `sourced`. That rapport is coupled phase is the
programme's reading, so far not borne out where it was tested `interpretive`.

## A common drive: the ballroom {#sec:bg-drive}

**The idea.** A crowd can fall into step in two ways: by watching each other, the coupling of Kuramoto's model, or by
all following the same external beat, a common drive such as music. With a drive the oscillators need not see each
other at all; each locks to the beat, and so they lock to one another [@strogatz2000kuramoto].

**Worked through.** Add to each oscillator's equation a pull towards the drive's phase, of strength $F$. Without
coupling, an oscillator whose natural frequency is within $F$ of the drive's locks to it, as in Adler's equation, so a
strong enough drive orders the group by itself. With coupling as well, the two help each other: the drive does part of
the work, and the coupling needed for the group to agree falls as the drive grows.

**In [T]-Theory.** The Complex Systems volume ran the ballroom in simulation and registered three tests, all of which
held: a drive of 0.5 halves the coupling a room needs, barely, from {{Val ComplexSystems.drive-khalf-0}} to {{Val ComplexSystems.drive-khalf-500}} (`ComplexSystems.d1-drive-halves-coupling`);
a drive alone, with no coupling, orders the room to 0.556 (`ComplexSystems.d2-drive-alone`); and the coupling needed
falls steadily as the drive grows (`ComplexSystems.d3-drive-monotone`).

**The method's verdict.** Forced synchronisation is standard `sourced`; the tests are of the model `simulated`.

## Flocks without a leader: Reynolds, Vicsek and Couzin {#sec:bg-flock}

**The idea.** A flock has no brain and acts as if it had one. Reynolds made animated flocks from three local rules,
keep apart, align, stay together [@reynolds1987flocks]; Vicsek reduced them to one, each moving at the average
heading of its neighbours plus some noise, and found a sharp change from disorder to ordered motion as the noise falls
or the density rises [@vicsek1995novel]. Couzin showed how a few informed members can lead a large group that cannot
tell who they are [@couzin2002collective; @couzin2005effective].

**Worked through.** In Vicsek's model the order is measured by the average of the members' headings: zero when they
point every way, one when all point together. With little noise the group locks into one direction from any start;
with much, it stays scattered; between them lies a threshold, like Kuramoto's for rhythms. Couzin's result is the
practical one: a few per cent of informed members, with no signal of their status, can steer the whole, and the
larger the group the smaller the share needed.

**In [T]-Theory.** The Complex Systems volume ran registered tests on simulated flocks with three kinds of control. A
dictator turns the flock fastest and ignores stubborn members, but fails whenever the leader is among those lost; a
flock steered by its neighbours survives losses and is held back by stubborn members. Central control buys speed and
immunity to obstruction at the price of fragility (`ComplexSystems.s-tradeoff`).

**Where it came up.** In August 2026: [a swarm brain, crowds acting by an underlying law, and an accent spreading
along the estuary]{.chat ref="20260805_170944" p="29-33"}; in December, [a flock has no brain but acts as if it had,
like a stadium's wave]{.chat ref="20261127_033130" p="686-688"}, and [a few bad apples ruin a flock, restoring it
needs many more good ones]{.chat ref="20261127_033130" p="755-756"}.

**The method's verdict.** The models are standard `sourced`; the trade-off is the volume's result from its runs
`empirical-result`.

## Jams from nowhere: traffic waves {#sec:bg-traffic}

**The idea.** Bando's optimal velocity model has each driver adjust speed towards the speed suited to the gap ahead
[@bando1995dynamical]. Above a critical density, uniform flow is unstable and a jam forms and travels backwards with no
bottleneck at all; Sugiyama's experiment showed it with real cars driving round a circle [@sugiyama2008traffic].

**Worked through.** Put fifty cars on a ring at equal spacing and nudge one. If drivers react sluggishly relative to how
fast the suited speed changes with the gap, the nudge grows: the car behind brakes harder than the one in front, the one
behind it harder still, and a wave of stopped cars moves backwards round the ring while the cars move forwards through
it. The density at which the uniform flow's first ring mode starts to grow marks where jams begin; a large enough nudge
can start one just short of it.

**In [T]-Theory.** The Complex Systems volume read the jam's onset as a pole crossing and registered both halves.
After a small kick the ring jams exactly where the first ring mode grows (`ComplexSystems.p1-jam-is-pole`), and after a
large one also just inside the stable side, a thin metastable band (`ComplexSystems.p2-not-only-a-pole`): a fold beside
the pole.

**The method's verdict.** The model and the experiment are established `sourced`; the tests held in simulation
`simulated`.

## Stop-and-go on foot: a crowd in single file {#sec:bg-crowd}

**The idea.** Walkers in single file round a ring are the ring road on foot. In 2013 the Jülich group filmed six runs on an
oval track 26.5 metres round, from fifteen walkers to fifty-nine, with no overtaking [@basigo2013singlefile;
@ziemer2016congestion]. Above some density the file stops and goes, and the stops travel backwards as in traffic. The
question is whether the same mechanism makes them: an even flow that turns unstable as a pole crosses.

**Worked through.** The traffic models give a test. Fit the walkers' speed against the gap in front, and their
acceleration against the difference between the speed the gap suits and the speed they have; the fitted sensitivity and
the slope of the suited speed give each run a linear margin, positive where the even flow is unstable. If the margin's
sign matches which runs stop and go, the crowd's jam is the pole. If no margin is ever positive and the crowd still
jams, the jam is something else: a fold, crossed by a large enough disturbance, such as one walker standing still.

**In [T]-Theory.** The Complex Systems volume tests (`ComplexSystems.w1-pole-in-people`) the pole on the Jülich runs,
registered before any code was written, and it fails: the fitted sensitivity is negative, and neither the margin nor
the fitted model's simulation places the stop-and-go (`ComplexSystems.w2-model-reproduces` refuted). The full velocity
difference model fails the same way (`ComplexSystems.f2-fvd-margin` refuted). The Complex Systems volume finds
(`ComplexSystems.cf1-reaction-time`) that walkers follow the one ahead with a reaction time of {{Val ComplexSystems.cfsm-tau}} seconds, and that they
anticipate: a walker's speed follows the gap two ahead with more than half the weight of the gap in front
(`ComplexSystems.a1-anticipation`). With both measured, the even flow is stable at every density
(`ComplexSystems.b1-two-gap-stable-pooled`): the crowd's stop-and-go is not a pole crossing. A body's stop then gives a
fold that a two-second stop crosses (`ComplexSystems.c1-fold-small-stable` holds), though it jams rings that are too
sparse (`ComplexSystems.c2-fold-large-kick` refuted), and a smooth stop jams none (`ComplexSystems.z2-smooth-large-kick`
refuted). The jam is sharp, between mean gaps of 0.56 and 0.51 metres, and no model yet places it.

**The method's verdict.** The data are published `sourced`; the verdicts are `empirical-result` and, for the fold models,
`simulated`; that the jam is a fold is `interpretive`.

## When an outbreak can spread: the threshold as a pole {#sec:bg-epidemic}

**The idea.** Let each contact pass an infection with probability $T$. On a large network an outbreak can reach a finite
share only above a threshold. Summing the infection's paths gives a geometric series in $T$ times the network's matrix,
which diverges when $T$ times the largest eigenvalue reaches one; on networks with a few huge hubs the threshold almost
vanishes [@pastor2001epidemic]. An infection cannot go back along the edge it came by, so the right matrix counts
non-backtracking paths: $T_c = 1/\lambda_B$, exact on networks without short loops [@karrer2014percolation]. Real
networks have loops, and the prediction is good on most and poor on some [@radicchi2015predicting].

**Worked through.** On a network where every node has exactly four neighbours, an infection arriving at a node can leave by
three edges, not four. Each infected node therefore infects $3T$ others on average, and the outbreak grows when
$3T > 1$: $T_c = 1/3$, the inverse of the non-backtracking eigenvalue, 3, where the ordinary adjacency eigenvalue, 4,
would give 1/4. In the programme's words, $1/\lambda_B$ is the first pole of the network's spreading propagator.

**In [T]-Theory.** The Complex Systems volume tests (`ComplexSystems.p1-pole`) the pole on a physics collaboration
network, and it fails: the simulated threshold is six times the first pole, whose modes sit on a few dozen nodes, the
large collaborations; the transition belongs to a later mode that spans the network. On a peer-to-peer network with almost
no clustering, where the theory should be exact, it fails again, {{Val ComplexSystems.gnutella-threshold}} against {{Val ComplexSystems.gnutella-inv-lambda-b}}
(`ComplexSystems.q1-pole-without-cliques` refuted). A rule proposed after those thresholds were seen, the first pole whose
mode spans 5 per cent of the network, fitted both (`ComplexSystems.s1-spanning-pole`), and failed when registered blind on
the Internet's router graph, where the first pole is the closer (`ComplexSystems.s3-spanning-pole-third` refuted). The
whole propagator, message passing, beats a model that knows only degrees at all six points
(`ComplexSystems.m2-message-passing-beats-degrees`), within 0.003 of the simulated outbreak on the two less clustered
networks. A transition is a pole of the propagator, but which pole is not decided by the first one alone.

**The method's verdict.** The theory is established `sourced`; the simulations and verdicts are `empirical-result` on
public networks [@leskovec2007graph].

## Bad apples and committed members {#sec:bg-bad-apples}

**The idea.** A common intuition says a few bad apples ruin a group, and restoring it takes many more good ones. In a
flock, a disruptor moves at random and a committed member holds a fixed heading. The asymmetry is a prediction: some
share of disruptors breaks the order, and mending it needs at least twice that share of committed members.

**Worked through.** Measure a flock's order as the length of its members' average heading, 0 for scattered and 1 for
together. Start one flock aligned and one scattered, add disruptors and committed members in steps, and run each to a
steady state. If the order depends only on the shares, the two starts end alike; if it depends on where the flock began,
the system remembers, and the same shares give two outcomes.

**In [T]-Theory.** The Complex Systems volume tests (`ComplexSystems.a1-few-break-many-restore`) the asymmetry on flocks
of 400, and it fails at its first step: no share of disruptors up to 30 per cent breaks the aligned flock. What holds is
memory: at every share, none included, the aligned flock stays ordered and the scattered one never orders
(`ComplexSystems.a2-order-remembers`). From disorder, 4 per cent committed members restore order
(`ComplexSystems.r1-committed-few-restore`), and a tenth of the flock disrupting does not raise that price
(`ComplexSystems.r2-bad-apples-raise-price` refuted). The Complex Systems volume finds (`ComplexSystems.l-commitment`)
that commitment, not headcount, decides: 2 per cent stubborn members hold a flock that 5 per cent informed ones try to
turn, and the line between turning and being held lies between 1 and 2 per cent at every size, sharpening as the flock
grows (`ComplexSystems.g-sharpens`), as a phase transition does.

**The method's verdict.** The models are standard `sourced`; the results are `simulated`; their bearing on human groups
is `interpretive`.

## Equilibria as minima: potential games {#sec:bg-nash}

**The idea.** In an exact potential game every player's gain is the change of one shared function, and its
maxima are Nash equilibria [@monderer1996potential].

**Worked through.** Two people each choose A or B; both gain 2 if both choose A, 1 if both choose B, nothing if they
differ. One function, the common gain itself, records every player's incentive, so the game has an exact potential.
Its two peaks, (A, A) and (B, B), are both Nash equilibria: neither person gains by changing alone. The better is the
global peak, the other a local one, and a pair can stay on the lower peak indefinitely. Any sequence of one person
at a time improving their lot climbs the potential and must stop at a peak, so such games cannot cycle. Matching
pennies, where one wins exactly when the other loses, has no potential, and its best responses chase each other
round for ever. Whether a social situation is the first kind or the second decides whether the landscape picture
applies at all.

**In [T]-Theory.** Game theory as attractor dynamics: the equilibria as the minima of the field's energy, the
potential with its sign turned.

**The method's verdict.** `COID-NASH-1`: exploratory, S1, one open assumption: that the social game has an
exact potential, which needs symmetric couplings. Label `open-hypothesis`.

## Tipping points: folds and pitchforks {#sec:bg-tipping}

**The idea.** A system with two stable states, two valleys, can be moved from one to the other in two ways
[@strogatz1994nonlinear]. Noise can carry it over the ridge between them, Kramers' escape (the physics chapter). Or
a slowly changing condition can tilt the landscape until one valley flattens and vanishes, a *fold*, after which
the system falls into the other and does not come back when the condition is undone. A *pitchfork* is the
symmetric case: one valley splits into two as a parameter passes a critical value.

**Worked through.** The fold's simplest form is $\dot x = r + x^2$. For $r < 0$ it has a stable state at $x = -\sqrt{-r}$
and an unstable one at $+\sqrt{-r}$, the valley and the ridge; at $r = 0$ they meet and at $r > 0$ both are gone. Near
the valley a small disturbance dies at the rate $2\sqrt{-r}$, which falls to zero as the fold approaches: recovery
slows before the tip, the early warning. With a cubic, $\dot x = r + x - x^3$, there are two valleys for $|r| <
2/(3\sqrt3) \approx 0.385$, and the state jumps between them at the two edges, one going up and one coming down:
hysteresis, the reason a tipped system does not come back when the condition is undone. The pitchfork's form is
$\dot x = rx - x^3$: one valley at zero for $r < 0$, two at $\pm\sqrt r$ for $r > 0$.

**In [T]-Theory.** The books meet both in society and in markets. Opinion splitting into two camps as social
coupling rises is a pitchfork, and the library proves its resting points (`SocialScience.polarisation-pitchfork`).
A neighbourhood's tipping in Schelling's model runs one way once it starts (`SocialScience.tipping-runs-one-way`).
A bank has two valleys, its depositors waiting or running, and the ridge between them lies short of the bank's
failure, so a partial run tips it (`Economics.bank-run-two-valleys`). The early-warning tests of the Complex
Systems volume look for the fold's signature, the slowing of recovery as a valley flattens; the Economics volume
looked for it before market falls and did not find it.

**The method's verdict.** The bifurcations are textbook, and the books' conditions are proved
`kernel-verified`. Whether a real transition is a fold, a noise-driven escape or neither is decided by data, case by
case, and the books report the answers they found.

## Power laws from random growth {#sec:bg-zipf}

**The idea.** Many sizes in economics and society have no typical size: the chance of a city, a firm or a fortune
exceeding a size $w$ falls as a power of $w$. Proportional growth, each size growing by a random percentage
whatever its size, does not give this alone; with a floor that the small cannot fall below, it does, and with no
net drift the exponent is one, Zipf's law [@gabaix1999zipf; @gabaix2009power].

**Worked through.** Zipf's law is easiest to see as rank and size: the second-largest city is about half the size of
the largest, the tenth about a tenth, so rank times size is roughly constant. In Gabaix's derivation each size grows
by a random factor with spread $\sigma$ and a slight drift $\mu < 0$ relative to the mean, held up by the floor, and the
sizes settle to a tail with exponent $\zeta = 1 - 2\mu/\sigma^2$. As the drift shrinks towards zero, $\zeta$ tends to one.
The law therefore says little about why cities grow: any process with random proportional growth, a floor and
almost no drift gives it, which is why the volume reads it as a shape, a valley with a leak, and not as evidence of a
particular cause.

**In [T]-Theory.** The Economics volume proves the mechanism (`Economics.random-growth-zipf`) on a ladder of sizes and reads it as a valley with a
leak: a hard wall at the floor, a floor that tilts gently down towards the wall (the drift, the only restoring
force), and a tail set by the balance of drift and noise
(`Economics.random-growth-zipf`).

**The method's verdict.** The mechanism is proved in its lattice form `kernel-verified`; the tail exponents of real
cities and fortunes are measured results `sourced`; the valley reading is the programme's `interpretive`.

## Fat tails and long memory in markets {#sec:bg-stylised-facts}

**The idea.** Daily stock returns are not the bell curve that geometric Brownian motion assumes. Large moves are far
more common: the chance of a move bigger than $x$ falls as $x^{-3}$, the inverse cubic law [@gopikrishnan1998inverse].
And calm and turbulent days cluster: the size of today's move predicts tomorrow's, over weeks and months, though the
moves' signs do not [@cont2001empirical]. Both are stylised facts, found in market after market.

**Worked through.** Under a bell curve a fall of five standard deviations comes about once in 14,000 years of trading;
under an inverse cubic tail it is a matter of years. The clustering shows in detrended fluctuation analysis: the absolute returns'
exponent comes out well above 0.5, long memory, while shuffling the same returns into a random order, which keeps their
sizes and destroys their order, brings it back to 0.5. The control decides whether the memory is in the order of the
days or only in their sizes.

**In [T]-Theory.** The Economics volume tests (`Economics.c1-inverse-cubic`) {{Val Economics.criticality-stocks | form=word}} large US stocks: the median tail
exponent lies near 3; volatility has long memory in all {{Val Economics.criticality-stocks | form=word}} (`Economics.c2-volatility-memory`), and shuffled it is gone
(`Economics.c3-shuffled-control`). These fit a market near criticality, but are not specific to it: the facts are what any
such model must reproduce, not evidence that only one does.

**The method's verdict.** The stylised facts are established `sourced`; the replication is `empirical-result`.

## Earthquakes: Gutenberg and Richter {#sec:bg-gr}

**The idea.** The number of earthquakes of magnitude at least $M$ falls as $\log N = a - bM$, with $b$ close to
1 [@gutenberg1944frequency]. Since the seismic moment grows as $10^{1.5M}$, a moment law $N \propto
M_0^{-\beta}$ gives $b = 1.5\beta$, so $b = 1$ needs $\beta = 2/3$.

**Worked through.** With $b = 1$ each step up in magnitude has ten times fewer earthquakes, and each releases about
$10^{1.5} \approx 32$ times more energy. The energy released in each magnitude bin therefore grows by about a factor of
three per step, and the year's total is dominated by its largest events: the many small earthquakes do not relieve
the stress the rare large ones release. The same law, with $b$ measured on a fault, gives the expected waiting time
for a large event from the rate of small ones, which is how seismic hazard is estimated; and a $b$ that drifts
lower on a fault, more large events relative to small, is studied as a sign of rising stress.

**In [T]-Theory.** $b \approx 1$, first claimed as derived from the field at a critical point; the documents
now call it what it is, a proposed reading of an empirical $b$ (ISS-130).

**The method's verdict.** `COID-GR-1`: exploratory, S1, two open assumptions: that the crust's universality
class has $\beta = 2/3$, and that $b$ grows with the gap $\Delta\lambda$; but $b \to 0$ as the gap closes, so
the book's two premises conflict at the critical point itself. Label `open-hypothesis`.

## Aftershocks: Omori and Utsu {#sec:bg-omori}

**The idea.** After a large earthquake the rate of aftershocks falls off with time as $n(t) = K/(t + c)^p$, with $p$
close to one: Omori's law, in Utsu's general form [@omori1894on; @utsu1961statistical]. The constant $c$ is a short
delay before the decay starts; $p$ sets how fast it goes.

**Worked through.** With $p = 1$ the number of aftershocks in each tenfold span of time is the same: as many between the
first and tenth day as between the tenth and the hundredth, and again between the hundredth and the thousandth. The
sequence slows but does not stop in any fixed time. With $p$ below one the total number of aftershocks, added up for
ever, has no limit, which matters for any model that counts how many earthquakes each earthquake triggers. A rate law
from the physics of friction, rate and state, gives $p = 1$ exactly, as a bound.

**In [T]-Theory.** The Geophysics volume proves the bound (`Geophysics.k-omori`) and registered that Switzerland's
aftershock sequences would give a $p$ whose interval contains one; stacked, 31 sequences gave $p = 0.85$, with an interval
from 0.69 to 0.99, just short (`Geophysics.k-omori-p`).

**The method's verdict.** Omori's law is one of seismology's most robust `sourced`; the bound is proved
`kernel-verified`; the Swiss test failed narrowly `empirical-result`.

## Earthquakes that trigger earthquakes: ETAS {#sec:bg-etas}

**The idea.** Hawkes described processes in which each event raises the rate of later ones [@hawkes1971spectra]; Ogata
built seismology's version, the epidemic-type aftershock sequence (ETAS) model: a steady background of independent
earthquakes, each of which triggers aftershocks at a rate decaying by Omori's law, and each aftershock triggering its
own [@ogata1988statistical]. The average number of direct offspring per event is the branching ratio $n$.

**Worked through.** If each earthquake has on average $n$ direct offspring, each background event leads in all to
$1 + n + n^2 + \dots = 1/(1 - n)$ events: with $n = 0.6$, two and a half, so 60 per cent of the catalogue is triggered.
At $n = 1$ the sum has no limit, the critical point of the cascade. And the branching ratio needs Omori's decay to add
up: with $p$ above one the triggered rate integrates to a finite number, with $p$ below one it does not, and $n$ is
infinite whatever else is fitted.

**In [T]-Theory.** The Geophysics volume reads a fault as a well whose barrier a stress step lowers. It proves that
rate-and-state friction and Kramers' escape jump by the same factor at the step (`Geophysics.k-jump`), but that the
aftershocks' decay is the barrier recovering, not Kramers' escape (`Geophysics.k-recovery`). Its registered ETAS test
on the Swiss catalogue failed because the fitted $p$ was 0.87, below one, so the branching ratio is infinite
(`Geophysics.k-etas-n`); what holds is that Swiss sequences decay more slowly than $1/t$ (`Geophysics.k-slow`). A second
test, that the Gutenberg–Richter $b$ rises with the gap $1 - n$, pointed the right way across cells and years and was
significant in neither (`Geophysics.gap-g1`, `Geophysics.gap-g2`).

**The method's verdict.** ETAS is seismology's standard clustering model `sourced`; the identities are proved
`kernel-verified`; the tests failed or held as stated `empirical-result`.

## Aftershocks in space: a propagator's decay? {#sec:bg-aftershock-space}

**The idea.** Aftershocks thin out with distance from their mainshock. Seismology describes the density as a power law,
flat inside a core and steep outside it, $(r^2 + d^2)^{-q}$ [@felzer2006decay]. The programme's field with a mass predicts
a different form, the Yukawa $e^{-r/\lambda}/r$ of the screened propagator. A large enough catalogue can tell the two apart.

**Worked through.** Seen from above, a Yukawa density puts $2\pi r \cdot e^{-r/\lambda}/r = 2\pi e^{-r/\lambda}$ of its
aftershocks in a thin ring at distance $r$: the $1/r$ cancels the ring's length, so the distances themselves are
exponentially distributed, with mean $\lambda$. A power law gives a heavier tail. Fit both to the distances by maximum
likelihood and compare them with the Akaike criterion, which charges the power law for its extra parameter; a
difference below 2 is no evidence either way.

**In [T]-Theory.** The Geophysics volume proves the ring's exponential (`Geophysics.a-ring`), then tests
(`Geophysics.a1-yukawa`) the two forms on the Swiss catalogue's 31 sequences: the power law wins by 0.19, so the
registered prediction fails by its letter, but the difference is no evidence either way (`Geophysics.a-undecided`). The
Yukawa range comes out under a kilometre, the size of the catalogue's location errors: the aftershocks sit inside the
resolution, and the shape of their decay cannot be read from them.

**The method's verdict.** The power law is seismology's `sourced`; the ring is `kernel-verified`; the test is
`empirical-result`, undecided.

## The Earth's response from its noise {#sec:bg-interferometry}

**The idea.** Correlate the ambient seismic noise recorded at two stations over weeks, and the correlation converges to
the Green's function between them: the record one station would make if the other were struck
[@campillo2003long; @shapiro2005high]. The ocean's microseisms supply the noise. The method recovers surface waves, whose
speed depends on period because longer waves reach deeper, stiffer rock: normal dispersion. A field with a mass, the
programme's Klein-Gordon form, disperses the other way.

**Worked through.** For the Klein-Gordon equation a wave obeys $\omega = v\sqrt{k^2 + m^2}$. Its group velocity is
$d\omega/dk = vk/\sqrt{k^2 + m^2}$: zero for very long waves, approaching $v$ for short ones, so higher frequencies travel
faster. Without mass every wave travels at $v$. A crust that stiffens with depth gives the reverse: the long-period waves,
sampling deeper, arrive first. Two stations 134 km apart give a clean test: measure the arrival in two period bands and
compare the speeds.

**In [T]-Theory.** The Geophysics volume tests (`Geophysics.noise-n1`) a month of noise between MUTEZ and PANIX: one clear
arrival at 49 s, 54.9 times above the noise, a Rayleigh wave at 2.73 km/s (`Geophysics.noise-speed`). Only the side facing
the noise's north-western sources carries it (`Geophysics.noise-n2`), and it grows with the stack while the other side
does not (`Geophysics.noise-n3`, `Geophysics.noise-acausal`). The Geophysics volume proves (`Geophysics.e-rises`) the
Klein-Gordon ordering, and tests (`Geophysics.e-normal`) it against the crust: the 10 to 20 s waves arrive at 2.85 km/s,
faster than the 5 to 10 s ones at 2.73, normal dispersion, the reverse of the Klein-Gordon form's
(`Geophysics.e-long-arrival` holds too). The Earth's answer here is a layered crust's, not a massive field's.

**The method's verdict.** Noise interferometry is established `sourced`; the dispersion law is `kernel-verified`; the
measurements are `empirical-result`.

## Why a soft valley rings {#sec:bg-site-response}

**The idea.** A shear wave rising through a soft layer of sediment over rock is reflected at the free surface and again
at the rock: the layer rings. Its first resonance is at a quarter wavelength, $f_0 = v/4h$ for a layer of thickness $h$
and shear velocity $v$. Shaking near $f_0$ is amplified, which is why basins are a seismic hazard. Ambient noise
measures it with no earthquake: the ratio of the horizontal to the vertical noise spectrum peaks near the fill's
fundamental [@nakamura1989method; @sesame2004guidelines].

**Worked through.** A hundred metres of fill with a shear velocity of 200 m/s rings at $200/(4 \times 100) = 0.5$ Hz.
Double the thickness and the note halves; stiffen the fill and it rises. So along a valley whose fill thickens towards a
lake, the peak frequency should fall downstream, and a station on bare rock should show no peak at all.

**In [T]-Theory.** The Geophysics volume proves the quarter-wavelength law (`Geophysics.w-quarter`) and that a thicker
layer rings lower (`Geophysics.w-thicker`), then tests (`Geophysics.w-valleys`) it in the Linth valley: Glarus and
Walenstadt ring clearly, at 2.43 Hz and 0.56 Hz, but Linthal does not, its largest ratio 1.53 (W1 fails). The rock station
shows no peak (`Geophysics.w-rock`), and the frequency falls downstream as registered (`Geophysics.w-downstream`), though
only Glarus and Walenstadt carry it. Walenstadt's fill is more than four times thicker than Glarus's for the same material
(`Geophysics.w-glarus`).

**The method's verdict.** Site response is standard seismology `sourced`; the law is `kernel-verified`; the test is
`empirical-result`, W1 refuted at the head of the valley.

## Does the crust remember the rain? {#sec:bg-coda}

**The idea.** The programme's memory kernel, $K(\tau) = K_0 e^{-\tau/\tau_m}$, says a field remembers a disturbance for a
time $\tau_m$. The crust offers a direct measurement: correlating the noise between one station's components each day
gives a coda of waves scattered through the rock, and a change $\delta v/v$ in the rock's speed stretches the coda by that
fraction [@sens2006passive]. Rain raises the pore pressure, the speed drops, and it recovers as the water drains: a
response equal to the rain convolved with a kernel whose time is a memory.

**Worked through.** With a memory of four days, a day's rain lowers the speed that day, and by a factor $e^{-1/4} \approx
0.78$ less each day after: about a third of the effect remains after four days, a twentieth after twelve. Three models
compete, each with the seasons in it: no rain, rain through the kernel, and same-day rain only. The kernel must beat no
rain and same-day rain by at least 10 in the Akaike criterion to count as memory.

**In [T]-Theory.** The Geophysics volume tests (`Geophysics.c1-measured`) the method at station CH.WGT near Glarus over
2021 to 2023: at 0.1 to 0.4 Hz only 172 of 1,095 days pass, and the speed scatters ten times more than a hydrological
signal (`Geophysics.c-band`); the kernel fails (`Geophysics.c2-rain` refuted). The Geophysics volume tests
(`Geophysics.c2-c1-measured`) it again at 1 to 5 Hz, where the measurement works on 1,020 days; the best kernel has the
right sign and a memory of 134 days, but improves on no rain by only 2.9 (`Geophysics.c2-c2-rain` refuted) and predicts
2023 no better than the seasons (`Geophysics.c2-c4-forecast` refuted). At this station the crust shows no rain memory
the method can see (`Geophysics.c2-crust`).

**The method's verdict.** The method is established `sourced`; the kernel's properties are `kernel-verified`; the verdicts
are `empirical-result`, the memory unmeasured here.

## Segregation without prejudice: Schelling {#sec:bg-schelling}

**The idea.** Schelling put two kinds of people on a grid and let each move whenever too few of its neighbours were
like it [@schelling1971dynamic; @schelling1978micromotives]. Even when everyone is content to be in a minority, wanting
only a third of their neighbours to be like them, the grid sorts itself into almost wholly separate districts. Mild
individual preferences can produce an extreme collective pattern that nobody chose.

**Worked through.** Start mixed and let one person leave a block where they are now outnumbered. Their departure
makes the block's majority larger for those who stay, so a second person of the same kind crosses their own
threshold and leaves, and the block tips. The arithmetic is the whole mechanism: every majority departure raises the
minority's share, so once a neighbourhood passes its residents' tolerance it keeps moving the same way. Nothing in it
needs a price, a law or a strong preference, only a flow and a threshold.

**In [T]-Theory.** The Social Science volume proves the one-way run (`SocialScience.tipping-runs-one-way`) and reads it
as a valley that, once entered, deepens.

**The method's verdict.** Schelling's result is classic and robust `sourced`; the one-way run is proved
`kernel-verified`; real cities sort for many reasons besides this one `interpretive`.

## Tipping a convention: committed minorities {#sec:bg-centola}

**The idea.** Centola and colleagues ran online groups that settled on a name for a picture, then planted a committed
minority that always used another. Below about a quarter the convention held; at a quarter it tipped
[@centola2018experimental]. In a naming game where each person remembers a few past encounters, the share needed to
tip depends on how long the memory is.

**Worked through.** With no memory, a person adopts whatever name they last heard, and a single committed agent among
twenty-four can eventually swing the whole group, as one bird can turn a flock. With memory, a person keeps the name
they have heard most often in recent encounters, so a newcomer's name must be heard repeatedly before it is taken up;
the longer the memory, the larger the committed share needed.

**In [T]-Theory.** The Social Science volume ran the naming game in simulation and registered three checks: the
tipping share never falls as the memory lengthens (`SocialScience.c1-memory-deepens`); without memory one agent in
{{Val SocialScience.naming-agents | form=word}} tips it (`SocialScience.c3-memoryless-flock`); and some memory length puts the tipping point at a quarter,
which it does at memories of nine to {{Val SocialScience.naming-quarter-hi | form=word}} encounters (`SocialScience.c2-memory-quarter`).

**The method's verdict.** Centola's experiment is published `sourced`; the simulation's results are `simulated`.
Read on the experiment's own trials, the Social Science volume found (`SocialScience.l1-flock-transfers`) that the flock's four per cent does not transfer to
people, five of ten trials with {{Val SocialScience.conventions-held-lo}} to {{Val SocialScience.conventions-held-hi}} per cent committed holding firm, while the
paper's quarter does (`SocialScience.l2-centola-threshold`): people need at least five times the flock's share
(`SocialScience.l3-five-times`). A convention, in Lewis's sense, is a self-sustaining solution to coordination
[@lewis1969convention]; memory is what makes it hard to overturn.

## Two clocks of collective memory {#sec:bg-memory-clocks}

**The idea.** Societies remember in two ways: by talk, among people who knew the person or the event, and by record,
in books, monuments and archives. Candia and colleagues found that the attention paid to people and works after their
peak falls in two stages, a fast decline while living memory fades and a slow one once the record carries it, the two
summed [@candia2019universal].

**Worked through.** Picture a pulse of talk after a death. Communicative memory fades within years; as it does, some of
it is written down, and that written share fades over decades. The attention measured later is the sum of the two
channels: it falls steeply at first, then bends and falls slowly, and the bend comes where the talk hands over to the
record. Someone followed by more people in life should bend later, because the talk lasts longer.

**In [T]-Theory.** The Social Science volume proves (`SocialScience.memory-two-clocks`) the two-clock response, starting at nothing, positive ever after,
its late decay at the slow channel's rate, and finds the bend later for people
followed by more in life (`SocialScience.communicative-clock-witnesses`).

**The method's verdict.** The two-stage decay is a published finding `sourced`; the model's shape is proved
`kernel-verified`.

## A barrier in a price: the equity default swap {#sec:bg-eds}

**The idea.** The standard model of a stock price, geometric Brownian motion, lets the logarithm of the price wander
with a steady drift and a fixed volatility. How often such a price falls to a barrier within a given time follows from
the reflection principle, and that probability prices barrier contracts. The equity default swap, introduced around
2003, pays if a stock ever falls to 30 per cent of its starting price within the contract's life, usually five years
[@medova2005pricing].

**Worked through.** For a log price that drifts at $\nu$ per year with volatility $\sigma$, the chance of touching a level
$a$ below the start within $T$ years is $N\big((a - \nu T)/\sigma\sqrt T\big) + e^{2\nu a/\sigma^2} N\big((a + \nu T)/\sigma\sqrt T\big)$,
with $N$ the normal distribution. Take 30 per cent volatility, no expected growth ($\nu = -\sigma^2/2$), and the
barrier at 30 per cent of the start ($a = \ln 0.3$) over five years: the two terms are about 0.072 and 0.055, so the
stock touches the barrier about one time in eight. Heavier tails and volatility that clusters would make the touch more
likely than this; that is the claim a record can test.

**In [T]-Theory.** The Economics volume reads the barrier as a valley's rim drawn in the price and registered three
tests on twenty large US stocks from 1982 to 2025. All three failed: {{Val Economics.eds-observed}} falls to the barrier against the random walk's
{{Val Economics.eds-expected}} (`Economics.e1-more-than-gbm`, `Economics.e2-twice-gbm`), and {{Val Economics.eds-below | form=word}} of the twenty stocks fell less often than
expected (`Economics.e3-most-stocks-above`). The falls were concentrated in five stocks, which clustered volatility
would give, but that was not the registered test.

**Where it came up.** On 13 December 2026: [the equity default swap of 2003, whose trader model the author had
written]{.chat ref="20261127_033130" p="784-787"}; the volume uses public sources only.

**The method's verdict.** Barrier probabilities under the random walk are standard `sourced`; the registered tests
failed `empirical-result`.

## Following the crowd: information cascades {#sec:bg-cascade}

**The idea.** Bikhchandani, Hirshleifer and Welch showed how rational people can stop using their own information:
each sees a private signal and the choices of those before them, and once the earlier choices outweigh any single
signal, everyone after follows the crowd whatever they privately see [@bikhchandani1992theory]. The cascade can be
wrong, and fragile, because it carries less information than it seems to.

**Worked through.** Each person's signal is right with probability $q$. The first two act on their own signals; if both
chose the same, the third's signal can no longer outweigh them, and a cascade starts. Starting with no evidence, the
crowd ends in the right cascade with probability $q^2/(q^2 + (1 - q)^2)$: for signals right 60 per cent of the time,
about 69 per cent, so roughly one crowd in three marches confidently the wrong way. A single public piece of
contrary evidence can break it, since the cascade rests on two signals only.

**In [T]-Theory.** The Economics volume proves the odds (`Economics.cascade-odds`) and reads the cascade as a valley
the crowd falls into early, deep in appearance and shallow in information.

**The method's verdict.** The model is standard `sourced`; the odds are proved `kernel-verified`.

## Bank runs: Diamond and Dybvig {#sec:bg-bankrun}

**The idea.** A bank turns deposits that can be withdrawn at any time into loans that pay off later. Diamond and
Dybvig showed that this gives two equilibria: if nobody runs, waiting is best and the bank pays everyone; if enough
others run, running is best, because the bank must sell its long assets early at a loss [@diamond1983bank]. The run
is a self-fulfilling expectation, not a sign of a bad bank.

**Worked through.** Let the long asset pay $R > 1$ if held and $L < 1$ if sold early. The library's theorem gives the
fraction of depositors running beyond which running pays more than waiting: $L(R - 1)/(R - L)$. With $R = 1.5$ and $L =
0.8$ that is about 0.57. The threshold lies strictly between zero and $L$, so the bank tips into a run before it is
anywhere near insolvent: a partial run is enough. Deposit insurance works by removing the bad valley, since an
insured depositor gains nothing by running.

**In [T]-Theory.** The Economics volume proves the two valleys and the threshold (`Economics.bank-run-two-valleys`)
and reads the run as a fold reached by expectation rather than by loss.

**The method's verdict.** The model is a cornerstone of banking theory `sourced`; the threshold is proved
`kernel-verified`.

## Warnings before a tipping point {#sec:bg-warning}

**The idea.** As a valley flattens towards a fold, a system recovers more slowly from small disturbances. That
critical slowing down leaves signatures in its record: its fluctuations grow, and each moment looks more like the
one before, the lag-one autocorrelation rising towards one [@scheffer2009early]. They have been found before shifts
in lakes, in climate records and in laboratory populations.

**Worked through.** For a state relaxing at rate $\lambda$ and shaken by noise, sampled every $\Delta t$, the lag-one
autocorrelation is $e^{-\lambda\Delta t}$ and the variance grows as $1/\lambda$. As the fold approaches, $\lambda$ falls
towards zero: a recovery rate halved doubles the variance and pushes the autocorrelation up, from 0.61 to 0.78 when
$\lambda\Delta t$ falls from 0.5 to 0.25. The signal is only as good as the assumption that the shift is a fold
approached slowly; a jump caused by a sudden shock gives no warning at all.

**In [T]-Theory.** The Economics volume registered the warnings before large market falls and did not find the slowing
(`Economics.p2-slowing-down`): on those data the falls gave no sign of a flattening valley. The Economics volume finds
(`Economics.p1-variance-precursor`) what does come first: before {{Val Economics.precursors-events}} large falls in twenty stocks the variance was
raised in {{Val Economics.precursors-variance-pct}} per cent, the autocorrelation in only {{Val Economics.precursors-autocorr-pct}}: turbulence, not critical slowing down. Before four of six
market-wide falls from 2008 to 2025 the stocks' mean correlation was above ordinary (`Economics.k1-correlation-precursor`),
and so was the largest eigenvalue's share of their correlation matrix (`Economics.k2-spectral-precursor`), both on the
boundary and neither before March 2020 or January 2022. The Complex Systems volume
tests (`ComplexSystems.e1-holocene`) them on Greenland's ice, the NGRIP record [@rasmussen2014stratigraphic], before the
Holocene's onset and the Dansgaard-Oeschger warmings of the last ice age, where a fold had been argued and disputed
[@dakos2008slowing; @ditlevsen2010tipping]. Before none of the {{Val ComplexSystems.ew-warmings | form=word}} warmings does the autocorrelation rise
significantly, and before the Holocene it falls; its trend is positive before 6 of 14, as chance gives
(`ComplexSystems.e-none`). The warmings read as noise-induced jumps, not critical crossings.

**The method's verdict.** The indicators are established for slow folds `sourced`; their failure before market falls
and before the ice-age warmings is the volumes' result `empirical-result`.

## Self-organised criticality: Bak's sandpile {#sec:bg-soc}

**The idea.** Some systems drive themselves to a critical point with no one tuning them. Bak, Tang and Wiesenfeld's
sandpile is the model: grains dropped one at a time, a site toppling when it holds four and passing one grain to each
neighbour [@bak1987self]. The pile settles into a state where an added grain may do nothing or start an avalanche of
any size, the sizes following a power law. Bak and Tang proposed earthquakes as an example [@bak1989earthquakes].

**Worked through.** Drop grains on the middle of a small grid. At first nothing topples. As sites fill, single
topplings start, then chains, and the pile stops growing on average: each grain added is, in the long run, one grain
lost at the edge. In that state the avalanche sizes have no typical scale, small ones common and large ones rare in
a fixed ratio, which is the same shape as Gutenberg and Richter's law in the entry above.

**In [T]-Theory.** The programme's critical points are tuned by a control parameter; self-organised criticality is the
case where the system finds the point itself. The Economics volume sets out what a claim of criticality in markets
must supply before it can be tested (`Economics.financial-criticality-requires-order`).

**The method's verdict.** The sandpile is a standard model `sourced`; whether a given system is self-organised critical
is decided by data, and often disputed `interpretive`.

## Why waiting times have long tails {#sec:bg-priority}

**The idea.** Barabási showed that when a person handles tasks by priority, always doing the most urgent first, the
waiting times of the tasks follow a heavy-tailed distribution, most handled at once and a few left for very long
[@barabasi2005origin]. The heavy tail of email replies and of letters needs no special psychology, only a queue.

**Worked through.** Keep a list of two tasks. Each step, do the more urgent one with high probability and add a new
task with a random urgency. A task that arrives with high urgency is done next; one with low urgency waits until
nothing more urgent arrives, which may be a long time. In the limit of always choosing the most urgent, the waiting
times fall off as a power law with exponent near one, the same shape whatever the tasks are.

**In [T]-Theory.** The Evolution, Book 0, found that the programme's own ideas waited with a heavy tail, and named this
account as its rival: priorities alone would give the same shape (`TheEvolution.d1-heavy-tail`).

**The method's verdict.** The mechanism is established `sourced`; that the programme's history fits it as well as its
own reading is the book's honest conclusion `interpretive`.

## Arrow's theorem {#sec:bg-arrow}

**The idea.** Arrow proved that with three or more options no method of combining individual rankings into a social
ranking can satisfy a few mild conditions at once: respect unanimous preferences, rank two options by how people rank
those two alone, and not simply copy one person [@arrow1951social]. Only a dictatorship meets the first two.

**Worked through.** Condorcet's paradox shows the trouble. Three voters rank A above B above C, B above C above A, and C
above A above B. A majority prefers A to B, a majority B to C, and a majority C to A: the majority's ranking goes round
in a circle, and there is no option it prefers to all others. Arrow's theorem says that no clever rule avoids every
such failure under his conditions; each real voting system gives one of them up.

How often the trouble arises in practice is a separate, empirical question. The PPE volume registered it on {{Val PPE.elections}} real
ranked-ballot elections: {{Val PPE.elections-winner}} have a Condorcet winner (`PPE.v1-condorcet-winners`), and in {{Val PPE.elections-acyclic}} the majority relation has
no cycle at all, so majority has a landscape (`PPE.v2-majority-acyclic`); the cycles sit mostly in small elections.
Arrow's impossibility is a statement about every possible profile; real electorates mostly avoid the profiles that
trigger it.

**In [T]-Theory.** The PPE volume uses the theorem as the limit on simple preference aggregation
(`PPE.arrow-theorem-blocks-simple`). The theorem has been machine-checked elsewhere [@liang2026arrow]; in the
programme's library it is stated and left open until that proof is imported (`SocialChoice.arrow`).

**Where it came up.** On 14 December 2026, among the first half's loose ends: [Arrow's theorem, to be proved in the
programme's own way as a night's job]{.chat ref="20261127_033130" p="851-855"}. It is still open in the library.

**The method's verdict.** A theorem `sourced`; in the programme's library, stated and not yet proved
`open-hypothesis`.

## Proportionate punishment: von Hirsch {#sec:bg-proportionality}

**The idea.** Von Hirsch's account of sentencing ranks crimes by their seriousness, which combines the harm done and
the offender's culpability, and asks that punishments be ranked the same way: more serious crimes punished more
severely, equally serious ones equally [@vonhirsch1992proportionality]. It fixes an order, not an amount.

**Worked through.** Take two levels of harm and two of culpability, four cells. Ranking strictly by both puts low harm
with low culpability at the bottom and high with high at the top. It does not say which of the two middle cells is
worse, high harm with low culpability or low harm with high culpability: either order respects the ranking. Deciding
it means choosing how much culpability is worth in harm, a rate the theory leaves open. Sentencing guidelines supply
one, and the English guidelines weigh the two roughly one for one.

**In [T]-Theory.** The Law volume proves that the rate is free (`Proportionality.tradeoff-free`), the first of the
shape-and-rate proofs.

**The method's verdict.** The account is standard in sentencing theory `sourced`; the freedom is proved
`kernel-verified`.

## Bargaining and comparing people: Nash, Harsanyi and Sen {#sec:bg-bargaining}

**The idea.** To add people's well-being one needs a common unit for it, and whether such comparisons make sense is
one of economics' oldest disputes [@harsanyi1955cardinal; @sen1970impossibility]. Nash found a way round it for two
parties dividing a gain: choose the division that maximises the product of each party's gain over what they would
get with no agreement [@nash1950bargaining]. The product is unchanged in its verdict if either party's gains are
measured in other units.

**Worked through.** Two people divide a pound, with nothing if they disagree. If each values money linearly, the sum
of their gains is the same for every division and picks none; the product $x(1 - x)$ picks half each. Now count the
second person's gain in units of fifty pence: the sum $x + 2(1 - x)$ now favours giving everything to the second, and counted in
units of two pounds, $x + (1 - x)/2$, it favours the first. The product, $2x(1 - x)$ or $x(1 - x)/2$, still picks half
each. A sum needs a common unit; a product does not.

**In [T]-Theory.** The PPE volume proves both halves (`Bargaining.units`) and that the summed social landscape needs
people's differences in a common unit but not their levels (`SocialChoice.landscape-sum-levels-free`).

**The method's verdict.** Standard results `sourced`; the library's versions proved `kernel-verified`.

## Capabilities and the liberal paradox: Sen {#sec:bg-sen}

**The idea.** Sen argued that well-being is better judged by capabilities, what a person is actually able to do and
be, than by income or by satisfaction [@sen1985commodities; @sen1999development]. And he proved that no rule for
social choice can respect unanimous preferences, give each person the final say over at least one private matter of
their own, and work for every pattern of preferences, all at once: the liberal paradox [@sen1970impossibility].

**Worked through.** Sen's own example of the first point is a bicycle: it gives mobility to someone who can ride, and
nothing to someone who cannot, so counting bicycles counts the wrong thing. His example of the paradox is a book that
a prude wishes no one read, and least of all the other person, and that a lewd reader wishes the prude would read. Both
prefer the prude reading it to the lewd reader reading it. But the prude's right over his own reading puts no one
reading above the prude reading, and the lewd reader's right over hers puts her reading above no one reading. With
unanimity the three choices then go round in a circle, and none is best: unanimity and personal liberty collide.

**In [T]-Theory.** The PPE volume reads capabilities as valleys a person can reach by feasible paths
(`PPE.capabilities-analogised-accessible-valued`), and takes the liberal paradox as a constraint on reading welfare as
a single landscape (`PPE.sen-liberal-paradox-capability`).

**The method's verdict.** Sen's results are foundational in welfare economics `sourced`; the valley reading is the
programme's `interpretive`.

## Cooperation and punishment in groups {#sec:bg-public-goods}

**The idea.** In a public-goods game each member of a group decides how much to put into a common pot, which is
multiplied and shared equally; everyone gains most if all contribute, but each gains more by keeping their own share.
In repeated anonymous play contributions slide towards nothing; when members can pay to punish low contributors, many
groups hold up or recover. Across societies the pattern varies, including punishment aimed at the generous
[@herrmann2008antisocial]. Ostrom showed how real communities sustain shared resources with rules, monitoring and
graduated sanctions [@ostrom1990governing].

**Worked through.** With four members and a multiplier of 1.6, each token put in returns 0.4 to its giver and 1.6 in
total to the group. Keeping it always pays the individual 0.6 more, yet four givers each gain 0.6 net over four
keepers. Most people are conditional cooperators, giving about what they expect others to give, so a few free riders
pull the expectation down round by round: the slide. Punishment changes the sum for the free rider and gives the
conditional cooperators a reason to keep giving.

**In [T]-Theory.** The PPE volume reads the outcomes as basins and registered three tests. Without punishment
anonymous groups slide (`PPE.g1-groups-slide`); with punishment their endings are bimodal, a cooperative basin
(`PPE.g3-punishment-basins`). Whether groups already have a cooperative basin before punishment differed between
datasets: present on one, absent on the other (`PPE.g2-groups-no-basins`), so punishment deepens or creates the basin.

**The method's verdict.** The experimental regularities are well established `sourced`; the volume's results are
`empirical-result`, the landscape describing the outcomes better than it settles the mechanism.

## Why cooperation decays: conditional cooperators {#sec:bg-conditional}

**The idea.** In a public goods game without punishment, contributions start near half and drift down round by round.
Fischbacher, Gächter and Fehr asked subjects how much they would give for each amount the others gave, and found about
half were conditional cooperators: they give more when others give more, but less than one for one
[@fischbacher2001conditional]. A group of such people slides, because each round everyone gives a little less than the
average they saw.

**Worked through.** Write the response as next contribution $= a + b \times$ (the others' last average). With
$a = 2$ tokens and $b = 0.5$, a group starting at 10 gives 7 next round, then 5.5, then 4.75, closing on 4: the fixed
point $a/(1-b)$. Each round halves the distance to it. A group starting at 0 climbs to the same 4. With $b$ between 0
and 1 there is one valley, and where it lies is set by the constant $a$, not by where the group began.

**In [T]-Theory.** The PPE volume proves the contraction (`PPE.linear-response-contracts`): a linear response with a
slope between zero and one has a single basin. The PPE volume tests (`PPE.c1-imperfect-conditional`) the response on
Herrmann, Thöni and Gächter's sixteen subject pools [@herrmann2008antisocial]: the median slope without punishment is
{{Val PPE.cc-median-slope}}, imperfect conditional cooperation, as registered. Half the subjects respond at half or more, but only 7 per cent
free-ride (`PPE.c2-types` refuted on its second part), and the most responsive pools end lowest, not highest
(`PPE.c3-responsive-pools-cooperate` refuted), because a shared decline inflates the slopes. The PPE volume tests
(`PPE.k2-mostly-steps`) whether punishment bends the response into a step: a step fits better than a line for {{Val PPE.steps-with-pct}} per cent
with punishment, but for {{Val PPE.steps-without-pct}} per cent without (`PPE.k1-punishment-steps` refuted). Punishment raised the constant, with
193 subjects giving everything in every round, rather than bending the response.

**The method's verdict.** The behaviour is well established `sourced`; the contraction is `kernel-verified`; the
verdicts on the data are `empirical-result`.

## Counting poverty: Alkire and Foster {#sec:bg-mpi}

**The idea.** Poverty measured by income misses what income does not buy: schooling, clean water, a floor that is not
earth. Alkire and Foster's method counts deprivations instead [@alkire2011counting]. Each household is scored across ten
indicators in health, schooling and living standards, weighted so the three dimensions count equally; a person whose
score reaches a third is poor. The global Multidimensional Poverty Index of UNDP and OPHI reports it for over a hundred
countries [@undp2025mpi].

**Worked through.** The index multiplies two numbers. The headcount $H$ is the share of people who are poor; the
intensity $A$ is the average score among them. If 40 per cent are poor and the poor are deprived in, on average, half
the weighted indicators, the index is $0.4 \times 0.5 = 0.2$. Two countries with the same index can differ: 40 per cent
poor at half, or 50 per cent at 0.4. The table also reports those *vulnerable*: scores between a fifth and a third, near
the line but outside it.

**In [T]-Theory.** The PPE volume tests (`PPE.m1-wider-deeper`) a landscape reading on the 109 countries of the 2025
table: where poverty's basin is wider it is deeper, headcount and intensity rank-correlating at about {{Val PPE.poverty-rho-intensity}}. The risky
prediction concerned the rim (`PPE.m2-rim-ridge`): the vulnerable share rises with the headcount where poverty is rare
(about {{Val PPE.poverty-rho-low}}, below 20 per cent) and falls where it is common (about −0.57, above 50), so the ridge is most crowded where
the basin is half full. The income and multidimensional headcounts agree at about {{Val PPE.poverty-rho-income}} (`PPE.m3-income-agrees`), yet
differ by more than fifteen points in {{Val PPE.poverty-apart}} of {{Val PPE.poverty-both-n}} countries.

**The method's verdict.** The index is standard `sourced`; the verdicts are `empirical-result`; the basin and its rim are
`interpretive`.

## Fast and slow trust {#sec:bg-legitimacy}

**The idea.** If a legitimate order sits in a valley, losing legitimacy is a fall over a barrier, abrupt, and regaining
it a climb, slow. Two kinds of measure can test that. The World Bank's Worldwide Governance Indicators combine surveys and
expert assessments into yearly estimates of governance for over two hundred economies [@worldbank2026wgi]; polls of
citizens' confidence in their government move faster [@owid2026trust]. A fall that is abrupt shows as one large step;
a slide as many small ones.

**Worked through.** Suppose a country's rule-of-law score falls by 1.0 over six years. If 0.6 of it came in one year, the
largest single fall carries more than half the total: a collapse. If no year carried more than 0.2, it slid. Count the
large declines and ask in how many the biggest year carries half: that is the test of abruptness, and it needs no model
of why the fall happened.

**In [T]-Theory.** The PPE volume tests (`PPE.l1-abrupt-falls`) abruptness on the governance indicators, and it fails:
large annual rises outnumber falls in voice and accountability, and only {{Val PPE.legit-sudden-pct}} per cent of large declines are mostly one
year (`PPE.l3-sudden-collapse` refuted). Institutions slide. The rule of law's ranking of countries persists, Spearman
{{Val PPE.legit-rho}} from 2002 to 2025 (`PPE.l2-persistence`). The PPE volume tests (`PPE.d1-citizens-fell`) the two clocks after the
euro-area crises: citizens' trust fell ten points or more in four of five countries; where both measures fell, the
experts' rating recovered faster in two of three (`PPE.d2-experts-recover-faster`), Ireland the exception; and citizens
regained {{Val PPE.trust-citizens-mean}} per cent of their fall by 2019 on average (`PPE.d3-citizens-under-half`). Greece's citizens fell from {{Val PPE.trust-greece-before}} to
{{Val PPE.trust-greece-low}} per cent and regained {{Val PPE.trust-greece-citizens}} per cent of it; its experts' rating regained {{Val PPE.trust-ireland-before}}.

**The method's verdict.** The indicators are standard `sourced`; the verdicts are `empirical-result`, on few countries;
whether a smoothed composite can show abruptness at all is a limit the PPE volume states.

## Regimes and their walls {#sec:bg-regimes}

**The idea.** Closed autocracy and liberal democracy may be two basins, with hybrid regimes on the ridge between: held
elections that are not quite free. Political scientists have argued that such semi-democracies are less durable than
either end [@knutsen2015institutional]. The third wave of autocratisation, democracies emptied from inside rather than
overthrown, suggests a mechanism: the walls (courts, parliaments) are lowered before the elections go
[@luhrmann2019third].

**Worked through.** Put V-Dem's electoral democracy index, from 0 to 1, into thirds. If the middle is a ridge, it should
hold fewer countries than either end, and the countries that start there should move more over twenty years. For the
walls, date when each series first falls by 0.1 below its 2004 value: if the courts cross before the electoral index does
in most declining countries, the walls fell first.

**In [T]-Theory.** The PPE volume tests (`PPE.r1-two-basins`) the ridge on 174 countries: in 2024 the middle third holds
fewer countries than either end, but only by one. Countries in the middle in 2004 moved by 0.15 or more more often, {{Val PPE.regimes-mid-pct}}
per cent, than the low third, {{Val PPE.regimes-low-pct}}, or the high third, {{Val PPE.regimes-high-pct}} (`PPE.r2-ridge-unstable`), and the two years rank-correlate at
about {{Val PPE.regimes-rho}} (`PPE.r3-persistence`). All nine large moves out of the high third were falls. The PPE volume tests
(`PPE.w1-judicial-first`) the walls and finds the mechanism fails as a general law: among {{Val PPE.walls-fell}} declining countries the courts
fell first in only 7, and parliaments in 6 of {{Val PPE.walls-leg-n}} (`PPE.w2-legislative-first` refuted); among the risers the index rose
first in {{Val PPE.walls-rise-first}} of {{Val PPE.walls-rise-n}} (`PPE.w3-index-first-on-the-rise`), in 8 of them because the courts never moved.

**The method's verdict.** The data are standard `sourced`; the verdicts are `empirical-result`, W1 and W2 refuted; the
two basins are weakly supported `interpretive`.

## History's hold: settler mortality {#sec:bg-ajr}

**The idea.** Acemoglu, Johnson and Robinson argued that where European settlers died at high rates, colonisers built
institutions to extract rather than to settle, and that those institutions persisted after independence and still shape
how countries are governed [@acemoglu2001colonial]. Their measure was the mortality of soldiers, bishops and sailors two
centuries ago, set against protection from expropriation in 1985 to 1995. The mortality figures are contested
[@albouy2012colonial].

**Worked through.** The test is two rank correlations and a comparison. Rank 64 former colonies by settler mortality, and
again by their institutions in 1985 to 1995: a strongly negative correlation is AJR's first stage. Rank them again by the
rule of law today. If history acts on the landscape rather than on a passing state, the second correlation should be no
weaker than the first, thirty years later.

**In [T]-Theory.** The PPE volume tests (`PPE.s1-mortality-institutions`) AJR's first stage as a check, about −0.46;
settler mortality still predicts the rule of law in the latest year, about −0.48 (`PPE.s2-mortality-rule-of-law-today`);
and history's hold has not faded (`PPE.s3-history-holds`). These are rank correlations, the reduced form of the
argument: they show the association persists, not that it is causal, which AJR's instrumental-variables design argues.

**The method's verdict.** The thesis and its data are `sourced`, and contested; the verdicts are `empirical-result`.

## What makes a rule law: Hart {#sec:bg-hart}

**The idea.** Hart distinguished the rules that tell people what to do from the rules about those rules: rules for
recognising which rules are law, for changing them, and for deciding disputes under them [@hart1961concept]. A legal
system is the union of the two; its rule of recognition is the test officials actually use to tell law from other
rules.

**Worked through.** A statute is law in the United Kingdom because it was passed by Parliament and given assent, and
that is the rule of recognition at work: nobody checks the statute's wisdom to decide whether it is law. A custom
becomes law when courts begin to apply it. A club's rules can bind its members without being law at all, because no
court's rule of recognition counts them. The test is a practice, not a rule written anywhere, which is why Hart's
critics, Dworkin first, argued that principles also bind judges [@dworkin1986laws].

**In [T]-Theory.** The Law volume finds (`Law.hart-rule-recognition-maps`) that the rule of recognition maps only partly onto the programme's
meta-constraints: a constraint on which constraints count captures its form, not
its grounding in what officials do.

**The method's verdict.** Hart's account is standard jurisprudence `sourced`; the partial mapping is the programme's
`interpretive`.

## Fair risk scores: Chouldechova's identity {#sec:bg-fairness}

**The idea.** A risk score sorts people into high and low risk of reoffending. Three kinds of fairness can be asked of
it: that a high score means the same risk in every group (equal predictive value), and that each group's errors come
at equal rates, wrongly flagged (false positives) and wrongly cleared (false negatives). Chouldechova proved that
when groups reoffend at different rates no score can have all three [@chouldechova2017fair]; ProPublica's study of
the COMPAS score had found unequal false positive rates [@angwin2016machinebias].

**Worked through.** The identity is $\text{FPR} = \dfrac{p}{1 - p}\cdot\dfrac{1 - \text{PPV}}{\text{PPV}}\cdot(1 - \text{FNR})$, with
$p$ a group's base rate. Hold the predictive value at 0.6 and the false negative rate at 0.3 in two groups whose base
rates are 0.5 and 0.3: the false positive rates come out at 0.47 and 0.20. Equal predictive value forces unequal false
alarms whenever base rates differ; equal false alarms force unequal predictive values. Which to equalise is a choice
about values, not a technical fix.

**In [T]-Theory.** The Law volume checked the identity on ProPublica's records, where it holds exactly
(`Law.g1-compas-identity`), confirmed the general score's false positive gap, 0.42 against 0.22
(`Law.g2-compas-fpr-gap`), and on the violent score registered a gap in false positives, which held at 0.31 against
0.15 (`Law.v1-violent-fpr-gap`), and closeness of predictive values, which failed, 0.35 against 0.24
(`Law.v2-violent-ppv-close`).

**The method's verdict.** The identity is a theorem `sourced`; the checks on the records are `empirical-result`.

## Record as desert or as prediction {#sec:bg-record}

**The idea.** Sentencing guidelines raise a sentence with the offender's criminal history. On a desert account, the
record adds to blame, and how much it may add is contested; on a forward-looking account, the record matters because it
predicts reoffending, and it should weigh no more than it predicts. The US guidelines sort offenders into six
criminal-history categories [@ussc2024guidelines], and the Sentencing Commission's follow-up of offenders released in
2005 measured how often each category was rearrested within eight years [@ussc2016recidivism].

**Worked through.** The forward-looking test is a comparison of two ratios. Divide the worst category's rearrest rate
by the first offender's: that is how much more risk the worst record predicts. Divide the minimum sentence the table
gives the worst record by the first offender's minimum at the same offence level: that is how much more the table
weighs the record. Where the second ratio exceeds the first, the table punishes record beyond the risk it predicts.

**In [T]-Theory.** The Law volume registered the test. Rearrest rises with every category, from {{Val Law.forward-i}} to {{Val Law.forward-vi}} per cent, so
the worst record predicts {{Val Law.forward-risk-ratio}} times the first offender's risk (`Law.f1-rearrest-rises`). At offence level 15 the
table weighs it {{Val Law.forward-table-15}} times, just within (`Law.f2-forward-bounded-at-15`), and at level 38 only {{Val Law.forward-table-38}} times, well within
(`Law.f3-forward-under-at-top`). On the forward-looking theory the table passes where the desert theory had found it
worst.

**The method's verdict.** The data are official `sourced`; the verdicts are `empirical-result`. Which theory of record
is right is not a question the data settle.

## How much a record may weigh: two American grids {#sec:bg-record-weight}

**The idea.** Desert allows a record some weight: a first offender may be given credit, a lapse forgiven, and the credit
lost as offences repeat. On von Hirsch's account the loss is progressive and limited
[@vonhirsch1992proportionality]. However long the record, it should not count for more than the seriousness of the
offence. So a desert law has two limits on record that can be checked: how much the worst record multiplies the first
offender's sentence, and how many steps of seriousness it is worth.

**Worked through.** In the US federal table [@ussc2024guidelines] a first offender at offence level 15 faces a minimum
of 18 months and the worst record (category VI) 41. The first limit asks for the ratio, 41 over 18, or 2.28: more than
double. The second asks where 41 months falls for a first offender: at level 22, seven levels up. If the worst record may
be worth at most four levels of seriousness, the table gives it nearly twice that. Minnesota's grid, the oldest of the
state guidelines, answers the same two questions in presumptive months for eleven severity levels and seven history
scores.

**In [T]-Theory.** The Law volume tests rank-ordering (`Law.p1-rank-ordering`), which holds everywhere, among four
checks registered before the federal table was read; the minimum rises by a near-constant 10 to 17 per cent a level, a
geometric scale (`Law.p2-spacing`); but the worst record's minimum is more than twice the first offender's up to level 22
(`Law.p3-record-limited` refuted), and it is worth more than four levels at every one of the twenty levels tested
(`Law.p4-record-below-seriousness` refuted). The Law volume finds Minnesota's grid rank-ordered (`Law.m1-minnesota-rank`)
and repeating the pattern: at severity levels 4 to 6 the worst record multiplies the sentence {{Val Law.minnesota-mid-lo}} to {{Val Law.minnesota-mid-hi}}
times (`Law.m3-minnesota-record-limited` refuted), and at the lowest level its {{Val Law.minnesota-low-worst}} months exceed a first offender's {{Val Law.minnesota-five-first}}
four levels up (`Law.m4-minnesota-record-below-seriousness` refuted). At the top of the grid, second-degree murder,
the factor falls to {{Val Law.minnesota-top-ratio}}. The record weighs most in the middle of both scales.

**The method's verdict.** The grids are official `sourced`; the verdicts are `empirical-result`. That record weighs more
than desert allows is a finding about the grids against one theory, not a charge against them: the federal
Commission gives record its weight for deterrence and protection too, on purpose `interpretive`.

## Two axes of seriousness and the rate between them {#sec:bg-exchange}

**The idea.** The Sentencing Council's guidelines for England and Wales judge an offence's seriousness on two axes,
culpability (A to C) and harm (categories 1 to 3, or more), and give a starting point for each cell of the grid. Previous
convictions are kept out of the grid: they enter later, as aggravation. Two axes give a partial order, not a ranking: a
cell is less serious than another only if it is less on both axes, so the cells along the diagonal are not compared at
all. A grid that ranks them anyway has, in effect, fixed an exchange rate between harm and culpability.

**Worked through.** The exchange law says one step of culpability is worth exactly one step of harm: higher
culpability at the lower harm category gets the same starting point as lower culpability at the higher one. Take
domestic burglary. Culpability A with harm 2 and culpability B with harm 1 are each one step from the worst cell, along
different axes. If both start at, say, two years' custody, the pair obeys the law; if one starts at two years and the other at
one, the grid has decided that one axis weighs more. Counting the pairs that obey, grid by grid, measures the rate the
Council has chosen.

**In [T]-Theory.** The Law volume proves the rate a free choice (`Proportionality.tradeoff-free`): rank-ordering on two
axes cannot fix it, and a grid that obeys the exchange law is one-dimensional, ranked by the sum of its
steps. On six grids read first, every step down in harm or in culpability lowers the starting point, on both of the
theory's readings (`Law.u1-uk-rank-ordering`, `Law.u2-uk-strict`, a check). The Law volume tests (`Law.e1-exchange-axes`)
the exchange law, registered blind, on thirteen grids not yet seen: all step down on both axes, the law holds in
{{Val Law.exchange-holds}} of {{Val Law.exchange-pairs}} pairs, {{Val Law.exchange-pct}} per cent (`Law.e2-exchange-law`), seven of the {{Val Law.exchange-grids | form=word}} non-drug grids obey it exactly
(`Law.e3-exchange-exact`), and in the drug grids a step of role weighs more than a step of quantity in 7 of {{Val Law.exchange-drug-pairs}} pairs
(`Law.e4-role-heavier`). Where the law fails, culpability outweighs harm in {{Val Law.exchange-grids}} of the 13 departures.

**The method's verdict.** The guidelines are official `sourced`; the freedom of the rate is `kernel-verified`; the
verdicts are `empirical-result`. That the Council weighs the two axes one for one is what von Hirsch's account of
seriousness as harm and culpability together would ask `interpretive`.

## Leaving crime: the falling hazard {#sec:bg-desistance}

**The idea.** Most people released from prison who are arrested again are arrested soon. The yearly hazard, the share of
those still free who are arrested in a given year, falls with time: criminologists call the long process behind it
desistance. A falling hazard has two readings. Each person's risk may fall as a new life takes hold, a basin that
deepens; or the population may be a mixture of fixed risks, the riskiest arrested first, so that those left are safer.
The hazard alone cannot tell them apart.

**Worked through.** Of 1,000 people released, say 300 are arrested in the first year: the hazard is 30 per cent. Of the
700 left, 175 are arrested in the second, 25 per cent; of the 525 left, 100 in the third, 19 per cent. Three years'
re-arrest is 575 of 1,000. Now suppose instead there are two kinds of people, half at a fixed 50 per cent a year and half
at 10. The first year's hazard is 30 per cent again, and it falls each year as the high-risk half is used up, with no
one's risk changing at all. What a deepening basin adds is a prediction about speed: a deeper well should be slower to
leave.

**In [T]-Theory.** The Law volume tests (`Law.r1-desistance-deepens`) four predictions, registered before the data were
read, on the National Institute of Justice's records of about 26,000 people paroled in Georgia [@nij2021recidivism]. The
hazard falls, {{Val Law.recid-h1}}, {{Val Law.recid-h2}} and {{Val Law.recid-h3}} per cent (a check, and one that cannot by itself choose the reading), and three
years' re-arrest rises with record, from {{Val Law.recid-p0}} to {{Val Law.recid-p10}} per cent (`Law.r2-history`, a check). Where parole required mental
health or substance programming the fall is slightly slower (`Law.r3-deeper-well-slower` holds), and for the heaviest
records it is not (`Law.r4-history-slower` refuted); a resampling diagnostic puts both differences inside the noise. In
every group the third year runs at {{Val Law.recid-fall-no-mhsa}} to {{Val Law.recid-fall-p0}} per cent of the first: record and need set how deep a person starts, not how
fast the slope out flattens.

**The method's verdict.** The data are official `sourced`; the verdicts are `empirical-result`; the reading as a well's
depth is `interpretive`.

## Age and the record {#sec:bg-age-record}

**The idea.** Offending falls with age: the age-crime curve, steep in the late teens and early twenties and falling
after, is among the best established findings in criminology. A forward-looking law weighs a record for what it predicts.
So if a record predicts less in an older person, such a law should weigh it less with age, which no sentencing grid
does.

**Worked through.** Compare two ratios. Among the youngest released, divide the re-arrest rate of those with the
heaviest records by that of those with the lightest; do the same among the oldest. If the oldest ratio is smaller, record
matters less with age. A separate question is whether age can outweigh record outright: whether the oldest with the
heaviest records are re-arrested less often than the youngest with the lightest.

**In [T]-Theory.** The Law volume registered three tests on the Georgia parole records before crossing age with record
in them. Re-arrest within three years falls from {{Val Law.age-young}} per cent at 18 to 22 to {{Val Law.age-old}} per cent at 48 or older
(`Law.a1-age-falls`, a check), and age can outweigh record: the oldest heaviest records come back at {{Val Law.age-old-heavy}} per cent, the
youngest lightest at {{Val Law.age-young-light}} (`Law.a3-age-outweighs-record`). But record matters more with age, not less: the ratio rises
from {{Val Law.age-ratio-1}} among the youngest to {{Val Law.age-ratio-7}} among the oldest, through every band between (`Law.a2-record-matters-less-with-age`
refuted). In older people a long record predicts more, because those with short records have mostly stopped.

**The method's verdict.** The data are official `sourced`; the verdicts are `empirical-result`; the reading of the rising
ratio is `interpretive`.

## Rights that survive a new constitution {#sec:bg-rights}

**The idea.** Constitutions change in two ways: by amendment, within the order, and by replacement, a new founding.
The Comparative Constitutions Project codes every national constitution since 1789, amendment by amendment
[@elkins2025ccp]. If basic rights are a landscape's deep features, they should accumulate over time, survive even a
replacement, and when they are lost, be lost in the jump of a replacement rather than in the drift of amendments.

**Worked through.** The test counts rights at risk, not documents. A constitution holding seven of ten basic rights
exposes seven to each change. Sum over all changes: how many exposed rights were removed at an amendment, how many at a
replacement. If removals per exposed right are far more frequent at replacements, rights change by discontinuity, as a
system crossing from one basin to another does, not by erosion.

**In [T]-Theory.** The Law volume tests (`Law.k1-rights-accumulate`) ten basic rights over {{Val Law.rights-amendments}} amendments and {{Val Law.rights-replacements}}
replacements: additions outnumber removals, {{Val Law.rights-added}} to {{Val Law.rights-removed}}. When a constitution is replaced, {{Val Law.rights-replaced-kept-pct}} per cent of the rights
present survive into the new one (`Law.k2-rights-survive-replacement`), and per right exposed, removal is about 240 times
more frequent at a replacement than at an amendment, {{Val Law.rights-replaced-removed}} of {{Val Law.rights-replaced-exposed}} against 6 of {{Val Law.rights-amended-exposed}}
(`Law.k3-removal-is-discontinuous`).

**The method's verdict.** The record is the project's `sourced`; the verdicts are `empirical-result`; rights as a
landscape's deep features is `interpretive`.

## Order without prisons {#sec:bg-prison}

**The idea.** A strong rule of law might be thought to need many prisons, or to make them unnecessary. The World Bank's
rule-of-law estimate [@worldbank2026wgi] and the World Prison Brief's rates of imprisonment per 100,000
[@wpb2026rates] let the two be compared across nearly every country. Order kept by legitimacy rather than force should
show as order with fewer prisoners.

**Worked through.** Rank the countries with strong rule of law by both measures and compute Spearman's correlation: a
negative value means that, among them, more law goes with less prison. Compute it again across all countries: a weak
value there would mean the relation appears only once the rule of law is secure, where force is no longer what holds
order. Among the secure, Singapore imprisons 178 per 100,000, Switzerland 78, Norway 54, Japan 33.

**In [T]-Theory.** The Law volume tests (`Law.w1-order-without-prisons`) the {{Val Law.prison-high-n}} countries and territories with a rule of
law of 1.0 or more: imprisonment varies more than fourfold among them; more rule of law goes with less imprisonment,
Spearman about −0.64 (`Law.w2-more-law-less-prison`); and across all {{Val Law.prison-all-n}} the relation is weak, about {{Val Law.prison-rho-all}}
(`Law.w3-weak-overall`).

**The method's verdict.** The data are standard `sourced`; the verdicts are `empirical-result`; order by legitimacy is
the `interpretive` reading.

## Recovering after a fall: law and trust {#sec:bg-recovery}

**The idea.** In a landscape with hysteresis, a system pushed out of its valley does not come back when the push
stops: falls should be quicker to happen than to undo. Two records allow the question: the rule-of-law and voice
estimates after their large falls [@worldbank2026wgi], and Ipsos's Veracity Index, which since 1983 has asked Britons
whether they trust each profession to tell the truth [@ipsos2017veracity].

**Worked through.** Take each large fall, at least 0.75 on the governance scale or 5 points in a profession's trust, and
ask two questions: does the measure regain half of its fall, and does it take longer to regain it than it took to fall?
If most regain half, and no slower, the fall was a shock the system absorbed, not a crossing into another valley.

**In [T]-Theory.** The Law volume tests (`Law.h1-rule-of-law-no-return`) hysteresis after crises, and it fails: 13 of 19
large rule-of-law falls regain half, no slower than they fell (`Law.h2-slower-back` refuted), and voice and
accountability 6 of 8 (`Law.h3-voice-no-return` refuted). The Law volume tests (`Law.t1-doctors-politicians`) the Veracity
Index: doctors are always trusted by at least 70 per cent and politicians by at most 30; the professions' order persists
from 1983 to 2017 (`Law.t2-order-persists`); judges are trusted above lawyers (`Law.t3-judges-over-lawyers`); but {{Val Law.trust-regained}} of {{Val Law.trust-falls}}
large falls are half regained within five years (`Law.t4-falls-persist` refuted). Shocks recover; the slow drifts, the
clergy from 85 to 65 per cent and civil servants from 25 to 59, do not reverse.

**The method's verdict.** The data are standard `sourced`; the verdicts are `empirical-result`; hysteresis is not
supported at this level of measurement.

## Mental health care as politics {#sec:bg-care}

**The idea.** How well a country integrates people with mental illness, into care, work and public life, might be a
matter of money, how much is spent on health, or of politics, how well government works. The Economist Intelligence Unit
scored 30 European countries on four domains of integration in 2014 [@eiu2014mental], which lets the two explanations be
compared.

**Worked through.** Rank the countries by the integration score, by government effectiveness and by health spending per
head, and compare the two rank correlations. Then hold spending fixed, a partial rank correlation, and see whether
government effectiveness still goes with integration. If it does, the difference is not only money: it is what a state
does with it.

**In [T]-Theory.** The Law volume tests (`Law.i1-politics-over-money`) the comparison: integration follows government
effectiveness, {{Val Law.care-ge}}, more than spending, {{Val Law.care-he}}, a margin within the noise; with spending fixed, government effectiveness
still goes with integration at {{Val Law.care-partial}} (`Law.i2-politics-money-fixed`). Inside the index, medical access, not policy, goes
with work and education (`Law.i3-policy-over-medicine` refuted), and Switzerland is low in every domain rather than uneven
(`Law.i4-swiss-uneven` refuted).

**The method's verdict.** The index is `sourced`; the verdicts are `empirical-result`, I2 firm and I1 within noise.

# Philosophy and history

Discovery or invention, analogy or identity, what counts as evidence: the philosophy of science the programme leans on, and the history it learns from.

## Abduction: reasoning to the best explanation {#sec:bg-abduction}

**The idea.** Peirce's third kind of inference, beside deduction and induction: from a surprising fact to the
hypothesis that would explain it, held until it is tested [@peirce1903abduction].

**Worked through.** Peirce's own example uses a bag of beans. Deduction: all the beans in this bag are white, these
beans are from this bag, so they are white. Induction: these beans are from this bag and are white, so all the
beans in the bag are white. Abduction: all the beans in this bag are white, these beans are white, so perhaps they
are from this bag. Only the third proposes something new, and only the third can be wrong when its premises are
true: the white beans might have come from anywhere. That is why an abduction is held, not believed, until a test
it could fail is run. Conan Doyle's detective works the same way when he reads a man's posture and sunburn as a
soldier back from a hot country: a best guess, checked by asking.

**In [T]-Theory.** The methodology paper's loop (observation, hypothesis, proof, prediction, test) is abductive,
and so is Sherlock's half of the compiler: it proposes what a text claims, and Lean decides.

**The method's verdict.** The loop is now a Lean model (`sherlock/Method`): a hypothesis is a registered row, and
it cannot rise above S1 while an assumption is open. Label `interpretive` for the philosophy; the model itself
`kernel-verified`.

## Falsification and research programmes {#sec:bg-falsification}

**The idea.** A theory is scientific when some observation could refute it [@popper1959logic]; a research
programme keeps a hard core and a protective belt of auxiliary claims, and is judged by whether its changes
predict new facts or only absorb old ones [@lakatos1978methodology].

**Worked through.** The history of Newton's gravity gives both kinds of change. Uranus wandered from its predicted
path; rather than give up the theory, Le Verrier and Adams added an auxiliary claim, an unseen planet further out,
computed where it must be, and in 1846 Neptune was found there: a change to the belt that predicted a new fact, a
progressive step. Mercury's orbit turned slowly, by about 43 arcseconds a century more than Newton allowed; the same
move, an unseen planet called Vulcan, predicted nothing that was found, and the anomaly waited for general
relativity, which gave the 43 arcseconds without adjustment. The two cases look alike from inside; what told them
apart was whether the patch led to something new.

**In [T]-Theory.** The programme names its own disconfirmation rules and registers its predictions before the
data.

**The method's verdict.** The failure ledger is public: two of the programme's rows are falsified (the budget
$7/11$ read as exact, and fractions fixed at every epoch), and the flat closure $15/22$ is registered for the next surveys
instead of being counted as a success (see the cosmological budget in the physics chapter). Label
`interpretive`.

## Registering a prediction {#sec:bg-preregistration}

**The idea.** A prediction counts as a test only if it was made before the data could shape it. Registering it
first, in writing, with what will count as a hold or a failure, separates the two ways of using data: to find an
idea and to test one [@nosek2018preregistration]. A result read after the fact can always be fitted; a result
predicted first can fail.

**Worked through.** The Evolution, Book 0, gives a small example with all its parts in view. Before any delay was
computed, three predictions about the time from an idea raised to done were registered, with what favoured them
disclosed: a heavy tail, more than half done within a week, at least one in ten taking over two months. The script
moved the delays into Lean and the kernel decided: all three held, the second only just. A day later the record
had grown and the second would have failed. The registration is what makes that a fact and not a rescue: the
verdict stands on the data it was registered against, the later run is reported as a diagnostic, and the book says
both. Without the registration either result could have been presented as the finding.

**In [T]-Theory.** Every book of the Fractal Thesis registers at least two tests before running them, in the
programme's issue log, with what was already known disclosed beside each. The data are read by a script that only
moves numbers into the proof assistant, and the proof assistant decides each verdict from the recorded numbers, so
no verdict rests on a typed figure. Failures are reported as failures: the Economics volume's risky predictions
failed more often than they held.

**The method's verdict.** Registration is standard practice in the sciences that adopted it after their
replication crises `sourced`. The programme's version, with verdicts decided in Lean, is its own method; how well it
protects against a registration written with the answer half known is something its disclosures, not its proofs,
must show `interpretive`.

## Analogy and structure {#sec:bg-structure}

**The idea.** An analogy is a mapping of relations, not of surface features: two systems share structure when
their relations correspond one to one [@gentner1983structure]; a structure can be searched for across a case
library in two stages, cheaply then carefully [@forbus1995macfac].

**Worked through.** Gentner's example is Rutherford's atom read as a solar system. The relations map: the sun
attracts the planets and the nucleus attracts the electrons; the sun is more massive than the planets and the
nucleus than the electrons; the planets revolve around the sun and the electrons around the nucleus. The attributes
do not map and do not need to: the sun is hot and yellow, the nucleus is neither. What makes the analogy strong is
the relation between relations, that the attraction and the difference in mass together cause the revolving, which
holds on both sides; an analogy that matched only colours and sizes would be a mere likeness. A claim that two
systems "share the same structure" is tested the same way: list the relations on each side, map them one to one, and
see whether the higher-order ones survive.

**In [T]-Theory.** The programme says, many times, that two things share "the same structure".

**The method's verdict.** Run as structure mapping, most of those claims share the form of one equation rather
than a structure, and one hides a contradiction (the Sherlock paper, SH1). Label `derived-under-assumptions`.

## Discovered or invented: Wigner's puzzle {#sec:bg-wigner}

**The idea.** Wigner asked why mathematics, developed for its own sake, describes the physical world so well, and
called it a gift we neither understand nor deserve [@wigner1960unreasonable]. Whether mathematics is discovered or
invented is the old question behind his puzzle.

**Worked through.** Complex numbers were invented to solve cubic equations and found, three centuries later, to be the
language of quantum mechanics; the geometry of curved spaces was worked out by mathematicians before Einstein needed
it for gravity. A Platonist reads such cases as discovery: the structures were there. A formalist reads them as
selection: physicists reach for whatever mathematics fits, and the misses are forgotten. Each reading explains the
successes; only the second predicts the failures.

**In [T]-Theory.** The programme's preface takes the discovery side as an experience, not an argument: the work felt
found, an expedition rather than a construction. The record is more cautious than the feeling. Where the programme
derived a number from its structure alone, the number mostly failed; where it took a structure and let the world set
its rate, it mostly held (the shape and rate entry). That is the formalist's prediction, not the Platonist's.

**Where it came up.** On 22 November 2026: [discovery, not invention, the holiday that turned into an Indiana Jones
expedition]{.chat ref="20261122_173241" p="48-50,69-70"}.

**The method's verdict.** The question is open in the philosophy of mathematics `sourced`; the programme's own record
leans the other way from its preface `interpretive`.

## A philosopher as an impulse {#sec:bg-impulse}

**The idea.** Russell wrote the history of Western philosophy as a history of influence: each philosopher shaped by
the society around them and shaping it in turn [@russell1945history]. Read in the programme's grammar, a philosopher's
work is a poke delivered to a society with memory, and the record of how often they are named afterwards is its
response.

**Worked through.** Take a name's share of all printed English in each year, smooth it into five-year means, and mark the
year of the work. A society that forgets would give a response like a fashion's, rising and falling within a
generation. A society with long memory would give one that persists, still holding much of its peak today, and that is
slow, reaching its peak decades after the work. Both can be tested, and both fall short of proof for the same reason:
writing about anything grows over two centuries, so a name can rise because print does.

**In [T]-Theory.** The Philosophy volume registered both tests on twelve names and the Google Books record from 1800 to
2019. Ten of twelve still hold half their peak (`Philosophy.t1-persists`); eleven peak at least thirty years after the
work (`Philosophy.t2-slow`). The chapter states the limit itself: four of the names are still rising, so for them
persistence holds by construction, and the remaining eight pass more narrowly. A control, names known to fade,
registered before their record is read, is what the test still needs.

**Where it came up.** In September 2026: [a philosophy book in Russell's manner, the effect each philosopher had, with a
time slider]{.chat ref="20260928_223150" p="34-35"}.

**The method's verdict.** Russell's history is a classic, partisan and admitted to be so `sourced`; both registered tests
held `empirical-result`, and the impulse reading has passed its first check without yet being put at real risk
`interpretive`.

**Where it was discussed.** The conversations' threads on these ideas, as the record has them now:

::: {.chronicle topic="Philosophy,History" flat="true"}
:::

# Music and the arts

The music behind the Soma Machine's emotional score: how a score carries feeling, and the tools the programme composes with.

## How music evokes emotion: BRECVEMA {#sec:bg-brecvema}

**The idea.** Juslin's account names eight mechanisms by which music evokes emotion: brain stem reflexes,
rhythmic entrainment, evaluative conditioning, emotional contagion, visual imagery, episodic memory, musical
expectancy and aesthetic judgement [@juslin2013].

**Worked through.** One film scene can engage several at once. A sudden loud chord makes the audience start before
anyone has judged it, a brain stem reflex; a steady pulse draws breathing and movement into its tempo, entrainment; a
melody heard before at a sad moment brings sadness back, conditioning or, if a particular moment is recalled,
episodic memory; a voice-like cello line conveys grief by imitation, contagion; a long crescendo builds an
expectation the cadence fulfils or delays, expectancy; and the whole may be admired as well made, aesthetic judgement.
Juslin's point is that the mechanisms differ in how fast they act, how much they depend on learning and culture, and
how far a listener can resist them, so that two people can feel differently about the same music for different
reasons, and an experiment has to say which mechanism it is testing.

**In [T]-Theory.** The music paper reads the eight mechanisms as inputs to the field, and the Soma Machine's
score drives its picture and sound from the same knobs.

**The method's verdict.** No method row yet: the reading is a design, not a derivation. Label `interpretive`.

## Counterpoint, dissonance and the string {#sec:bg-counterpoint}

**The idea.** Counterpoint is the craft of combining independent melodic lines, governed since Fux's *Gradus ad
Parnassum* (1725) by rules for when a dissonance may sound and how it must resolve. Why some intervals sound
consonant and others rough has a physical answer: two tones whose partials fall within one critical band of the ear
beat against each other, and intervals with simple frequency ratios share partials and avoid it
[@plomp1965tonal]. Catherine Schmidt-Jones's open music-theory texts teach these rules to beginners, and they were
the author's way in.

**Worked through.** Play two notes a fifth apart, at 200 and 300 Hz. Each is a column of partials: 200, 400, 600,
800, 1000, 1200 and so on, and 300, 600, 900, 1200. Where they meet they coincide exactly, at 600 and 1200, and the
rest are well apart: nothing beats, and the interval sounds smooth. Now play a minor second, 200 and about 213 Hz. The
second partials, 400 and 427, are 27 Hz apart, inside one critical band, and beat against each other as a rapid
roughness; so do the higher pairs. Plomp and Levelt found roughness greatest when two partials are about a quarter of
a critical band apart. Counterpoint's rules about dissonance, that it is prepared and resolved, are rules for
handling that roughness in time: a moment of tension, then a return to tones whose partials agree.

**In [T]-Theory.** This is the oldest form of the programme's central idea. On 16 May 2026 the author asked for [a
bridge between M-theory, the acoustics of counterpoint as Schmidt-Jones teaches it, and the body's feedback, on the
premise that the quantum string is the impulse response, the Green's function, of an eleven-dimensional emotional
manifold, with timbre as topology and dissonance as a phase shift that creates tension in the body]{.chat
ref="20260516_230924" p="1"}; in the same days he asked [where her theories fit in the mathematics of the
manifolds]{.chat ref="20260516_224003" p="12"}. The idea that stayed is the musical one: dissonance as a departure from
rest, resolution as the return, a cadence as a field rung and settling, the reading the Music and Arts volume tests.

**The method's verdict.** The acoustics of consonance is established `sourced`. That dissonance is a phase shift in
an eleven-dimensional manifold was a starting image, not a result, and the papers do not use it; the
tension-and-release reading of harmony is the programme's `interpretive`.

## Departure and return in Bach's chorales {#sec:bg-chorale}

**The idea.** Bach's 371 four-part chorales are the classic corpus of tonal harmony, and they are available as data in
music21 [@cuthbert2010music21]. A phrase in tonal music is often described as an arch: it leaves the home key's most
expected sounds, travels through rarer ones, and returns at the cadence.

**Worked through.** Give each moment of a phrase an energy equal to how rare its chord is in the corpus, the surprise
of hearing it. An arch predicts that the middle of a phrase is rarer than its start and its end, and a theory of
departure and return as a fall into a valley predicts more: that the return lands deeper, the ending's energy below the
opening's.

**In [T]-Theory.** The Music and Arts volume registered both on {{Val MusicArts.chorale-phrases}} phrases. The arch is there in the mean, the middle
fifth's energy {{Val MusicArts.chorale-middle}} above the start's {{Val MusicArts.chorale-start}} and the end's {{Val MusicArts.chorale-finish}} (`MusicArts.arch-in-the-mean`), but only {{Val MusicArts.chorale-arches-pct}} per cent of
phrases are arches, short of the registered 60 (`MusicArts.c1-arch`); and the return does not land deeper
(`MusicArts.c2-deeper-return`). A check that nine in ten chorales end on the tonic found {{Val MusicArts.chorale-tonic-pct}} per cent, the rest modal endings
and the key analysis's errors (`MusicArts.c3-tonic-endings`). The Music and Arts volume tests
(`MusicArts.s1-cadence-predictable`) the melody alone, by how surprising each note is: in {{Val MusicArts.cadence-less-pct}} per cent of {{Val MusicArts.cadence-phrases}} phrases the
last two notes are less surprising than the rest, but the last note is the phrase's least surprising in only {{Val MusicArts.cadence-lowest-pct}}
(`MusicArts.s2-cadence-floor` refuted): the cadence settles, without always landing on the floor.

**The method's verdict.** The corpus and the arch description are standard `sourced`; the average arch held and the
per-phrase claims did not `empirical-result`.

## Expectation and entrainment: Meyer, Huron and Large {#sec:bg-expectation}

**The idea.** Meyer argued that musical emotion arises when an expectation is delayed or denied and then resolved
[@meyer1956emotion]; Huron set out the stages of anticipation, from imagining an outcome to appraising it after the
fact [@huron2006sweet]. Large and Jones modelled attention to rhythm as an oscillator that entrains to the beat,
predicting when the next one will fall [@large1999dynamics].

**Worked through.** A cadence that pauses on the dominant chord before the tonic sets up an expectation; delaying the
tonic by a bar raises the tension, and its arrival releases it. An attending oscillator listening to a steady beat
locks to it, its phase settling a little before each beat; a beat that comes late surprises it, and it adjusts over the
next few beats, damping the error away. The first is a valley entered late, the second a damped phase lock.

**In [T]-Theory.** The Music and Arts volume maps expectancy onto transient wells and barriers
(`MusicArts.musical-expectancy-maps-transient`) and entrainment onto damping and phase locking
(`MusicArts.rhythmic-entrainment-maps-damping`).

**The method's verdict.** The accounts are established in music cognition `sourced`; the mapping is the programme's
`interpretive`.

## Comedy: the benign violation {#sec:bg-comedy}

**The idea.** McGraw and Warren proposed that humour arises when something seems wrong, a violation of how things
should be, and at the same time harmless: a benign violation [@mcgraw2010benign]. Too threatening and it frightens; too
safe and it bores.

**Worked through.** A pratfall is funny when nobody is hurt and frightening when someone is. The same situation crosses
from one to the other as the harm grows, which predicts that amusement and fear should share an early alarm, the
body's arousal rising for both, and part at the release: after a joke the alarm should settle, after a fright it
should stay up. Skin conductance tracks the alarm; the smile's and the frown's muscles track which way it goes.

**In [T]-Theory.** The Music and Arts volume read comedy as annealing, a heat that lets the system settle lower, and
registered six tests on the CASE recordings of people watching amusing, boring and scary clips [@sharma2019dataset].
The laugh heats, skin conductance rising more over amusing clips (`MusicArts.cm1-laugh-heats`), and the smile's muscle
marks it as amusement (`MusicArts.cm5-smile-heats`); fear stays hotter afterwards than amusement does
(`MusicArts.cm4-fear-stays-hot`). But the cooling failed: two minutes after a laugh conductance stood higher, not
lower (`MusicArts.cm2-laugh-cools`), felt arousal settled lower after a laugh in only {{Val MusicArts.case-cm3}} of {{Val MusicArts.case-cm3-kept}}, no better than chance
(`MusicArts.cm3-calm-felt`), and the frown did not
separate the clips (`MusicArts.cm6-frown-heats`).

**The method's verdict.** The benign violation account is published and debated `sourced`; the heat held and the
annealing did not `empirical-result`.

## Continuous ratings of music: whose clock? {#sec:bg-deam}

**The idea.** Listeners can rate a piece's emotion continuously, moving a slider as the music plays; the DEAM dataset
collects such ratings of arousal and valence for nearly two thousand songs [@aljanaki2017developing]. A dynamical
theory of musical emotion should be testable on them: the mechanisms differ in speed, so their traces should too.

**Worked through.** The test is how quickly a rating forgets its past, its decorrelation time, and whose property that
time is. If the music sets the clock, different raters of the same song should show the same time, and the song should
account for most of the variance. If the raters' hands set it, each rater should be consistent across songs. An
intraclass correlation measures the two shares directly.

**In [T]-Theory.** The Music and Arts volume registered both sides. Arousal did not change faster than valence, nor lead
it (`MusicArts.b1-arousal-faster`, `MusicArts.b2-arousal-leads`). Then it asked whose clock the ratings keep: the song
accounts for {{Val MusicArts.deam-icc-song}} per cent of the variance, not half (`MusicArts.r1-music-sets-clock`), and the rater for {{Val MusicArts.deam-icc-rater}} per cent
(`MusicArts.r2-raters-set-clock`, `MusicArts.r3-rater-over-song`). The speed of a slider belongs to the hand.

**The method's verdict.** Continuous self-report is an established method with known lags `sourced`; the result is
`empirical-result`, and its lesson is about the instrument: a dynamical theory needs measures that bypass the hand.

**Where it was discussed.** The conversations' threads on these ideas, as the record has them now:

::: {.chronicle topic="Music" flat="true"}
:::

# Knowledge, proof and machines

What the compiler stands on: Lean and its proofs, OpenCyc's common sense, documents compiled to models, and the adversary that tries to break them.

## Proof assistants {#sec:bg-proof}

**The idea.** A proof assistant accepts a statement only when every step follows by rules its kernel checks;
Lean 4 is one [@moura2021lean4], and Aesop searches for proofs in it, best first [@limperg2023aesop]. What it
checks is that the statement follows from the definitions, not that the definitions fit the world (the
course, chapter 15).

**Worked through.** Two small Lean statements show the idea:

```lean
example : 2 + 2 = 4 := rfl
theorem twice (n : Nat) : n + n = 2 * n := by omega
```

The first is checked by computing both sides; the second holds for every natural number, and the `omega` tactic
finds the proof. Change `2 * n` to `3 * n` and the file stops compiling: the kernel will not accept a statement it
cannot prove. What it will accept, it accepts about the definitions given. If a library defines a field's coupling
with the wrong sign, the kernel proves theorems about that wrong field without complaint. That is why the programme
pairs each theorem with a claim stated in words, and a verdict on whether the definitions are the world's.

**In [T]-Theory.** The programme's proofs, and the compiler's back end: every claim it confirms is a theorem
the kernel has checked. The Formal Mathematics volume tests (`FormalMathematics.k1-no-sorry`) the library itself with a
Lean tool that follows every declaration down to the axioms it rests on: no proof is left unfinished; but forty
declarations rest on 22 of the programme's own axioms, beyond Lean's three (`FormalMathematics.k2-no-axioms` refuted).
Every such use sits in a row labelled derived under assumptions, not kernel-verified: the labels told the truth where the
design statement did not.

**The method's verdict.** Not a row but the judge of the rows. Label `kernel-verified` for what it checks.

## Common sense as a knowledge base: Cyc {#sec:bg-cyc}

**The idea.** Cyc set out to write down the common sense people never state, as millions of logical
assertions in contexts (microtheories) [@lenat1995cyc]; its open part, OpenCyc, is available as data
[@opencyc2012owl].

**Worked through.** Two kinds of assertion do most of the work. `isa` says what something is an instance of, and
`genls` says which collection is included in which: from `(isa Fido Dog)` and `(genls Dog Mammal)` the system
concludes `(isa Fido Mammal)`, and from there everything said about mammals applies to Fido. Predicates declare
what their arguments must be, so a sentence that puts the wrong kind of thing in a slot is rejected before anyone
asks whether it is true. That is the use the programme makes of it: a sentence in which a galaxy feels, or a matrix
is an organ, puts an instance of one collection where another is required, and the compiler reports it as a
category error, not as a false statement.

**In [T]-Theory.** OpenCyc loaded into Lean, so that a category error in a document (a galaxy that feels, a
matrix that is an organ) fails to compile.

**The method's verdict.** Consensus is not mathematics: a result against OpenCyc holds under OpenCyc's facts
and the chosen mapping. Label `derived-under-assumptions`.

## Qualitative reasoning about processes {#sec:bg-qp}

**The idea.** Qualitative process theory describes how quantities change (increasing, decreasing, through
which process) without their numbers [@forbus1984qp].

**Worked through.** Forbus's standard example is heat flowing from a stove to a pot. The process is active while the
stove is hotter than the pot. While it is active it has a flow rate that rises with the difference in temperature,
and it influences two quantities: the pot's heat increases and the stove's decreases. Nothing more is needed to
conclude, without a single number, that the two temperatures approach each other, that the flow slows as they do,
and that the process stops when they are equal. A sentence about change, such as "the pot warms because the stove is
hotter", is read into exactly these pieces: a process, its condition, its rate, and the signs of its influences.

**In [T]-Theory.** The compiler's front end uses it to read a sentence about change into facts without
guessing.

**The method's verdict.** Not a row: a tool of the compiler. Label `interpretive`.

## Types that depend on values {#sec:bg-types}

**The idea.** In a dependent type theory a type can depend on a value: not just "a list" but "a list of length $n$",
not just "a field" but "a field at level $\ell$". Propositions become types and proofs become values of them, so a
program and its correctness argument are written in one language. Homotopy type theory reads equalities between
values as paths, and equalities between paths as paths between paths [@hottbook]. Lean is a dependent type theory.

**Worked through.** Joining a list of length $m$ to one of length $n$ gives a list of length $m + n$, and in a dependent
type theory that fact is part of the join's type: a function that claimed to return a list of length $m + n + 1$
would not compile. In the same way, a function from fields at one level to fields at the next carries the levels in
its type, so a model that composed two zoom steps in the wrong order, or skipped a level, would be rejected by the
type checker before any proof was attempted.

**In [T]-Theory.** The zoom was framed in October 2026 as a dependent type constructor over the levels, and the
library types its fields, levels and documents in this way; the claims each book makes are values of types the kernel
checks.

**Where it came up.** In June 2026 the programme took its shape as [the fractal thesis, a dependent type over its
domains]{.chat ref="20260605_204722" p="37,91,133,181"}, written [in two notations, classical and homotopy type
theory's]{.chat ref="20260605_204722" p="39,47,55-57"}; in October the zoom became [a dependent type constructor over
twenty-one levels, with invariants across the steps]{.chat ref="20261027_203739" p="8-9"}.

**The method's verdict.** Standard foundations `sourced`; what the kernel checks of them `kernel-verified`.

## Pictures that compute: string diagrams {#sec:bg-diagrams}

**The idea.** Physics, logic, computation and topology share one algebra, that of monoidal categories: processes that
can be composed one after another and placed side by side. Its pictures are string diagrams, boxes joined by wires,
and they compute: two diagrams that can be deformed into one another denote the same process [@baez2011rosetta;
@coecke2017picturing]. A dagger turns every process round, input for output.

**Worked through.** Take processes to be matrices, composing as products and placing side by side as the Kronecker
product. The transpose is a dagger: turning round a composite turns round each part in the opposite order, $(gf)^T =
f^Tg^T$, and turning round twice changes nothing. A wire bent into a cup and then a cap straightens out to a plain
wire, the snake equation, which in components is the identity matrix written as a sum. Drawn, the equation is a
picture of a bent string being pulled straight.

**In [T]-Theory.** The Formal Mathematics volume proves (`FormalMathematics.rosetta-dagger`) these facts on finite real matrices, finds that plain time reversal of a random process leaves the theory while
reversal against its stationary state stays inside it and undoes itself (`FormalMathematics.rosetta-reversal`), and that two coupled systems
of sixteen dimensions live on 32 dimensions, not 256 (`FormalMathematics.rosetta-dyadic`).

**Where it came up.** In June 2026 the chats proposed [Baez and Stay's string diagrams in place of Feynman's]{.chat
ref="20260605_204722" p="246,284-286,288"}; in December the Rosetta paper's processes and the chats' circuits met in
[a categorical soma field theory]{.chat ref="20261127_033130" p="712-716"}.

**The method's verdict.** The categorical framework is established mathematics `sourced`; the library's statements
are proved `kernel-verified`.

## The Euclidean free field {#sec:bg-gff}

**The idea.** A quantum field can be built from a random field in imaginary time. The simplest is the Gaussian free
field, whose values at two points are correlated by the Green's function of $-\nabla^2 + m^2$. Osterwalder and Schrader
gave conditions on such a random field, the OS axioms, under which it can be turned back into a quantum field in real
time [@osterwalder1973; @glimm1987quantum].

**Worked through.** In Fourier space the free field's correlation is $1/(p^2 + m^2)$, the same expression as the
screened potential of the physics chapter: the correlation between two points falls off as $e^{-mr}/4\pi r$ in three
dimensions. The axioms ask for regularity, invariance under rotations and translations, symmetry, a positivity under
reflection in a plane of fixed time, and clustering, that distant regions become independent. Reflection positivity
is the one that makes a real-time quantum theory possible: it is what lets a Hilbert space be built from the random
field.

**In [T]-Theory.** The programme imports the theorem that the Gaussian free field satisfies the axioms for every
positive mass (`P14.gff`), applied to its free field (`Physics.os-results-imported-osforgff`); identifying that field
with the physical somatic field is a modelling step, labelled as one (`Physics.identifying-gaussian-free-field`).

**Where it came up.** In June 2026: [the free field found to be the Gaussian free field, which satisfies the
Osterwalder-Schrader axioms]{.chat ref="20260612_184004" p="181"}.

**The method's verdict.** The theorem is machine-checked in an imported library `kernel-verified`; the identification
is `interpretive`.

## What a proof costs the kernel {#sec:bg-proof-cost}

**The idea.** A proof assistant's kernel checks every step, and a claim decided by computation, `decide`, makes it run the
computation itself. How much that costs depends on how the claim is written. Two statements can say the same thing and
differ in cost as $n$ against $n^2$; a proof that a library's tactic closes on its own examples may not close on new ones.
These are questions about the method, asked of the method.

**Worked through.** Take a claim about a list of $n$ levels: that every pair is in the right order. Written as all pairs,
the kernel checks $n(n-1)/2$ comparisons, about 8,000 at 128 levels. Written as each level against the next, it checks
127, and implies the same for an ordering. The median makes the same point: sorting a list by insertion costs the kernel
about $n^2$ comparisons, while counting how many values fall below each candidate, for values in a small range, costs
about $n$. A cost's slope on a log-log plot tells the two apart: 2 for quadratic, 1 for linear.

**In [T]-Theory.** The Computer Science volume finds (`ComputerScience.k4-full-quadratic-in-lean`) that inside Lean the
theory's own ordering predicate costs as $n^2$, slope {{Val ComputerScience.decide-slope-full}}, and the adjacent check as $n$, slope {{Val ComputerScience.decide-slope-adjacent}}
(`ComputerScience.k5-adjacent-linear-in-lean`): about {{Val ComputerScience.decide-ratio-256}} times cheaper at 256 levels. Timed from outside, the slopes were
lost in jitter (`ComputerScience.k1-full-quadratic` refuted as a test), though the adjacent check was over ten times cheaper
(`ComputerScience.k3-adjacent-cheaper`). The Computer Science volume finds (`ComputerScience.s1-sort-quadratic`) a median by
insertion sort quadratic in the kernel, slope {{Val ComputerScience.median-slope-sort}}, by counting linear, {{Val ComputerScience.median-slope-count}} (`ComputerScience.s2-count-linear`), {{Val ComputerScience.median-ratio-1600}} times
cheaper at 1,600 values (`ComputerScience.s3-count-cheaper`). Splitting a certificate chain into three-link declarations
is linear (`ComputerScience.cc2-split-linear`), but checking it whole was barely superlinear
(`ComputerScience.cc1-one-superlinear` refuted), and the split saved a fifth, not half (`ComputerScience.cc3-split-twice-cheaper`
refuted). The Computer Science volume tests (`ComputerScience.ag1-rules-generalise`) a proof-search rule set tuned to close
9 of 10 placements: it closes 4 of 12 fresh ones, against bare Aesop's 2 (`ComputerScience.ag2-bare-control`): it learned its
examples' vocabulary, not their shapes.

**The method's verdict.** The complexity is standard `sourced`; the measurements are `empirical-result`.

## Heat near capacity: Hopfield memories under temperature {#sec:bg-hopfield-heat}

**The idea.** A Hopfield network holds about $0.14N$ patterns [@amit1985storing]. Near that load it also holds spurious
states, mixtures of the stored patterns, and a cue can settle in one. Adding noise, temperature, and lowering it slowly,
annealing [@kirkpatrick1983optimization], is the classic way to escape shallow minima. The programme's field-modulated
network reads a limbic heat as such a temperature, and so predicts that heat helps recall near capacity.

**Worked through.** At zero temperature a unit takes the sign of its input; at temperature $T$ it takes the sign with
probability $1/(1 + e^{-2h/T})$ for input $h$. Near capacity the stored patterns' valleys are shallow, crowded by
spurious ones. Heat lets a state climb out of a spurious valley, but it climbs out of the true one as easily: whether it
helps depends on which valleys are deeper, an empirical question for each load.

**In [T]-Theory.** The Computer Science volume tests (`ComputerScience.h1-textbook-capacity`) the network: it holds the
textbook capacity near 0.14, and far from it annealing costs nothing (`ComputerScience.h3-harmless-far`). Near it, heat
hurts: at load 0.14 annealing recalls {{Val ComputerScience.capacity-annealed-140}} of 200 against {{Val ComputerScience.capacity-zero-140}} at zero temperature (`ComputerScience.h2-temperature-helps`
refuted; `ComputerScience.temperature-hurts`). The Computer Science volume tests (`ComputerScience.h1-chorales-lower-capacity`)
real tunes, Bach's chorale contours: Hebb's network stores slightly fewer of them than random patterns, 5 against 6;
centring does not help (`ComputerScience.h2-centring-restores` refuted), because the chorales repeat tunes. With repeats
removed they reach the random capacity (`ComputerScience.h4-distinct-capacity`), and centring still lowers it
(`ComputerScience.h5-distinct-centring` refuted).

**The method's verdict.** The model and its capacity are established `sourced`; the results are `simulated`.

## Quantum annealing and its classical rival {#sec:bg-quantum-anneal}

**The idea.** Quantum annealing lets a system tunnel through a barrier where a thermal one must climb over it. Farhi and
colleagues built a landscape where that matters, a thin spike: a barrier of height $\sqrt n$ one state wide, which the
quantum adiabatic algorithm crosses easily and thermal annealing hardly at all [@farhi2002quantum]. Whether quantum
methods beat a well-run classical rival is a separate and contested question [@ronnow2014defining].

**Worked through.** A thermal walker must climb the spike: at temperature $T$ the chance of a step up $\Delta E$ is
$e^{-\Delta E/T}$, so time grows exponentially with the barrier's height. The quantum algorithm's time is set instead by
the smallest gap between its two lowest energy levels; a gap that stays fixed as $n$ grows means a time that does not
blow up. The fair rival to a quantum anneal on a small landscape is exact classical annealing on the same states, from
the same start.

**In [T]-Theory.** The Computer Science volume tests (`ComputerScience.q1-quantum-advantage`) the programme's own
published quantum anneal on its 256-state emotion landscape: exact classical annealing from the Fear state ends in the
Awe-dominant states with probability {{Val ComputerScience.anneal-best}}, against the quantum anneal's {{Val ComputerScience.anneal-quantum}} (`ComputerScience.q2-classical-suffices`),
and from all five starting temperatures (`ComputerScience.q3-not-lucky`). On Farhi's thin spike the quantum gap stays at
0.48 from 16 to 512 bits (`ComputerScience.b1-quantum-crosses-thin`), while thermal annealing needs from $10^3$ to
$10^{23}$ steps (`ComputerScience.b2-thermal-fails-thin`); but the thin spike vanishes from the spin-coherent energy, so a
slowly following classical spin crosses it too (`ComputerScience.b4-no-tunnelling-thin`). On a wide spike the quantum gap
falls only by about 300 (`ComputerScience.b3-thinness-matters` refuted). The Physics volume tests (`Physics.q2-fast`) the
same published anneal's physics: at its total time of 1 it is not adiabatic, ending in the problem's ground space with
probability 0.17; slower anneals end in the Awe basin more often, 0.41, 0.88 and 0.9999 at times 1, 10 and 100
(`Physics.q-basin`), though even at 100 the ground space is reached only 83 per cent of the time (`Physics.q2-slow`
refuted). From a matched random start the classical runs reach Awe in 46 of 64 seeds (`Physics.q1-matched` refuted): the
paper's quantum-classical contrast came from starting the classical runs in Fear (`Physics.q-fear`).

**The method's verdict.** The algorithms are established `sourced`; the results are `simulated`; the published quantum
advantage is refuted against its classical rival.

## Far fields are simple: low-rank blocks {#sec:bg-low-rank}

**The idea.** A model where every agent feels every other costs $N^2$ a step. But the influence of a distant cluster is
smooth: seen from far away, its members act almost as one. The fast multipole method and hierarchical matrices use this
to compute such sums in about $N \log N$ [@greengard1987fast; @hackbusch1999sparse]. The block of interactions between two
well-separated clusters has low numerical rank: a few numbers describe it, however many agents the clusters hold.

**Worked through.** Write the interactions between a cluster of 4,096 agents and another of 4,096 as a matrix of 16.8
million entries. If its rank to a tolerance of $10^{-6}$ is 38, it is the sum of 38 outer products, about 311,000 numbers,
and multiplying it by a vector costs that much rather than 16.8 million. Touching clusters do not compress: nearby
agents interact strongly and differently.

**In [T]-Theory.** The Computer Science volume tests (`ComputerScience.h1-far-blocks-low-rank`) the swarm paper's kernel
$e^{-d}$: between separated clusters the block's rank is {{Val ComputerScience.kernel-sep-64}} to {{Val ComputerScience.kernel-sep-4096}} from 64 to 4,096 agents a side; between touching ones it
grows from {{Val ComputerScience.kernel-touch-64}} to {{Val ComputerScience.kernel-touch-4096}} (`ComputerScience.h2-near-blocks-not`); cut to its rank the block reproduces its product to
$2.2\times10^{-6}$ (`ComputerScience.h3-truncation-exact-enough`). The swarm propagator's step is not an $N^2$ operation.

**The method's verdict.** The methods are established `sourced`; the ranks are `simulated`.

**Where it was discussed.** The conversations' threads on these ideas, as the record has them now:

::: {.chronicle topic="OpenCyc,OpenCycInLean,NextKB,Lake,LeanModelOfDocument,Sherlock,USC,MTC,Moriarty,EpistemicGrades,CombineModels" flat="true"}
:::

# The ledger against the model {.unnumbered}

Each entry's verdict and label, above, against the state the Lean model computes for it (`TTLib.Books.Background`; the verdicts as in the verification report, `docs/VERIFICATION.md`). Generated when the book is built: nothing in this table is typed.

::: {.model-ledger ledger="TTLib.Books.Background.ledger"}
:::
