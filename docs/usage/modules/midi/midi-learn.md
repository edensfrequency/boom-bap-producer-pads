[&larr; Back to Usage overview](../../../USAGE.md) | [INSTALL](../../../INSTALL.md) | [LICENSE](../../../LICENSE.md) | [CHANGELOG](../../../CHANGELOG.md)
<hr>

![banner-image.png](../../../../assets/banner-image.png)

<hr>

# MIDI Learn

Right-click any DSP knob, toggle, the Volume slider, or the Swing slider,
and choose **MIDI Learn** — then move a control on your MIDI hardware (a
knob, fader, or similar) to bind it. Right-click the same control again and
choose **Clear MIDI Learn** to unbind it. Bindings persist with your saved
state (project/preset), same as everything else.

![MIDI Map](../../../../assets/screen-shots/midi-map.png)

## Four controls over the whole kit

**Kit Volume**, **Kit Pan**, **Kit Tune** and **Kit Decay** move every pad
at once. They offset what the pads play at rather than rewriting each
pad's own settings, so putting one back to the middle leaves the kit
exactly as it was and the pad sliders keep showing each pad's own value.
They have no knobs of their own in the plugin yet: reach them from your
DAW's automation list, or bind them here with MIDI Learn.

**MIDI Map** (toolbar button) opens a single popup listing every active
binding across the whole plugin — every learned knob and toggle, on every
tab — so you can review or clear a mapping without hunting down whichever
control it's attached to.

Each row reads like `CC 20 ch 3 (encoder) -> Swing`, and the **...** button
on it sets two things about the hardware:

- **Channel** — **Any channel** (how MIDI Learn has always worked, and
  what every binding you already have stays on), or 1 to 16. Worth setting
  when two controllers send the same CC numbers down the same cable.
  **Remember the channel**, the switch at the top of the window, makes
  anything you learn from then on answer only the channel it came in on.
- **How the control counts** — **Absolute (a position)** for a normal knob
  or fader, or one of the three endless-encoder kinds (**two's
  complement**, **signed bit**, **offset where 64 is still**; your
  encoder's manual says which, or try them). An encoder moves the setting
  from where it already is, so there is no jump when you start turning.
  The **Mod** and **Grain** knobs, an insert's power switch and a loop
  layer stay absolute whatever you pick here -- their value cannot be read
  back to nudge it.

A binding you make here now also beats a [built-in DJ controller
layout](dj-controller.md#controllers-that-work-straight-away) that was
matched to your hardware automatically: if both want the same CC, yours is
the one that happens.
