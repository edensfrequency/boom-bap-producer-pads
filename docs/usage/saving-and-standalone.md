[&larr; Back to Usage overview](../USAGE.md) | [INSTALL](../INSTALL.md) | [LICENSE](../LICENSE.md) | [CHANGELOG](../CHANGELOG.md)
<hr>

![banner-image.png](../../assets/banner-image.png)

<hr>


# Saving your work

Everything saves with your DAW project: every pad's sample and sound
settings in all four banks, the patterns (with their pitch, length and
groove), the bass line, the synth and its KEYS part, the arrangement, the
mixer (levels, routing, buses and effects), MIDI Learn bindings and the
decks' records — reopening the project restores everything, as long
as the original sample files haven't moved or been deleted. Presets
(Save/Load in the toolbar) capture the exact same full state as a portable,
named file independent of any project — see [The
toolbar](modules/toolbar/toolbar-and-presets.md).

```mermaid
flowchart LR
    ST["Full plugin state\n(samples, patterns, bass, synth,\nmixer, MIDI Learn, decks)"] --> DP["DAW project save\n(tied to that one project)"]
    ST --> PR["Preset (.bbpreset)\n-- portable, independent\nof any project"]
```

# Running as a standalone app

The installer's Standalone component (or a manual build's
`Boom Bap Producer Pads.exe`) is the same plugin, running on its own
without a DAW. On first launch, use its audio settings to pick an output
device (and a MIDI input if you want to play it from a controller).

There's no DAW transport to drive the step sequencer in standalone mode, so
the toolbar's **Play** button (or the **Seq Play** toggle next to Roll)
runs it, at the tempo in the toolbar's **BPM** box (type it, drag it, or
**Tap** it). It has no effect when the plugin is
loaded inside a real DAW (the DAW's own transport is always in control
there); pads, Roll, the turntable, and the keyboard/piano-roll all trigger
normally in standalone mode regardless of this toggle.

## Your work is saved as you go

The Standalone keeps your session -- pads, decks, settings -- and brings it
back next time you open it. Besides saving when you close it, it now saves
every 30 seconds while you work (only when something changed), so a crash,
a forced restart or a power cut costs you at most the last half-minute.

**Open it once at a time.** Two Standalone windows share one place to keep
your work, so whichever you close last is what you'll find next time. If
you open a second one, it tells you, and it doesn't save as you go -- close
it and carry on in the first.

## Finding missing media

Open **Project > Missing media** to check pad banks, decks, the bass sample,
and Arrange clips, video, and reference audio. Each entry names where the
file is used and shows its original path. Use **Copy original path** to
look for the file, or **Go to source page** to inspect its location. The
report also includes unavailable paths remembered from the last project load.

Choose **Project > Search folder to relink media** to search a folder and
its subfolders. Review the candidate paths, then choose **Apply unique
filename matches**. Files with ambiguous names stay unresolved. Use Undo
to revert the relink as a single project edit.

Pads remembers each folder you search, newest first and up to twelve of
them. **Project > Search remembered folders to relink media** then searches
all of them in one pass with no folder picker, which is what you want when
your library lives in two or three fixed places. **Project > Remembered
search folders...** lists them - each one says whether it is available right
now - and lets you add another or forget one. A folder on a drive that is not
plugged in is skipped quietly rather than reported as an error. A filename
found in more than one remembered folder still counts as ambiguous and stays
unresolved.

Each recording is copied once. The same file referenced two ways -- one pad
loaded from `C:\Kits\Kick.wav` and another from `c:/kits/kick.wav` -- lands as
one file with both pads pointing at it, and so does the same recording saved
under two different names, which is compared byte for byte rather than guessed
at. Delivery folders used to carry `Kick.wav` and `Kick (1).wav` side by side;
they no longer do.

## Your first beat

New to this, or to pad samplers generally: the project menu's **Make your
first beat...** opens a five-step checklist -- put sounds on the pads,
write a kick, add a snare or a hat, press play, keep it. It also comes up
when the first-launch tour finishes, and the start screen's **New song,
show me how** is the same empty project with the checklist already open.

Two things about it are worth knowing. Each step ticks when the plugin
can see you have done it, not when you press a button, so it is never
ahead of where you actually are, and closing the plugin does not reset
it -- the project is the record. And the step you are on has a button
that opens the tab it happens on, after which the checklist moves to a
corner so you can read it while you work.

The first step offers **the kit that ships with the plugin**: sixteen
drums -- kicks, snares, hats, clap, rim, toms, perc, crash, shaker --
straight onto the pads, with no beat or tempo attached. That is a
shortcut, not the lesson: dragging your own folder onto the grid ticks
the same step, because what counts is what is on the pads.

**Show the tour again** in the same menu runs the first-launch tour from
its first step, and ends in the checklist the way a first run does.

## Captures this project does not use

The captures folder (Music > Boom Bap Captures) fills up: every
recording, deck grab, bounce and consolidation writes a file there, and
deleting the clip never deletes the file. The project menu's **Captures
this project does not use...** lists what nothing in the open project
points at -- how many files and how much space -- and, if you say yes,
sends them to the recycle bin rather than deleting them outright.

One thing it cannot know: a project only knows its own files, so a
capture that another project of yours uses looks spare here. That is why
it asks first and why they go to the recycle bin.

## A project made by another version

Projects record which version saved them. Open one that was saved by a
newer version and anything it carries that your version does not
understand is named, with a warning that saving over the file would drop
those parts -- save under a new name to keep the original as it is.
Projects from older versions open quietly, as they always have.

## Opening a portable project

The Arrange delivery folder can include **Project.bbproject** and a
**Project Media** folder. Keep them together when you move the delivery
folder. In Pads, choose **Project > Open portable project**. If media is
missing or an external instrument program has sample dependencies, the
delivery note explains why the project copy couldn't be included.

**Project > Open a recent project** lists the last eight portable projects you
opened, by name, so coming back to yesterday's takes one click instead of a
walk through the folder tree. The list lives on this computer, not in any
project - a project you copy to another machine does not carry it. One that has
since been moved or deleted is still listed, greyed, saying **(not where it
was)**, so you can tell that you moved it rather than wondering whether Pads
forgot it. **Forget this list** at the foot of the submenu empties it.

## If the Standalone closes unexpectedly

If the Standalone ever crashes, it saves a short **crash report** on your
computer first: which version it was, what went wrong ("access violation",
say) and where in the program it stopped. It holds no recordings, none of
your files and no settings, and your Windows user name is taken out.

Nothing is sent anywhere by itself. The next time you open the Standalone,
it asks what to do with the report:

- **Send report...** opens a new issue on the plugin's GitHub page in your
  web browser, with the report already filled in. Read it, add what you
  were doing if you remember, and submit it (you need a free GitHub
  account). The report is also copied, so you can paste it into an email
  or a message instead.
- **Not now** leaves it.
- **Don't ask again** stops these questions.

To read a report without sending it, open the folder: reports are kept in `%APPDATA%\Boom Bap Producer Pads\CrashReports` (the
last ten). Delete them whenever you like.

In a DAW, the plugin doesn't do this: a crash there is the DAW's to catch
and report, and a plugin mustn't take that over.

## The start screen

When the Standalone opens it offers to **carry on where you left off** --
the big amber button, the usual choice. Below it, start something new: a
**new song**, the **demo song**, or a **song template**. **Earlier
versions** opens a list of the last five saved versions; picking one asks
before it opens, and what was there is kept as a version first. Untick
**Show this when the app starts** to skip it.

Two of those choices say more than their names. Pick a **song template**
and the line under the chooser tells you what that arrangement actually
is, so the five can be compared before you start one. And **New song,
show me how** is the empty project the New song button makes, with the
five-step checklist above already open.
