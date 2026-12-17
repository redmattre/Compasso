# Installation

{{ product }} is a **VST3** plugin for macOS (Apple Silicon and Intel) and
Windows. In your DAW it appears as **{{ plugin }}** (manufacturer: Tempo
Reale). It has a stereo input and **64 outputs**.

!!! info "Which DAW?"
    During the beta the plugin has been tested mainly in **REAPER** on macOS,
    which handles many output channels per track without effort. Other hosts
    should load it, but their multichannel routing varies: if you try one,
    [let us know](../feedback.md) how it went. The Windows version is built
    automatically and has been tested very little so far.

## 1. Download

Every time the project changes, GitHub builds the plugin for both systems.

1. Open the repository page: [{{ repo }}]({{ repo }}).
2. Go to the **Actions** tab and open the most recent run of the **build**
   workflow with a green tick.
3. At the bottom of the page, under **Artifacts**, download
   **{{ plugin }}-mac** or **{{ plugin }}-windows**.

!!! note
    GitHub only lets you download artifacts when you are signed in, and keeps
    them for a limited time. Later versions will also be published as
    *Releases*, which anyone can download.

## 2. Install

=== "macOS"

    1. Unzip **{{ plugin }}-mac.zip**: you get **{{ plugin }}.vst3**.
    2. Copy it to `~/Library/Audio/Plug-Ins/VST3/`
       (in Finder: *Go → Go to Folder…* and paste the path).
    3. macOS blocks plugins downloaded from the internet. Open **Terminal**
       and run:

        ```
        xattr -dr com.apple.quarantine ~/Library/Audio/Plug-Ins/VST3/{{ plugin }}.vst3
        ```

=== "Windows"

    1. Unzip **{{ plugin }}-windows.zip**: you get **{{ plugin }}.vst3**.
    2. Copy it to `C:\Program Files\Common Files\VST3\`.
    3. The interface uses Microsoft **WebView2**, which is normally already
       part of Windows 10 and 11. If the plugin window stays empty, install
       the *WebView2 Runtime* from Microsoft's website.

Then let your DAW find it. In REAPER: *Preferences → Plug-ins → VST →
Re-scan*.

## 3. Prepare a track (REAPER)

1. Insert **{{ plugin }}** on a track that carries your sound (mono or
   stereo).
2. Click the track's **Route** button and set **Track channels** to at least
   the number of your loudspeakers (64 if you want everything available).
3. In the same window, under **Audio hardware outputs**, send the track's
   channels to the outputs of your audio interface (choose a multichannel
   source, for example 1–16, starting at the interface's first output).

Output 1 of the plugin feeds speaker 1 of your rig, output 2 speaker 2, and so
on: the order is set in [Settings: Rig](../interface/settings-rig.md).

!!! tip "No speakers at hand?"
    Choose **AMBI** as the algorithm and **ambiX** as the output (see
    [Ambisonic output](../workflows/ambisonic.md)): you can then listen on
    headphones through a binaural decoder, or watch the result with an
    energy visualiser.

## Updating

Download the new build and replace the old **{{ plugin }}.vst3** with it (on
macOS, run the `xattr` command again). Your projects keep their settings:
everything is saved inside the DAW project.
