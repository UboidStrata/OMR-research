# OMR complete available version archive — 2026-12-08

## Start here

**Paper reference: OMR-B.** Use the November 16 Unified native navigation stack plus the November 18 wheel-contact simulator, the Hybrid PP controller, and the frozen OMR-B profile. Use `07_Final_Literature_Benchmark.zip` (original `OMR_Literature_Comprehensive.zip`, `runners/reduce_omr_benchmark.py`, and `OMR_Literature_Reduced_Results.zip`). The paper evidence reports 48/51 safe seen and 48/51 safe unseen missions, zero critical ticks in each. Five literature-inspired baselines are reduced mechanisms, not the original paper systems.

**Best development version: Combined Escape V2.** Use chapter 08. Reconstructed source was built from the original v1 ZIP using the archived repair script; every Python file matches the recorded V2 environment and repair provenance. Screening: 49/51 safe, 51/51 goals, 35 critical ticks, compared with OMR-B 42/51 safe and 189 ticks on the same bank. Neither the development result nor the predictor is a new independent navigation safety qualification.

**Newest experimental version: Predictive Navigation V2.** Use chapter 12. The frozen transition-aware model qualified in controlled simulation, but the integrated navigation arm crashed in v1. The V2 source-only ZIP applies the archived exact two-file repair and passes compilation; no corrected mission results were accessible. Use the original migration script if resuming a saved v1 run.

## Major full releases and study packages

Names below are archive labels for navigation, not new official version numbers. Individually downloadable releases are byte-identical to their nested historical originals unless explicitly reconstructed. Small study packages are runners/overlays, NOT self-contained native repositories. Keep native roots separate and follow the original READMEs; do not extract all into one working tree.

| Release label | Original archive | Chapter | Differentiator |
|---|---|---|---|
| 01_OMR_Original_Offroad_Complete.zip | OMR_offroad_complete.zip | 02 | Complete original off-road stack: commitment-relative belief monitoring, revision and return. |
| 02_OMR_Early_Snapshot.zip | OMR_snapshot.zip | 03 | Historical full snapshot with controller-stop and tuning diagnostics; contains old evidence and code. |
| 03_OMR_Revised_v2_1.zip | OMR_Revised (2).zip | 02 | Revised navigation v2.1 with archived earlier results and learned actors. |
| 04_OMR_Integrated_v3.zip | OMR_Integrated_Project_20261109.zip | 02 | Integrated controller: hold reassessment, checked turning, reverse-speed policy and route connectors. |
| 05_OMR_Reviewed_v4.zip | OMR_Integrated_Project_20261109_Reviewed_v4(2).zip | 02 | Advisor-driven liveness/path scoring repairs, persistent oracle evidence and improved solver-step work accounting. |
| 06_OMR_Repaired_Default.zip | OMR_Repaired_Default(3).zip | 02 | Repaired default with alignment/goal fallback and original wrapper; saved 93/100 goals, 92 safe. Historical bank. |
| 07_OMR_Final_20261115.zip | OMR_Final_20261115(3).zip | 02 | Integrated repaired-default navigation engine; consolidated final pre-Unified release. |
| 08_OMR_Unified_20261116.zip | OMR_Unified_20261116(3).zip | 04 | Original native Unified decision engine, the base for later frozen OMR-B and Hybrid PP studies. |
| 09_OMR_Unified_Updated_20261118.zip | omr_unified_updated_20261118.zip | 04 | Updated AVLite and wheel-contact simulation source; also has experimental newer policy changes not automatically part of OMR-B. |
| 10_OMR_Selective_Continuation.zip | OMR_Selective_Continuation_Study.zip | 06 | Compact OMR reference and selective continuation variants; permits manageable slip without automatic retreat. |
| 11_OMR_Root_Cause_and_Validation.zip | OMR_Root_Cause_Study.zip | 05 | Calibration/independent validation and matched Reactive controls; development path to frozen OMR-B. |
| 12_OMR_Focused_Directed_495.zip | OMR_Focused_Directed_495.zip | 05 | Focused directed-return comparison using frozen Unified source and wheel-contact physics; not the missing December production directed-return source. |
| 13_OMR_Recovery_Trigger_479.zip | OMR_Recovery_Trigger_Measurement_479.zip | 05 | Physical-recovery trigger ablations; not a new approved default. |
| 14_OMR_B_Conference_Benchmark_Source.zip | OMR_Literature_Comprehensive.zip | 07 | Frozen OMR-B, matched Reactive, real Nav2 and five reduced literature-inspired mechanisms. Pair with reduced runner and results. |
| OMR_Combined_Escape_V2_Source.zip | reconstructed from v1 and repair | 08 | Exact recorded Python hashes; four recovery mechanisms. |
| OMR_Severe_Sand_Prevention_Study.zip | original | 09 | Severe-sand prevention experiments, unsuccessful gate. |
| OMR_Traction_Mobility_Study.zip | original | 10 | Controlled traction characterization; first predictor failed calibration gate. |
| OMR_Transition_Mobility_Study.zip | original | 11 | Qualified frozen transition-aware prediction model; model and qualification in results. |
| OMR_Predictive_Navigation_V2_Reconstructed_Source.zip | reconstructed from original and repair | 12 | Separate native step/command bindings; compile checked, no corrected run evidence. |

## All archive chapters

- **00_Master_Index.zip** — Original inventory, original SHA-256 checksums and integrity checks; historical coverage limits.
- **01_Research_and_RSS.zip** — Earlier research, proposals, presentations, manuscripts, directed-return documentation and figures.
- **02_Original_and_Early_Implementations.zip** — Original, revised, integrated v3/v4, repaired/default and final pre-Unified releases; early comparisons.
- **03_Early_Snapshot.zip** — Large historical snapshot (source and evidence).
- **04_Unified_and_Nav2.zip** — Native November 16/18 source, controller upgrades, fairness/physics studies, actual Nav2 bridge and comparison data.
- **05_OMR_Refinements_and_Validation.zip** — Guard, spatial belief, root-cause/calibration, independent validation, directed-return and recovery-trigger experiments.
- **06_Selective_Continuation_Raw.zip** — Selective continuation source and large original raw results/traces/videos.
- **07_Final_Literature_Benchmark.zip** — Paper benchmark: frozen OMR-B, reduced runner, nine-method protocol and actual seen/unseen results.
- **08_Combined_Escape_and_Recovery.zip** — Strongest post-paper development candidate. Anchor scheduling, return reserve, forward escape, early reverse checkpoints. 49/51 safe; all 51 goals; 35 critical ticks; not independently safety-qualified. Reconstructed V2 source hashes match recorded source manifest exactly.
- **09_Severe_Sand_Prevention.zip** — Fixed/adaptive speed, progress contract, localized severity, integrated prevention; no new configuration passed replay qualification. Preserve Combined Escape as reference.
- **10_Traction_Mobility_Characterization.zip** — 210 controlled simulated trials; relative-speed prediction failed its Brier gate. No navigation screening results.
- **11_Transition_Aware_Mobility.zip** — Development reused 210 earlier trials; 210 fresh trials qualified the full-interaction model. 95.49% recall, 53.62% onset recall, 7.28% stable-slow false positives, Brier 0.02498. Predictor only, not navigation qualification. Requires traction study source/results for full reproduction.
- **12_Predictive_Navigation_and_Repair.zip** — Frozen transition model with observer, current-only control, deliberation, speed, matched cap, active probe and integrated profiles. v1 integrated profile crashed 14 times. V2 source reconstructed by applying exact repair script; no V2 run results available. Do not claim navigation improvement. Use repair script on original local run to retain 112 verified raw episodes.
- **13_RSS_Later_Manuscripts.zip** — Later formatted, expanded and full pseudocode versions. Algorithm_Styled is latest recorded draft; not a submitted or accepted paper.

## Reproduction and provenance

1. Extract the master archive, then the relevant chapter ZIP(s), then each source ZIP into a separate directory. For paper and later work, chapter 04 supplies `OMR_Unified_20261116(3).zip` and `omr_unified_updated_20261118.zip`. Do not replace the November 16 policy engine with the November 18 policy engine just because it is newer.
2. For the conference comparison, use chapter 07 exactly; read its comprehensive README, reduced runner and actual run manifests. For physical experiments use the same wheel-contact simulator and matching source hashes.
3. For later studies use chapters 08–12. The archived ZIPs are study code plus original results, not a turnkey installation; WSL/PyBullet dependencies and local setup still required. The local `.venv`, ROS installation and unuploaded results are not captured.
4. The directed-return documentation ZIP is not the unavailable production directed-return base. The earlier archive notes the missing exact base; do not substitute a different code version.
5. Paper files in chapter 13 are later edits of the manuscript, not evidence of accepted/submitted publication. Earlier LaTeX/editable files and prior drafts are in chapter 01.
6. `OMR_Predictive_Navigation_Results_FULL.zip` contained only old transition source, not predictive results; retained in diagnostics under a warning filename. The user’s actual v1 and repaired v2 results must be retrieved from WSL if needed.
7. The prior archive index describes its own snapshot and original paths; the new chapter index and checksums describe this master. No experiments were rerun; source reconstruction for V2 was limited to exact archived repair changes. No claim of completeness beyond accessible archives.

Archive verification: original ZIP CRC checks, nested original ZIP checks and SHA-256 inventory; no physics simulation run in this packaging task.
