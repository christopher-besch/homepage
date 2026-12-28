---
title: "Perspective Matters in Informatics"
description: "
There's a mistake a lot of technical writing makes:
Input/output, virtual/physical, internal/external.
These phrases appear to bear global meaning but are actually dependent on your perspective.
"
banner: "./banner.webp"
hero: "./hero.webp"
hero_horizontal_position: 0
hero_vertical_position: 60
slug: opposing_phrases
date: "2026-12-28 19:20:00"
tags: [writing]
listed: true
---

There's a mistake a lot of technical writing makes:
Say you want to send data from system A to system C via system B, see the below diagram.
Is system C the *input* or the *output*?

<HalfImage src="./input_output.webp" full="true" />

System B connects an *output* with an *input*: system A is the *output* and system C is the *input*.
So system C is the *input*, right?
But globally the data flows from an *input* (system A) to an *output* (system C).
So system C is the *output*, right?<br />
Correct is: it depends on the perspective.
When you consider a single system, that system's *input* and *output* is clear.
But the moment you add a second system, you *must* clarify who's *input* you're talking about:
**B's *output* connects to C's *input*.
And B also connects to A's *output*.**

The big trouble is that as an author you know exactly what you mean with *input* and *output*.
In your head *input* and *output* appear like global concepts, but your readers map them to different things.
As it happens, there are a lot of phrases that appear global but actually depend on the perspective.
I've learned to be careful with these phrases and clarify a perspective whenever I can:
- **transmitter, receiver**
- **uplink, downlink**:
    A link in one device's perspective is an uplink and a downlink to the other.
- **upload, download**:
    For a server an upload is a download.
- **server, client**
- **push, pull**:
    A push from one system is a pull for another.
- **master, slave; controller, peripheral; controller, target; conduit, user**
- **upstream, downstream**
- **virtual, physical**:
    This is a big one:
    A lot of text on high-level languages speak of *physical memory* when using pointers.
    This usage is opposed to using high-level arrays and abstract data types.
    But, of course, a pointer on most systems is an address in *virtual memory*.
    The Memory Management Unit (MMU) translates such a *virtual memory* address into a *physical memory* address.<br />
    You have the same problem with disks.
    A filesystem translates file paths to *physical* block addresses.
    The operating system can ask the disk controller to retrieve this *physical* block.
    But the disk controller, in turn, converts that address to the *physical* position on the SSD silicon or HDD platter.
    Many systems virtualise something by translating *virtual* values to *physical* values, e.g., hypervisor, disk controller, MMU.
    When you stack them, readers get confused without clarification.
    It really matters what perspective you're talking about.
- **user, service**:
    You have some system serving something to a *user*.
    But it happens that this *user* is actually a *function user*, operated by some automation script, a *service*.
    That automation script, in turn, serves, the human *user*.
- **machine instructions, commands**:
    A C *command* is compiled into multiple *machine instructions*.
    But each *instruction* is a *command* in itself.
    For example, a processor's microprogramming implements a single x86 *machine instruction* with multiple microcode *instructions*.
- **transparent, opaque**:
    A transparent system can mean complete understandning and deep control by other systems, e.g., some hardware periphery.
    In this case, the adjective *transparent* is addressed towards the internal mechanics of the system.
    An *opaque* system would be the opposite.<br />
    But a transparent system can also mean that other systems don't notice the presence of the transparent system.
    E.g., a *transparent* network monitoring device that replaces an Ethernet cable.
    In this case, the other systems believe there still is a simple Ethernet cable;
    the transparent system doesn't allow any understanding into its insides.
    So in that way the system is *opaque*.
- **internal, external**:
    Say you have an SoC on a PCB.
    "Signal S is multiplexed internally" is ambiguous.
    The signal could be multiplexed on the PCB as opposed to having to plug cables into different ports manually.
    Or the signal could be multiplexed inside the SoC as opposed to on the PCB.
- **local, global**
- **userspace, kernelspace**:
    The moment you emulate another kernel, someone's *kernelspace* is another's *userspace*.

Consider how someone else could interpret these phrases, especially when that someone else is from a slightly different area of informatics.
I like to think of these phrases like a comparative:
Something is the *output* relative to something else.
Or:
Something is more *internal* than something else.

Do feel free to comment any further opposing phrases like these below.
