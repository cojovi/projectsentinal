---
title: "What Was Inside the Login Server?"
date: "2026-12-09T17:48:00-06:00"
updated: "2026-12-09T17:48:00-06:00"
author: Protocol Sentinel desk
article_type: analysis
evidence_status: documented
reporting_cutoff: "2026-12-09T23:47:00Z"
categories:
  - Privacy & Power
tags:
  - Apereo CAS
  - Multi-factor Authentication
  - Identity Security
  - Agentic AI
  - Patch Management
description: "An Apereo CAS intrusion report describes stolen MFA seeds and signing keys. The consequential distinction is what those secrets let an attacker do after the server is patched."
cover: /og/what-was-inside-the-login-server.png
image: /og/what-was-inside-the-login-server.png
og_image: /og/what-was-inside-the-login-server.png
image_alt: "Retro pixel-art sentinel inspecting a glowing key factory inside a breached authentication fortress."
image_credit: "Conceptual AI-generated pixel-art illustration by Protocol Sentinel via Higgsfield Nano Banana Pro; not documentary evidence."
sources:
  - https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/
  - https://apereo.github.io/2026/09/08/vuln/
  - https://apereo.github.io/2026/12/04/vuln/
  - https://www.rfc-editor.org/rfc/rfc6238
---
A stolen login code expires. A stolen secret that generates login codes is a different problem.

That distinction gets buried when a breach becomes another “AI hacker” headline. In its [December 7 investigation](https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/), CrowdStrike describes three October intrusions into Apereo CAS, an open-source single sign-on system. At one insurer, the company says an attacker exfiltrated around 9,000 time-based one-time password secrets, alongside authentication signing material.

The AI attribution deserves scrutiny. So does the assumption that installing a patch puts the keys back where they belong.

## The server behind the second factor

Single sign-on lets several applications trust an identity service instead of each maintaining a separate login ceremony. That makes the identity service valuable infrastructure—and an unusually consequential place to lose control.

A time-based one-time password, or TOTP, is calculated from a shared secret and the current time interval. [RFC 6238 defines the mechanism](https://www.rfc-editor.org/rfc/rfc6238). The authenticator and verifier possess the information needed to calculate matching codes. The visible digits change; the underlying secret does not rotate with every displayed code.

Stealing one displayed code creates a short-lived opportunity. Stealing the seed can let an attacker calculate future codes until that secret is replaced. It does not automatically supply every other credential or defeat every access policy. It does compromise the assumption that only the legitimate authenticator can produce that factor.

CrowdStrike says the second intrusion also exposed Kerberos keytabs, SAML signing keys and OAuth/JWT signing material. These are not all interchangeable secrets. Depending on the deployment, they support different ways to authenticate or forge trusted assertions. Their common danger is that downstream applications can receive something that looks legitimate because the authority behind it has been compromised.

## A patched door is not a recalled credential

The likely entry point was a CAS expression-injection vulnerability. CrowdStrike did not directly observe the initial exploit, but says attacker commands descended from the CAS Java process; in one case it observed renewed exploitation matching the known theme-resolution flaw.

The [project’s September 8 advisory](https://apereo.github.io/2026/09/08/vuln/) lists the affected maintained branch as 7.3.x and the fix as **7.3.8.3**. It says custom themes and optional modules are not prerequisites. An unauthenticated request can reach expression evaluation and command execution with the CAS service account’s privileges.

That is the historical fix for the suspected October entry path. It is not a complete December upgrade recommendation.

A [separate December 4 advisory](https://apereo.github.io/2026/12/04/vuln/) addresses deployments acting as SAML2 identity providers or OAuth/OpenID Connect providers. It names **7.3.9** and **8.0.5** for their respective branches. The public notice withholds additional vulnerability details during its grace window. It does not establish that these newer issues caused the October intrusions.

If you operate CAS, check the current advisory for your maintained branch and enabled features. Do not stop at a version copied from a headline about an older attack. Verify the deployed service—not just the version declared in an overlay or a successful build.

More importantly, patching closes a vulnerability; it does not make an already copied secret disappear. Where investigation establishes exposure, recovery must address the affected trust material: replacing TOTP seeds, rotating relevant signing keys and service credentials, and dealing with sessions or tokens issued under compromised trust. The precise sequence depends on the deployment and its incident-response plan. This is not a blanket instruction to rotate unrelated production secrets on suspicion alone.

## What does the AI evidence actually show?

CrowdStrike describes bursts of rapid, adaptive commands separated by pauses and changes of objective. It assesses that an operator almost certainly used an LLM-assisted framework with human intervention at important transitions. Its assessment of a custom or fine-tuned model is only moderate confidence; the model examples it names are capability comparisons, not identified perpetrators.

Those distinctions matter. Speed and command patterns are evidence for an assessment, not a recovered model transcript. Three increasingly sophisticated incidents also do not prove a model independently learned between attacks. CrowdStrike itself leaves open whether one particularly complex maneuver reflected improved tradecraft or adaptation to a different environment.

| Claim | Verdict | Evidence and limit |
| --- | --- | --- |
| Around 9,000 TOTP seeds were stolen at the second victim. | Mostly true | CrowdStrike’s forensic account; Protocol Sentinel has not inspected the victim systems. |
| The initial entry path is conclusively established for all three incidents. | Unsupported | The report calls it likely and says the initial exploit was not directly observed. |
| A specific named AI model carried out the operation. | Unsupported | Model identity is unconfirmed; comparisons are not attribution. |
| Installing the CAS fix revokes copied MFA seeds and signing keys. | Unsupported | Software repair and replacement of compromised trust material are different operations. |

CrowdStrike sells security products. That does not invalidate the report, but its broader claims about collapsed skill barriers are not measurements of every attacker’s capability.

## Count the trust paths, not the scary adjectives

The useful response is less cinematic than an AI arms race. Inventory what the login service can read, sign and authenticate. Know which applications trust it. Monitor unexpected child processes from the CAS Java service, restrict outbound access to operationally required destinations, and reduce unnecessary tools on the host—measures CrowdStrike recommends, not guarantees against compromise.

The decisive recovery question is not simply “Are we patched?” It is “Which systems still accept authority derived from secrets that may have left this server?”

An identity service is not just another web application. It is a machine other applications believe. Repair the door, certainly. Then establish whether someone carried away the means to keep being believed.

## Sources and limits

- [CrowdStrike: December 7 CAS investigation](https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/) — primary account of October 4–9 intrusions, reported theft and qualified AI attribution. Not independently reproduced here.
- [Apereo: September 8 vulnerability disclosure](https://apereo.github.io/2026/09/08/vuln/) — affected maintained branch, exposure and historical fix.
- [Apereo: December 4 vulnerability disclosure](https://apereo.github.io/2026/12/04/vuln/) — distinct feature-dependent issues and newer branch patches; undisclosed details remain unknown.
- [RFC 6238: time-based one-time passwords](https://www.rfc-editor.org/rfc/rfc6238) — explains shared-secret code generation, not the facts of these intrusions.

This analysis compares public source texts. It does not identify victims, authenticate the attacker’s model, reproduce exploitation or certify any organization’s remediation.
