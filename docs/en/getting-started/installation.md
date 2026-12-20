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

Every build is published on the repository's **Releases** page, named after
its build number.

1. Open the [latest release]({{ repo }}/releases/latest) (all versions are
   in [Releases]({{ repo }}/releases)).
2. Under **Assets**, download **{{ plugin }}-mac.zip** or
   **{{ plugin }}-windows.zip**.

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
    Choose **AMBI** as the algorithm and **ambiX** as the output type in Settings>Audio>Ambi (see
    [Ambisonic output](../workflows/ambisonic.md)): you can then listen on
    headphones through an ambisonic to binaural decoder, or watch the result with an
    energy visualiser ([you can find both here](https://plugins.iem.at/){:target="_blank"}).

## Updating

Download the new release and replace the old **{{ plugin }}.vst3** with it (on
macOS, run the `xattr` command again). Your projects keep their settings:
everything is saved inside the DAW project.
