
![banner-image.png](../assets/banner-image.png)

<hr>

# Install

Windows only: VST3, CLAP and a standalone app.

## Requirements

- A VST3 host: Reason, FL Studio, or Ableton Live confirmed working. Others
  that support VST3 should work too but haven't been tested yet. **Not**
  required for the standalone app below — it runs entirely on its own.
- A CLAP build is also available (`Boom Bap Producer Pads.clap.zip` on the
  Releases page) for hosts that support the CLAP format (e.g. Bitwig) —
  less tested than the VST3 build so far, but the same plugin either way.

## Which path do I want?

```mermaid
flowchart TD
    A["Installing on Windows"] --> B{"Inside a DAW,\nor standalone?"}
    B -- "Inside a DAW" --> C{"Does your DAW\nsupport CLAP?"}
    C -- "No / not sure" --> D["VST3 -- installer (recommended)\nor the manual VST3 zip below"]
    C -- "Yes (e.g. Bitwig)" --> E["CLAP zip\n(works, less tested than VST3 so far)"]
    B -- "No DAW needed" --> F["Standalone .exe --\ninstaller or the Standalone zip"]
```

## Recommended: the installer

Download the latest `BoomBapProducerPadsSetup-X.Y.Z.exe` from the
[project's Releases page](https://github.com/edensfrequency/boom-bap-producer-pads/releases/latest)
and run it. The wizard installs both the VST3 (into the shared system
VST3 folder every host scans, or a folder you choose) and the standalone
app, and silently installs the WebView2 Runtime if it isn't already on your
system (needed for the DISCOVER tab's YouTube embed — most Windows 11
machines already have it). Before it installs anything, the wizard shows
the license terms (the same as [LICENSE.md](LICENSE.md)); tick **I accept
the agreement** to go on. It never touches your presets, DISCOVER crate,
or settings, even when reinstalling over an existing version.

### Updates

The standalone app checks for an update each time it opens. An update is a
newer version on the project's GitHub Releases page. When there is one, the
app downloads it in the background, then shows **An update is ready** with
what's new:

- Tick **I accept the license terms** first: **Update now** stays off until
  you do, on every update. **Read the license** opens it.
- **Update now** saves your session and closes the app. The update installs
  with the choices you made last time, then the app opens again.
- **Later** carries on. You're asked again the next time the app opens.

Untick **Check for updates when the app opens** on that screen to stop the
checks. Nothing is downloaded or sent when you're already up to date, and
the plugin inside a DAW never checks.

![An update is ready](../assets/screen-shots/update-ready.png)

The screenshot uses a demo update to show what the prompt looks like.

Installing over an older version says so on the first page: "Updating from
version X to Y". The **Check for Updates** shortcut in the Start Menu still
works too: it checks, then runs the same installer wizard.

### Uninstalling

Uninstall from Windows Settings > Apps, or the **Uninstall** shortcut in the
Start Menu. It asks whether to keep your settings, presets and library
index:

- **Yes (recommended)** removes only the app and plugin. Everything is still
  there if you install again.
- **No** also removes those settings and the app's own data folders.

Either way, your recordings, bounces, kits and projects in Music, Documents
and folders you picked yourself are never removed.

The sections below are the manual alternative — useful if you want full
control over exactly what gets copied where.

## As a VST3 plugin (inside a DAW), manually

1. Get `Boom Bap Producer Pads.vst3` — download the latest
   `Boom Bap Producer Pads.vst3.zip` from the project's Releases page and
   unzip it.
2. Copy the whole `Boom Bap Producer Pads.vst3` folder into your system's
   VST3 folder: `C:\Program Files\Common Files\VST3\`.
3. Rescan plugins in your DAW:
   - **FL Studio**: Options → Manage Plugins → Find/rescan plugins. Look for
     "Boom Bap Producer Pads" under Generators (it's an instrument).
   - **Ableton Live**: Preferences → Plug-Ins → make sure VST3 is enabled,
     then rescan (or refresh the browser's Plug-Ins list).
   - **Reason**: Preferences → Advanced/VST → enable VST3 plugins and
     rescan, then add it as an instrument device.
4. If you already had a previous version loaded in an open project, remove
   and re-add the plugin instance (or restart the DAW) — some hosts keep the
   old binary mapped in memory even after a rescan.

## As a standalone app (no DAW needed)

Download `Boom Bap Producer Pads-Standalone.zip` from the Releases page
(or build the project yourself, which also produces
`Boom Bap Producer Pads.exe`) and run the `.exe` directly — no install
step, no host to configure. On first launch, open its
audio settings to pick an output device (and a MIDI input device if you
want to play it from a controller). See
[usage/saving-and-standalone.md](usage/saving-and-standalone.md) for the one behavioural
difference from running inside a DAW (the step sequencer needs its own
"Seq Play" toggle, since there's no host transport to follow).

## Troubleshooting

- **Plugin doesn't appear after rescanning**: confirm the folder is really
  at `C:\Program Files\Common Files\VST3\Boom Bap Producer Pads.vst3\` and
  not nested inside itself (e.g.
  `...\Boom Bap Producer Pads.vst3\Boom Bap Producer Pads.vst3\...`) — some
  file managers/scripts can nest a folder copy if the destination already
  exists. Delete the whole thing and copy fresh if in doubt.
- **Old version still showing**: the plugin binary can be locked by a
  running DAW that already has it loaded. Close the DAW (or remove that
  plugin instance) before replacing the file, then reopen.
- **Standalone app has no sound**: open its audio settings (usually a small
  icon/menu in the window) and confirm the right output device is selected
  — it doesn't inherit any system default automatically the first time.
