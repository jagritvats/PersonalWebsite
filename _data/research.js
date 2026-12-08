// jagritvats.com/research/ (also served on its own at research.jagritvats.com): preprints, pre-registrations and their code.
//
// Every entry is archived on Zenodo. `doi` is the concept DOI, which always resolves to the latest
// version; `version` and `date` describe the version current when the entry was last edited.
// `result` is the one-line headline shown in the box: keep it to what the paper states and certifies.
// `result` and `resultNote` are HTML (for <sub> and <sup>); everything else is plain text.
// Groups appear in this order, and entries within a group newest first.
// The `featured: true` entry is previewed in the Research section of the homepage (keep it to one).

const doi = (id) => `https://doi.org/10.5281/zenodo.${id}`;
const gh = (repo) => `https://github.com/jagritvats/${repo}`;

// The main site (jagritvats.com) keeps only engineering research (DeltaWAL);
// the standalone research.jagritvats.com build (RESEARCH_SITE=1, via scripts/research-site.sh)
// includes all groups (mathematics, agent memory, and Gaia DR4 pre-registrations).
const isResearchMirror = ["1", "true"].includes(process.env.RESEARCH_SITE);

const allGroups = [
		{
			id: "mathematics",
			title: "Mathematics and theoretical computer science",
			intro:
				"Each result comes with its proof and machine-checkable certificates: exact rational or interval arithmetic, independent audit scripts and, where it helps, Lean 4.",
			entries: [
				{
					title:
						"Primitivity index of positive maps: exact values γ(M₃⁺) = 8 and γ(S₃⁺) = 7, polynomial closure of operator-scalable maps, and symmetric cone bounds",
					kind: "Preprint",
					date: "2026-12-03",
					version: "2.0.0",
					result: "γ(M<sub>3</sub><sup>+</sup>) = 8 and γ(S<sub>3</sub><sup>+</sup>) = 7",
					resultNote: "the exact primitivity index for 3×3 complex and real positive maps",
					summary:
						"How many steps a primitive positive (not necessarily completely positive) map needs before it sends every nonzero positive matrix into the interior of the cone. The 3×3 complex and real cases are settled over all primitive positive maps, including indecomposable ones, with lower bounds in every dimension and polynomial upper bounds for operator-scalable, decomposable and bistochastic maps across the symmetric cones.",
					doi: doi(24769467),
				},
				{
					title:
						"Exact qutrit quantum Wielandt number, extremal matrix-algebra bounds, and quadratic bistochastic separation",
					kind: "Preprint",
					date: "2026-12-02",
					version: "1.1.0",
					result: "w<sub>Q</sub><sup>max</sup>(3) = 7",
					resultNote: "the exact quantum Wielandt number for qutrits",
					summary:
						"Proves the exact qutrit quantum Wielandt number, gives a 2×2 unital completely positive map that refutes a recently published bound once trace preservation is dropped, constructs two families of 2-Kraus channels reaching D² − D + 1 in every dimension, and gives a bistochastic family whose index grows like D²/4 and beats Lewin's classical doubly stochastic bound by at least ⌈D/2⌉ in every dimension D ≥ 3.",
					doi: doi(24737246),
				},
				{
					title:
						"The 4×4 case of the Caragea–Lee conjecture: flag-dependent lifting and normal-basis cyclotomic contents",
					kind: "Preprint and code",
					date: "2026-11-29",
					version: "1.1.0",
					result: "Every principal minor of order ≤ 4 is nonzero",
					resultNote: "for the N×N discrete Fourier matrix, for every square-free N",
					summary:
						"Proves the 4×4 case of the Caragea–Lee conjecture (and, by Jacobi complementarity, minors of order at least N − 4) by combining flag-dependent prime-ideal lifting with a new partition bound and a Möbius coordinate formula in the normal basis, which reduce the problem to an exact finite computation on the divisors of 2310. Also settles further orders, including N = 357, 483, 777 and 1590.",
					doi: doi(24661801),
					code: gh("caragea-lee-dft-4x4"),
				},
				{
					title:
						"Upper bounds on four- and three-dimensional real Grothendieck constants via Coxeter symmetry and common-rotation averaging",
					kind: "Preprint and code",
					date: "2026-11-28",
					version: "1.1.0",
					result: "K<sub>G</sub>(4) ≤ 1.53345452 and K<sub>G</sub>(3) ≤ 1.449093979",
					resultNote: "exact rational bounds; the K<sub>G</sub>(4) bound is 2.38% below Krivine's π/2",
					summary:
						"Exact algebraic upper bounds from the symmetry of the 600-cell (H₄) and the icosahedron (H₃) over ℚ(√5), with a unit-norm transfer and averaging over common rotations. The K_G(3) bound improves the 1.4546 of Designolle et al. (2023) and pushes the critical visibility of the two-qubit Werner state under projective measurements above 0.69.",
					doi: doi(24625351),
					code: gh("grothendieck-coxeter-bounds"),
				},
				{
					title:
						"Breaking the 6/5 and 73/60 integrality gap barriers for the bidirected cut relaxation of Steiner tree via partition-lattice simplex embeddings",
					kind: "Preprint and code",
					date: "2026-11-28",
					version: "1.1.1",
					result: "Integrality gap ≥ 1.21802768",
					resultNote: "on a finite graph, above both 6/5 and the quasi-bipartite ceiling 73/60",
					summary:
						"Instances from Vicari's two-layer simplex lattice family whose bidirected cut relaxation gap exceeds 6/5 already with 20 terminals, and exceeds 73/60 on larger ones, which separates general from quasi-bipartite BCR. Six exact rational flow certificates are checked by a standalone audit script, and the k → ∞ limit LP certifies ≥ 1.22291124.",
					doi: doi(24615030),
					code: gh("steiner-bcr-gap"),
				},
				{
					title:
						"Certified new lower bound on the Fourier Entropy–Influence constant (C₇₁)",
					kind: "Preprint and code",
					date: "2026-11-27",
					version: "1.0.0",
					result: "C<sub>FEI</sub> ≥ 6.5218511673",
					resultNote: "certified to 100 digits (6.521851167347822397…), up from 6.5218457 (August 2026)",
					summary:
						"Explicit balanced monotone Boolean functions, built by single-variable fixing and edge-gap injection on AG(2,3), that raise the lower bound on Friedgut and Kalai's Fourier Entropy–Influence constant. Certified with exact rational Walsh–Hadamard transforms and 100-digit interval arithmetic, with a Lean 4 formalisation.",
					doi: doi(24602033),
					code: gh("fei-c71-record"),
					extra: {
						label: "Listed in the optimization constants repository (C71a)",
						url: "https://github.com/teorth/optimizationproblems/pull/437",
					},
				},
			],
		},
		{
			id: "agent-memory",
			mainSite: true,
			title: "LLM agent memory",
			intro: "Where my backend work meets research: what asynchronous pipelines do to an agent's memory, and a small fix.",
			entries: [
				{
					title: "Read-after-write staleness and history erasure in asynchronous LLM agent memory",
					kind: "Preprint and code",
					date: "2026-11-22",
					version: "1",
					result: "11.7% → 96.7%",
					resultNote: "knowledge-update questions answered correctly while the update is still in flight: asynchronous store (best of three readers) vs DeltaWAL-Versioned (glm-5.3)",
					summary:
						"Agent memories that extract facts behind a message broker answer from superseded facts while an update is in flight, and stores that update in place lose the earlier value. The paper formalises both failures, measures them on LongMemEval-S, and proposes DeltaWAL: a write-ahead log with monotonic epochs whose relevance-gated tail is merged with stored facts at read time, while writes still acknowledge in milliseconds.",
					doi: doi(24446418),
					featured: true,
					code: gh("deltawal"),
					extra: {
						label: "Write-up",
						url: "https://jagritvats.com/writing/deltawal-async-agent-memory/",
					},
				},
			],
		},
		{
			id: "gaia-dr4",
			title: "Pre-registered Gaia DR4 analyses",
			intro:
				"Plans and complete analysis code, frozen and archived before any Gaia DR4 value was looked at. Each archive lists the SHA-256 hash of every file, and its manifest is timestamped with OpenTimestamps.",
			entries: [
				{
					title: "wideprior: a pre-registered Gaia DR4 wide-binary test of gravity",
					kind: "Pre-registration and code",
					date: "2026-11-30",
					version: "prereg-v6",
					summary:
						"A blind test of Newtonian against MOND-like gravity with wide binary stars, using a per-system hierarchical forward model. Plan v6 was frozen on 28 November 2026, before the DR4 release, together with the DR3 and DR4 configurations and the full analysis code.",
					doi: doi(24696304),
					code: gh("wideprior-prereg-v6"),
					extra: { label: "Plan v5", url: doi(24697101) },
				},
				{
					title: "dr4-encounters: close stellar encounters with the Sun in Gaia DR4",
					kind: "Pre-registration",
					date: "2026-12-02",
					version: "prereg-v1",
					summary:
						"HD 7977 and Gliese 710 first, then a complete catalogue of stars passing within 1 pc of the Sun over ±10 Myr, with numeric decision rules, robustness checks and a frozen DR3 comparator.",
					doi: doi(24753583),
				},
				{
					title: "dr4-nss-replication: which Gaia DR3 non-single-star solutions survive in DR4",
					kind: "Pre-registration",
					date: "2026-12-02",
					version: "prereg-v1",
					summary:
						"An audit of all of about 840,000 DR3 non-single-star solutions (orbital, acceleration, spectroscopic, eclipsing, trend and VIM) and of the compact-object and substellar candidates that rest on them, with a calibrated false-positive model.",
					doi: doi(24753671),
				},
			],
		},
];

export default {
	title: "Research",
	isResearchMirror,
	url: isResearchMirror ? "https://research.jagritvats.com/" : "https://jagritvats.com/research/",
	description: isResearchMirror
		? "Preprints and pre-registrations by Jagrit Vats: certified bounds in combinatorics, optimisation and quantum information, consistency failures in LLM agent memory, and blind Gaia DR4 analyses. Each one is archived on Zenodo with its code on GitHub."
		: "Systems and LLM agent memory research by Jagrit Vats: DeltaWAL, a write-ahead log fix for read-after-write staleness and history erasure in asynchronous agent memory, archived on Zenodo with its code on GitHub.",
	orcid: "0009-0007-6256-031X",
	updated: "2026-12-08",
	groups: isResearchMirror ? allGroups : allGroups.filter((g) => g.mainSite),
};
