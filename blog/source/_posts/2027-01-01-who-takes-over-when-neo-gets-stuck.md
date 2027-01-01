---
title: Who Takes Over When NEO Gets Stuck?
date: '2027-01-01T07:48:08.823349-06:00'
updated: '2027-01-01T07:48:08.823349-06:00'
author: Protocol Sentinel desk
article_type: analysis
evidence_status: documented
reporting_cutoff: '2027-01-01T13:48:08.823349+00:00'
categories:
- Devices & Experiments
tags:
- 1X NEO
- Home Robotics
- Onboard AI
- Robot Privacy
description: 1X says its first NEO home robots have shipped without remote teleoperation
  in the core product. What should buyers ask about failure, access and household
  data?
cover: /og/who-takes-over-when-neo-gets-stuck.png
image: /og/who-takes-over-when-neo-gets-stuck.png
og_image: /og/who-takes-over-when-neo-gets-stuck.png
image_alt: Conceptual retro pixel-art household robot paused beside a dropped cup
  in a neon kitchen, with an empty control chair in the distance.
image_credit: AI-generated conceptual illustration by Protocol Sentinel using Higgsfield
  Nano Banana Pro; not a depiction of NEO hardware, actual homes or product-test evidence.
sources:
- https://www.1x.tech/discover/1x-delivery-update
- https://www.1x.tech/discover/1x-2026-update
- https://thetechlantis.com/news/1x-neo-first-home-deliveries-no-remote-control
---
A household robot can lose its remote human operator before it earns your trust. Those are separate milestones, even when they arrive in the same launch announcement.

On December 29, 1X published an update saying its first NEO humanoids had reached homes. The [company's delivery page](https://www.1x.tech/discover/1x-delivery-update) specifies whose homes: friends and family of the team who hold pre-orders, starting in the San Francisco Bay Area. Developers follow in 2027. The timeline for everyone else remains unannounced.

The more consequential change sits in [founder Bernt Børnich's accompanying letter](https://www.1x.tech/discover/1x-2026-update): 1X says it removed Expert Mode, its remote-teleoperation feature, from the core product and now runs NEO's world model and navigation onboard.

That is worth taking seriously. It is also worth reading more carefully than “the autonomous robot butler has arrived.”

## Shipping has several meanings

1X has crossed a boundary between demonstrations and an early customer rollout, according to its own account. That does not establish broad availability or dependable household labor.

Its rollout has explicit restrictions. Friends and family receive an early version with SDK access and provide feedback. Developer units require both a pre-order and an approved application; their pricing and final specifications will be disclosed when that phase changes. Within each phase, proximity to an active service center comes before pre-order priority and eligibility in the company's published list.

Translation: an early reservation does not buy an unconditional place at the front of a nationwide queue.

The nearby service network is sensible. Physical machines need support that cannot always arrive as a software download. But that support requirement is part of the product's present limits, not an administrative footnote to ignore when evaluating the launch.

## Removing the helper changes what to measure

Remote teleoperation lets a person steer a machine through a task it cannot complete alone. Removing that fallback changes who must solve the problem. It does not, by itself, show how often the machine solves it.

1X describes a distilled world model running on the NVIDIA Thor computer in NEO's head, alongside navigation. The update also describes closed-loop task generation that resamples the world at 4 Hz, allowing the robot to adjust as its surroundings change. Those are company descriptions of the implementation; Protocol Sentinel has not tested the robot or inspected its deployed software.

A world model helps the system anticipate the consequences of possible actions. Replanning gives it another chance to react when the room differs from its prediction. Neither mechanism is a household task-completion score.

Consider a hypothetical test: a robot is asked to put a mug away, then finds that someone has moved a chair into its route. A useful evaluation records whether it completes the entire job, how long it takes, whether a person must intervene and whether it stops safely when it cannot proceed. A clip of the successful grasp answers only part of that test.

1X itself says task success varies with complexity and environment. The checked update does not supply a task-by-task completion table or an independently measured intervention rate. That absence does not prove the robot fails. It limits what a buyer can conclude.

## Onboard is not a complete privacy policy

There is a genuine distinction between an onboard model attempting a chore and a remote worker looking through cameras to steer the robot. But “removed from the core product” is the company's stated scope. It should not become an unsupported claim that no remote access of any kind is possible.

Nor does local execution establish that household data never leaves the robot. In the same year-end update, 1X describes infrastructure that ingests fleet data and other sources into annotation, training and evaluation. Its companion feature list includes remembering conversations and recognizing people users ask it to remember.

That is not evidence of covert recording or an unconsented upload. It is a reason to ask for the data terms separately from the autonomy pitch. What information enters that training pipeline? Which household controls apply? Who can access retained recordings or memories, and how are they deleted?

The engineering description does not settle those questions. Buyers should not have to infer the answers from the location of a chip.

## What the announcement supports

| Claim | Verdict | Evidence and limit |
| --- | --- | --- |
| NEO deliveries have begun. | Mostly true, with a narrow scope. | 1X reports friends-and-family deliveries in the Bay Area; this is not general availability. |
| NEO attempts tasks using onboard world-model and navigation computation. | Supported as a company statement. | Both official updates describe onboard operation; we have not independently tested it. |
| NEO reliably handles ordinary household chores without intervention. | Unsupported by the checked evidence. | Task success is acknowledged to vary; the update does not provide comparable completion and intervention results. |
| Onboard autonomy guarantees household data stays local. | Unsupported. | Compute location alone establishes no such guarantee; the company also describes a fleet-data training pipeline. |

## Ask for the failure behavior

For a prospective owner, the next useful evidence would be repeated, unedited task trials with the conditions disclosed. Include unfamiliar homes, interruptions and failures, rather than counting only the attempts that make good video. Report how the robot requests help and what happens when nobody answers.

The rollout deserves credit for reaching homes and for making its limited first audience explicit. It does not yet give ordinary households enough evidence to treat autonomous operation as reliable help.

## Key takeaways

- The first NEO rollout is restricted; a general household delivery date has not been announced.
- 1X says it removed remote teleoperation from the core product. That claim needs to remain separate from measured task success.
- Onboard execution does not answer the household-data questions raised by fleet learning and persistent memory.

Before reserving a place for a robot in your kitchen, ask what happens when it cannot finish the job. The answer should describe what you will have to do next.

## Sources

- [1X: delivery update and product release notes](https://www.1x.tech/discover/1x-delivery-update).
- [1X: 2026 update and letter from Bernt Børnich](https://www.1x.tech/discover/1x-2026-update).
- [Techlantis: December 29 announcement and rollout coverage](https://thetechlantis.com/news/1x-neo-first-home-deliveries-no-remote-control). This reporting summarizes the same company announcements; it is not an independent product test.
