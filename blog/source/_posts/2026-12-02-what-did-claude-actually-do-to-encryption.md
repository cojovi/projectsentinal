---
title: "What Did Claude Actually Do to Encryption?"
date: "2026-12-02T10:46:11.828744+00:00"
updated: "2026-12-02T10:46:11.828744+00:00"
author: Protocol Sentinel desk
article_type: explainer
evidence_status: documented
reporting_cutoff: "2026-12-02T10:46:11.828744+00:00"
categories:
  - Signal vs Noise
tags:
  - Post-quantum cryptography
  - Anthropic
  - Formal verification
description: "Anthropic's new lattice research is a mathematical result, not a practical break of deployed encryption. Here is what the evidence actually establishes."
cover: /og/what-did-claude-actually-do-to-encryption.png
image: /og/what-did-claude-actually-do-to-encryption.png
og_image: /og/what-did-claude-actually-do-to-encryption.png
image_alt: "Pixel-art laboratory with a glowing mathematical lattice and an intact golden padlock in a transparent cube."
image_credit: "AI-generated conceptual illustration by Higgsfield Nano Banana Pro; not evidence of a real machine or cryptographic attack."
sources:
  - https://github.com/anthropics/formal-math/tree/44431b0b294e191241f480adc840c811fda1f44e/lattices
  - https://github.com/anthropics/formal-math/blob/44431b0b294e191241f480adc840c811fda1f44e/lattices/docs/departures.md
  - https://www.aljazeera.com/economy/2026/12/1/anthropic-unveils-algorithm-that-could-theoretically-break-post-quantum-enc
---

A new cryptography result can be important without making your banking app unsafe. That is the distinction getting flattened in the latest story about Anthropic, Claude and post-quantum encryption. The interesting question is not whether a headline can say “break.” It is what, precisely, the research has made easier—and at what scale.

The [research repository](https://github.com/anthropics/formal-math/tree/44431b0b294e191241f480adc840c811fda1f44e/lattices), added on November 30, contains four papers on lattice problems and lattice-based cryptography. Its README attributes the discoveries to an internal research Claude model and the formalization to AI models. It also supplies the sentence that should travel with every dramatic summary: **“The results are asymptotic, and the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA.”**

That is not a footnote to the story. It is the boundary of the story.

## What changed in the mathematics?

Lattice-based cryptography builds security around mathematical problems involving high-dimensional grids. Some constructions use extra algebraic structure to make the resulting systems efficient. The question is whether that structure also gives an attacker useful shortcuts.

The first paper is titled *Galactic quasi-polynomial quantum algorithms for integral and module lattices*. “Quantum” and “galactic” matter as much as “algorithms.” This is not a downloadable utility that turns an ordinary computer into an encryption-breaking machine. It is theoretical work about algorithms and their resource requirements in a specified computational model.

An asymptotic result describes how costs grow as a mathematical input grows. A better growth rate can change our understanding of a problem while remaining useless at the sizes and resource budgets relevant to deployed systems. Constants, thresholds and the available machine still matter. Winning the race eventually is different from reaching today's finish line first.

The repository's [departures document](https://github.com/anthropics/formal-math/blob/44431b0b294e191241f480adc840c811fda1f44e/lattices/docs/departures.md) makes that gap unusually visible: simplified formal statements about schemes like ML-KEM and ML-DSA include very large dimension thresholds. It also explains differences between the papers and formal statements, including how machine steps are counted. Those qualifications belong in the interpretation, not in a bin marked implementation details.

The other papers concern reductions and relationships between lattice problems and cryptographic constructions. Reductions help researchers understand how solving one problem would let them solve another. They are not, by themselves, evidence that someone has decrypted deployed traffic.

## What did Claude actually do?

The narrow, documented answer is that Anthropic attributes the results to an **internal research model**. It does not follow that the public Claude product now has the same research capability, or that a chat prompt can reproduce the discovery. The repository explicitly calls itself a research artifact, not a maintained product.

That attribution is still consequential. Mathematical cryptanalysis is one route by which AI could alter security assumptions without exploiting a conventional software bug. But “AI contributed a theoretical result” and “AI defeated practical encryption” are different claims. Treating them as interchangeable obscures both the achievement and its limits.

In [December 1 reporting by Al Jazeera](https://www.aljazeera.com/economy/2026/12/1/anthropic-unveils-algorithm-that-could-theoretically-break-post-quantum-enc), Anthropic describes the findings as a limited signal that weaknesses in structured lattices could be found in the future. Cryptographer Chris Peikert distinguishes the present result's impractical requirements from increased uncertainty about future discoveries. Neither statement supplies a timetable for a practical attack.

## Does a formal proof settle the security question?

No. It answers a narrower question with potentially valuable rigor.

The repository describes Lean formalizations and a Comparator process that checks correspondence between designated theorem statements and proofs. Its instructions also describe replaying proofs in Lean's kernel and an independent kernel. We inspected the published documentation at the pinned commit; **we did not run those builds or independently reproduce the mathematics**.

Even a successful proof check depends on what was stated. The README explicitly asks readers to trust the definitions, statements, configuration and checkers, and to judge whether the statements say what the papers say. It identifies two remarks that are not formalized and another that retains an open-question condition. This is more informative than the shorthand “AI proved it.”

Formal verification can strengthen confidence in a mathematical argument under its definitions. It cannot convert an impractical resource bound into a practical attack, establish that the model is generally reliable, or settle the real-world consequences by itself.

## Claim check

| Claim | Verdict | Evidence and limit |
| --- | --- | --- |
| Anthropic released AI-attributed lattice research. | **True** | The [pinned repository](https://github.com/anthropics/formal-math/tree/44431b0b294e191241f480adc840c811fda1f44e/lattices) contains four papers and identifies an internal research Claude model. The attribution is Anthropic's, not our independent replication. |
| The published algorithms practically break today's ML-KEM or ML-DSA parameters. | **Unsupported** | The README expressly says they are not practical for those parameter sets. A theoretical improvement is not an operational compromise. |
| Formalization removes all interpretation and trust. | **Unsupported** | The README and [documented departures](https://github.com/anthropics/formal-math/blob/44431b0b294e191241f480adc840c811fda1f44e/lattices/docs/departures.md) identify trusted definitions, differences and unformalized remarks. |
| This means organizations should stop their post-quantum transition. | **Unsupported** | In [Al Jazeera's reporting](https://www.aljazeera.com/economy/2026/12/1/anthropic-unveils-algorithm-that-could-theoretically-break-post-quantum-enc), Daniele Micciancio explicitly warns against slowing that transition. |
| Future work will turn this into a practical attack. | **Speculative** | Future improvements are a research concern, not an outcome established by the inspected artifact. |

## What should change outside the lab?

For people managing systems, this is a reason to follow cryptanalytic review—not a reason to abandon migration work because a theoretical result sounds catastrophic. Micciancio's warning is direct: older systems such as RSA face a much easier target for a future quantum computer, and delaying the transition would be a mistake.

Our judgment is that the useful response is to preserve flexibility: know where cryptography is used, keep migration work moving, and make algorithm changes possible without rebuilding every system. That recommendation is operational analysis, not a claim that these papers prescribe a particular deployment plan.

The discovery worth watching is a possible change in how fast new mathematics arrives. The mistake worth avoiding is treating every change in mathematical confidence as a change in today's incident status. A research frontier moved. The published evidence does not show that your lock opened.
