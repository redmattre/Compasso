# Feedback and contributing

{{ product }} is open source and is developed in the open on GitHub:
[{{ repo }}]({{ repo }}). As an early tester you can shape it: every bug
report, idea and question helps.

All feedback goes through the repository's **Issues**. You need a (free)
GitHub account.

## Report a bug

1. Check the [Known issues](reference/known-issues.md) and the
   [open issues]({{ repo }}/issues): maybe it is already known. If it is,
   add what you have to that issue instead of opening a new one.
2. Open a [new issue]({{ repo }}/issues/new/choose) and choose
   **Bug report**.
3. Fill in the form. The most useful things to include:
    - the **build number** (click the logo at the top left of the plugin);
    - your system (macOS or Windows, version) and your DAW (name, version);
    - the algorithm (VBAP, AMBI Decoder, AMBI ambiX) and the movement type;
    - **what you did, what you expected, what happened instead**, step by
      step, so that someone else can make it happen again;
    - if it concerns the rig, the layout file (**Save** in the Rig tab);
    - a screenshot or a short screen recording, when the problem is visible.

One problem per issue: it makes them easier to follow and to close.

## Ask for a feature

Open a [new issue]({{ repo }}/issues/new/choose) and choose **Feature
request**. Describe the musical or technical situation first (what you are
trying to do) and then your idea of a solution: often the situation leads to a
better solution than the first idea.

## Questions and impressions

Something unclear in the manual, a behaviour you are not sure about, an
impression after a rehearsal: open an issue as well (choose **Bug report** or
**Feature request**, whichever is closer, or a blank issue). Impressions from
real rooms and real rigs are precious.

## Contribute changes (pull requests)

Code, interface and this manual can all be improved through **pull
requests**:

1. Fork the repository on GitHub and create a branch for your change.
2. Make the change. The repository's
   [README]({{ repo }}#readme) explains how the project is organised and how
   to build the plugin (it is in Italian).
3. Open a pull request describing what it changes and why, and how you tested
   it.

Small, focused pull requests are easier to review. For larger changes, open
an issue first to discuss the idea.

### Improve this manual

Each page has an **edit** button (the pencil at the top right) that opens the
page's source on GitHub: you can propose a correction directly from there.
The pages are Markdown files in `docs/en/` (English) and `docs/it/`
(Italian). To see the site on your computer while you edit:

```
pip install -r docs-tools/requirements.txt
mkdocs serve
```

and open <http://127.0.0.1:8000>.

## Licence

{{ product }} will be released as open source. The licence is being
finalised and will be published in the repository.
