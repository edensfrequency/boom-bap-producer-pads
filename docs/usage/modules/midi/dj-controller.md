[&larr; Back to Usage overview](../../../USAGE.md) | [MIDI guides](README.md) | [INSTALL](../../../INSTALL.md) | [CHANGELOG](../../../CHANGELOG.md)
<hr>

![banner-image.png](../../../../assets/banner-image.png)

<hr>

# Using a DJ controller

![The Controller window](../../../../assets/screen-shots/dj-controller.png)

**In one line:** teach the plugin your DJ controller once, and its jog
wheels, buttons, faders and pads play the two decks and the pads.

Most DJ controllers only work out of the box inside the DJ app they came
with. The **DJ Controller** button on the TURNTABLE tab (and **Controller**
in the toolbar, next to **MIDI Map**) opens a window where you switch your
controller on and teach the plugin your controller yourself: it asks you
to move each control, works out what that control sends, and remembers it.
You can save the result as a named controller and it's there next time,
in the Standalone and in your DAW.

## Avoiding jumps from knobs and faders

In the Controller window, turn on **Soft takeover**, then **Save** the controller
profile. An absolute knob or fader waits until it reaches the on-screen setting
before changing it. Sweep through the current value to take control. If a mouse move
or host automation changes the setting later, the hardware waits to catch it again.

This applies to profile-mapped deck pitch, volume, EQ and filter, the crossfader and
Tape Loop volumes, including paired 14-bit faders. It does not change ordinary
**MIDI Learn**, relative jog wheels or note buttons. Leave it off for controls that
should move the value immediately, including motor faders. Older saved profiles
start with it off. The setting belongs to the profile, not to the DAW project.

## Shaping a knob or fader

Pick a control in the list and the row of settings under it works on that
one. Invert, Minimum, Maximum, Curve, Dead zone and Smoothing only apply to
absolute knobs and faders -- a jog wheel, a note button or an endless
encoder has nothing to shape, so they switch off for those. **Layer**
applies to every kind of control.

- **Invert** flips it: full up reads as the bottom.
- **Minimum** and **Maximum** are where the bottom and top of its travel
  land on the setting, as a percentage. A filter knob set 20-80% never
  fully closes or opens.
- **Curve** is how the travel reads across that range. **Linear** is
  straight. **Logarithmic** gives fine control at the bottom, the way a
  volume fader works. **Exponential** gives fine control at the top.
  **Switch** makes a spare knob an on/off: below half way is the bottom of
  the range, half way and up is the top.
- **Dead zone** throws away that much of each end of the travel, up to
  40%. For a fader that stops at 3 and 124 instead of 0 and 127: a small
  dead zone lets it reach both ends of the setting again.
- **Smoothing** is how long the setting takes to follow the control, up to
  200 ms. A knob that sends only 128 steps across a wide range steps
  audibly, and cheap faders jitter while held still; a few milliseconds
  hides both. It still lands exactly on each end. Too much feels slow.

The list itself shows three things per row: the control, the MIDI message
it answers, and what the mapping does to the values ("inverted,
Logarithmic, 10-60%, dead 8%, 35 ms"). If two controls were learned onto
the same message, that message shows in red marked **(clash)** on both
rows -- only one of them can get it, so re-learn one.

With **Soft takeover** on, the line under the settings says what it is
doing to the selected control: waiting for it to reach the value on
screen, through and following, or nothing heard from it yet. A knob that
seems dead is usually one that is still waiting.

## Taking a controller to another machine

- **Export** writes the controller you have open to a file you choose.
  **Import** reads one back -- your own from another machine, or one
  somebody with the same hardware sent you. An imported controller whose
  name clashes with one you already have comes in as "name (imported)"
  rather than replacing yours, and a file that is not a controller is
  refused with the reason.
- **MIDI device** is which MIDI port this controller is, so the Standalone
  picks it up by itself. It can be a pattern: `MIDI34*` takes any port
  whose name starts that way (Windows renames a port for a second copy, a
  different USB socket or a hub), and a term starting with `!` leaves one
  out -- `MIDI34*;!*Through*` takes the controller but never its MIDI
  through port. Separate terms with `;`. A plain name still has to match
  exactly, ignoring case.
- **Follow a built-in** keeps your changes on top of a built-in
    controller instead of freezing a copy of it -- see
    [Changing a built-in without freezing it](#changing-a-built-in-without-freezing-it).
- **Reload** reads the controller again from its file, for when you have
  edited that file by hand. If the file has gone or cannot be read it says
  so and keeps the controller that is live, so a typo cannot leave you
  with no mapping in the middle of a session.

## Layers: the same knobs doing more than one job

A controller runs out of knobs long before the plugin runs out of things
to turn. Layers give you four sets of jobs for the same hardware.

- Each mapping has a **Layer** of its own: **Every layer**, or Layer 1 to
  Layer 4. Leave it on Every layer and that control works wherever you
  are -- which is what every mapping you made before this does, so nothing
  you already have changes.
- Two mappings on *different* layers may share the same MIDI message. That
  is the point: one knob, four jobs. The list only marks a **(clash)**
  when two of them could answer the same message at the same time, so a
  Layer 2 mapping and a Layer 3 mapping on one knob is fine, while an
  Every layer mapping and a Layer 2 mapping on it is not.
- Teach a control the job **Select layer** and it switches to one layer --
  the layer it picks is its number in the mapping list, so **Select layer
  1** through **Select layer 4**. A button held down works like a Shift
  key only if your controller sends a note off when you let go; most
  "shift" buttons send a plain press, which switches and stays.
- **Next layer** steps through all four and wraps around, for a controller
  with one spare button rather than four.
- The setup window shows which layer is live under the settings, so you
  can see where you are without guessing.

Which layer is live is not saved with your project: every time the plugin
opens you are on Layer 1. Choosing another controller puts you back on
Layer 1 too.

## The mixer, from the controller

Besides the decks and the pads, a mapping can take **Bus A** to **Bus D**:
each bus's **volume** and its **mute** are jobs in the mapping list like any
other, so a layer can be a mixer page. Teach four knobs the four bus volumes
on Layer 2 and that layer is your bus mix, while Layer 1 stays on the decks.

The master fader is not among them. Its level is a parameter your DAW owns and
automates, and the controller is read in the audio engine -- writing a host
parameter from there is the one thing the plugin will not do.

## Which controller this project was made for

Normally one controller mapping is live in every project: it follows the
hardware on your desk, not the song. Turn on **This project uses its own
mapping** in the setup window and the project remembers which profile it was
built around and asks for it again every time it is opened -- worth it for a
live set, or for a project you are sending to someone with the same
controller.

A project that asks for a profile this machine does not have changes nothing:
the mapping already in use stays live, and the window says which profile the
project wanted so you can import it. The project saves the profile's *name*,
not a copy of it, so your own mapping is never overwritten by opening someone
else's song.

## Which port a mapping was learned on

Teach a control in the Standalone and the mapping records the MIDI port it was
heard on, shown in the list as *from MIDI34*. With two surfaces plugged in, the
list tells you which is which -- and if two controls on different ports send
the same message, it says so, and says why that cannot be sorted out in a DAW:
the host merges every MIDI port before the plugin sees any of it. Nothing is
filtered by port; a mapping answers exactly what it answered before.

## Changing pad bank from the controller

Teach a button **Next bank** or **Previous bank** and it steps through the
four pad banks, wrapping around at the ends -- the same banks as the A/B/C/D
buttons on screen, which move with it. Handy with [Layers](#layers-the-same-knobs-doing-more-than-one-job):
a Shift layer can turn your transport buttons into bank buttons.

## Endless encoders, on anything

An endless encoder has no ends: it sends "a bit more" or "a bit less"
instead of a position. The deck's jog wheel has always understood that;
now any mapping can.

Pick the mapping and set **How the control counts**:

- **Absolute (a position)** is the default and is what a normal knob or
  fader is. Nothing changes until you pick something else.
- **Two's complement**, **Signed bit** and **Offset (64 = still)** are the
  three ways encoders report a turn. Which one yours uses is in its
  manual, or try them: the right one moves the setting smoothly in the
  direction you are turning, and a wrong one jumps about or runs the wrong
  way.

An encoder moves the setting from wherever it already is, so there is no
jump when you start turning -- which also means Soft takeover, Minimum,
Maximum, Curve and Dead zone have nothing to do and are ignored for it.
One detent is about 1% of the setting.

Three kinds of mapping stay absolute whatever you set here, because the
plugin cannot read their current value back to nudge it: the **Mod** and
**Grain** knobs, an **insert's power switch**, and a **loop layer**. A
normal knob or fader is the answer for those.

## One channel, or all sixteen

A MIDI learn mapping has answered every channel until now, which is right
for one controller on its own cable. With two controllers sending the same
CC numbers, it isn't.

- Turn on **Remember the channel** in the MIDI learn window and anything
  you learn from then on answers only the channel it arrived on.
- The **...** button on a mapping's row sets its channel after the fact:
  **Any channel**, or 1 to 16. Each row shows what it is set to, as in
  `CC 20 ch 3 (encoder) -> Swing`.
- Mappings you already had stay on Any channel. Nothing you taught the
  plugin before changes until you change it.

A mapping you made by hand now also beats a built-in controller that was
matched to your hardware automatically: if both want the same CC, yours
wins, and only yours happens.

## Changing a built-in without freezing it

Teach a built-in controller something different and save it, and only the
controls you actually changed are saved. Everything else keeps coming from
the built-in, so when the built-in gains a fix or a new button, you get it
-- instead of being stuck with a copy of how it looked the day you saved
it.

- **Follow (the built-in's name)** in the setup window is the switch. It turns on by
  itself for a controller that came from a built-in, and is available for
  any controller whose name or MIDI device matches one.
- Switch it off for a controller that should stand on its own: everything
  it has is then saved as its own, and later changes to the built-in leave
  it alone.
- One thing Follow cannot do: a control you **clear** comes back from the
  built-in next time the controller loads, because an empty mapping is
  nothing to override with. To drop a control for good, switch Follow off.

## Controllers that work straight away

Some controllers need no teaching at all. Plug one in and open the
Standalone: the plugin switches it on by itself, its buttons light up
briefly to say it's connected, and its jog, buttons, faders and pads work
at once.

| Controller | What drives what |
|---|---|
| **Dixon MID34** (Windows calls it "MIDI34") | **DECK A/B** chooses which deck the jog, **CUE**, **PLAY**, **SYNC** and the pads play (it lights up for deck 2, and deck 2 comes on screen). The jog scratches that deck (touch the top to grab the record; hold **SHIFT** to search through it quickly); turning the jog's **edge** while it plays nudges it faster or slower for a moment, to line up a beat. The side faders are the two decks' volumes, the side knobs their filters; the crossfader; **BROWSE** and **LOAD** pick files (see [Browsing from the controller](#browsing-from-the-controller)); the side buttons choose what the 8 performance pads do -- see [Pad modes](#pad-modes-dixon-mid34). |

Your own saved controller always wins: teach a built-in one differently
and save it, or pick another from **Saved controllers**. In a DAW the
built-in layout is picked for you too when the controller is plugged in
(since version 1.154.0); the DAW, not the plugin, decides which devices it
hears, so switch the controller on in your DAW's MIDI settings and send
it to the plugin's track.

## Pad modes (Dixon MID34)

The buttons down the sides of the MID34 choose what its 8 performance pads
do. The button of the mode you're in lights up, and so do the pads that do
something in it. Everything acts on the deck **DECK A/B** chose.

| Button | The pads | With SHIFT held |
|---|---|---|
| **SAMPLER** (where it starts) | play pads 1-8 | SHIFT + pad plays pads 9-16. SHIFT + SAMPLER switches **tempo adjust** on or off: while SAMPLER blinks, the jog changes the deck's tempo instead of moving the record |
| **HOT CUE** | jump to hot cues 1-8, or set one where the record is if it's empty (lit = set) | SHIFT + pad deletes that hot cue. SHIFT + HOT CUE = **saved loops**: an empty pad saves the running loop (or a loop from where the record is), a lit pad plays it again, SHIFT + pad clears it. They're saved with your project, like hot cues, and a new record on the deck starts with none |
| **LOOP** | top row: loop 4, 8, 16 or 32 beats (press the lit one again to stop looping); bottom row: jump back 4 / 1, forward 1 / 4 beats | SHIFT + LOOP = **roll**: hold a pad to stutter at 1/4, 1/8, 1/16 or 1/32 |
| **STEMS** | with the record's stems (see below): top row vocals, drums, bass and other on or off, bottom row that part on its own (again: all back). Without them: the record's bass, mids and highs | SHIFT + STEMS = **beat jump**: top row back 1, 2, 4, 8 beats, bottom row forward 1, 2, 4, 8 |
| **FX ON** | Brake, Spinback, Censor (while held), Stutter (while held) | SHIFT + FX ON = **FX page 2**: Reverb, Vinyl noise, Wow/flutter, Motor ramp (each on or off), low-pass and high-pass filter (while held), Slip, Censor (while held) |
| **SCRATCH** | the six scratch patterns: Transform, Crab, Flare, Orbit, Tear, Stab; pad 7 stops a pattern | SHIFT + SCRATCH switches **Slip** on or off |
| **SYNC** | matches the deck to the project tempo | SHIFT + SYNC puts the pitch back to normal |

STEMS works with the record's real **stems** -- vocals, drums, bass and
other -- once you've split the record: press **Separate** in the deck's
Stems section on the TURNTABLE tab (see
[Stems](../turntable/turntable-tab.md#stems)). A pad is lit while its part
plays. Until the record has stems, STEMS falls back to frequency bands, the
same split the STEMS tab uses: "bass" is the low end (kick and bass line),
"mids" the middle (most vocals and melody), "highs" the top (hi-hats and
air); a switched-off band comes back at the level it had.

## Browsing from the controller

Turn **BROWSE** to move through the sample browser (on the PADS tab). Press
**LOAD** (or push BROWSE) on a folder to open or close it, and on a file to
load it: onto the selected pad on the PADS tab, or onto the controller's
deck on the TURNTABLE tab. On the TURNTABLE tab, where the browser isn't on
screen, a small note under **DJ Controller** shows the file you're on.

## The controller's lights

The plugin lights your controller's buttons for you, the way DJ apps do:
**Play** is lit while its deck plays, **Cue** and **Sync** while the deck
has a record, and a **pad** while it holds a sound. When you close the
plugin, the lights go off. Only buttons you've taught (or a built-in
controller's buttons) are ever lit.

In a DAW (since version 1.154.0) this works too, with two differences:
the lights come on once you've opened the plugin's window (so a DAW
scanning its plugins never lights up your controller), and with several
copies of the plugin in a project, the first one you open drives them. If
they stay dark, your DAW may be holding the controller's output for
itself: in its MIDI settings, switch the controller's *output* off there
(its input stays on).

## Step 1: switch your controller on

- **If the plugin can't hear it, close your DJ app.** On some Windows
  setups only one program at a time can use a MIDI device.
- **Standalone:** open the controller window (**DJ Controller** on the
  TURNTABLE tab). The top of the window lists your MIDI devices: tick your
  controller. The Standalone remembers it for next time. If it won't stay
  ticked, another program is using it: close that program and tick it
  again.
- **In a DAW:** switch the controller on in your DAW's MIDI settings and
  send it to the track the plugin is on. The plugin only hears the MIDI
  its track gets.

Then move a knob or press a button on the controller. The **Heard** line
under the devices shows the last thing the plugin received, for example
"Heard just now from MIDI34: CC 16 on channel 1". If it still says
"nothing yet", the controller's MIDI isn't reaching the plugin, and
nothing below will work until it does. **Unplug the controller and plug
it back in:** some controllers go quiet after the computer sleeps, even in
their own DJ app, and a replug wakes them. The Standalone picks it up
again by itself.

## Step 2: teach it your controller

1. In the same window, the list shows every control the
   plugin can drive: for each deck the **jog wheel**, **jog touch**,
   **Play**, **Cue**, **Sync**, **pitch fader**, **volume fader**,
   **EQ high / mid / low** and **filter**; then the **Crossfader**; then
   **Pads 1-16**.
2. Press **Learn all**. The window tells you which control to move next:
   - **buttons** (Play, Cue, Sync, pads): press it once;
   - **faders and knobs**: move it from one end to the other;
   - **jog wheels**: turn it back and forth for a couple of seconds,
     turning the top of the platter;
   - **jog touch**: touch the top of the platter, then let go.
3. When it has what it needs it says **Got it**, shows what it heard, and
   moves on by itself. A control your controller doesn't have? Press
   **Skip**. Want to stop part way? Press **Stop**. What you've learned so
   far already works.
4. Press **Save** to keep it. Give it a name first if you like (it starts
   as "My controller").

To teach or re-teach one control, select it and press **Learn** (or
double-click it). **Clear** forgets the selected control.

While the window is listening, the controller only teaches: nothing plays.
As soon as it stops listening, everything you've taught it works.
The window can stay open while you try it out: the decks and pads still
respond to your mouse and to the controller.

### Measure a jog turn

After the jog wheel is learned, press **Measure a jog turn**, put a finger
on a mark on Deck 1's platter, turn it exactly one full turn clockwise
and press **Done**. From then on one turn of your jog wheel moves the
record the same as one turn of a real 33 rpm record (1.8 seconds of
audio). Without this, the plugin uses a fixed step per tick. That still
works, but the record may move faster or slower than your hand.

### No jog wheel? Use a knob, the mod wheel or the pitch wheel

Any MIDI keyboard or pad controller can scratch. Click **Learn** on a
deck's jog and move a knob, your keyboard's **mod wheel** or its
**pitch wheel**. The record follows how far you move it: one full sweep
of a knob is half a turn of the platter. The pitch wheel springs back to
the middle, so push it and let go for a quick back-and-forth. Then learn
a pad or key as that deck's **jog touch**: holding it holds the record,
like a hand on the vinyl. (There's no turn to measure for a knob.)

## What each control does

| Control | What it does |
|---|---|
| Jog wheel | Scratches the deck. With **jog touch** learned, only a touched platter scratches, and turning the edge of the wheel does nothing. Without jog touch, turning the wheel grabs the record, and it's let go a moment after you stop turning. |
| Jog touch | Grabs the record while your hand is on the platter, and lets it go when you lift off, like holding a real one. |
| Play | Starts or stops the deck. |
| Cue | Stops the deck and jumps back to the start. |
| Sync | Matches the deck's pitch to the project tempo (the same as the deck's own Sync). |
| Pitch, Volume, EQ high/mid/low, Filter | Move the deck's own controls. |
| Crossfader | Moves the crossfader between the two decks. |
| Pads 1-16 | Play the pads exactly as a pad controller would. Velocity-sensitive pads play soft and loud, and Live Pad Quantize, Tap Pads and recording into the pattern all apply. |
| Tape Loop 1-4 Play | Starts or stops that track on the [LOOPS tab](../loops/tape-loops.md). Its light is on while the track plays. |
| Tape Loop 1-4 volume | That track's Vol, from silent to full on a knob or fader. |
| Select layer 1-4 | Switches to that layer of mappings -- see [Layers](#layers-the-same-knobs-doing-more-than-one-job). |
| Next layer | Steps to the next layer and wraps around after the fourth. |
| Next bank, Previous bank | Steps through the four pad banks, wrapping around at the ends. |

The on-screen controls follow your hardware, and your DAW can record the
fader and knob moves as automation.

## The returns from the controller

Next to the four buses, the three returns -- Reverb 1, Reverb 2 and the
Delay -- each have a **level** and a **mute** a layer can learn, so a
surface can ride the reverb itself and not only what feeds it. They work
like a bus fader: soft takeover, so a knob picks the value up where it
is rather than jumping, and fine (14-bit) control where your controller
sends it. With a return sent through a bus, one layer can be a whole
mixer page.

## Good to know

- **Two decks that send the same numbers.** Many controllers send the same
  message for both decks and only change the MIDI channel. That's fine: the
  plugin tells them apart by channel.
- **Jog wheels count in different ways.** The plugin works out which way
  your jog wheel counts while you teach it, so you don't have to know.
- **Extra-smooth faders.** Some controllers send a fader in two halves for
  finer steps (14-bit). The plugin spots this and uses both.
- **Everything else still works.** Anything the controller sends that
  you haven't taught it goes on to the plugin as usual: pad notes,
  MIDI Learn links, and the older fixed jog input (note 20 and CC 20) all
  keep working.
- **Several controllers.** Save each under its own name and pick one from
  the **Saved controllers** list. Picking one makes it live. The plugin
  remembers which one you used last. **Delete** removes the one you've
  picked (it goes to the Recycle Bin); built-in controllers can't be
  deleted.
- **Where they're kept:** `%APPDATA%\Boom Bap Producer Pads\Controllers\`,
  one `.bbcontroller` file each. Copy the file to another computer to take
  your controller setup with you.

## If something doesn't work

- **The controller did work, and now nothing reaches the plugin (or its
  own DJ app).** Unplug it and plug it back in; the Standalone picks it
  up again by itself. Some controllers (the MID34 among them) go quiet
  when Windows powers their USB port down to save energy. If it keeps
  happening, you can stop Windows doing that: in **Control Panel > Power
  Options > Change plan settings > Change advanced power settings**, set
  **USB settings > USB selective suspend setting** to **Disabled**. On a
  laptop that costs a little battery.
- **To see what the Standalone did with your controller**, open
  `%APPDATA%\Boom Bap Producer Pads\controller-log.txt`: it notes when the
  controller was switched on, when devices came and went, and (once a
  minute at most) whether anything arrived from it. If it says the
  controller was open but nothing arrived, the controller has gone quiet:
  unplug it and plug it back in.
- **"Nothing came through from the controller."** The controller's MIDI
  isn't reaching the plugin: the **Heard** line will say "nothing yet".
  Close your DJ app, then tick the controller at the top of the window
  (Standalone) or check the track's MIDI input (DAW).
- **"Couldn't switch on ..."** Another program has the controller open.
  Close VirtualDJ or any other DJ or MIDI app, then tick it again.
- **I can't find the Controller button.** It arrived in version 1.142.0.
  If your TURNTABLE tab has no **DJ Controller** button, install the
  latest version.
- **A jog wheel learned as a fader** (the record jumps instead of
  following your hand): select it, press **Learn** and turn the wheel back
  and forth, both ways, not in one long sweep.
- **The record moves too fast or too slow under your hand:** use
  **Measure a jog turn**.
- **A button does two things:** it was probably taught to two controls.
  Teaching it again to the one you want takes it off the other.

## Related guides

- [MIDI Learn](midi-learn.md): link any single knob to hardware
- [Turntable](../turntable/turntable-tab.md): the decks themselves, scratching and the crossfader
- [Pad grid](../pads/README.md): what the pads do
