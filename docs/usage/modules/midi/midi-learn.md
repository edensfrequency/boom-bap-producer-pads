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
