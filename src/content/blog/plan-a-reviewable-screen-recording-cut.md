---
featureAsBlog: true
title: plan-a-reviewable-screen-recording-cut
name: "Plan a reviewable cut for a software demo"
date: "12-24-2026"
updateDate: "12-24-2026"
author: "BlueSkyID666"
tags: "video editing, developer documentation, AI agents"
followLink: "https://github.com/BlueSkyID666"
---

A screen recording often captures the useful action and the waiting around it. A reviewer needs to know which frames made it into your release demo and whether the result shown at the end is actually in the source. Write down that decision before you ask an agent to render anything.

[OrkasVideoStudio](https://github.com/Orkas-AI/Orkas-VideoStudio) gives a coding agent editing operations for supplied footage, including trimming, joining clips, adding captions and rendering a local MP4. This example uses a simple cut sheet so reviewers can compare the result with the recording. The footage names and timings are illustrative.

## Choose the evidence that stays on screen

Suppose a developer records a 78-second demo of adding a CSV to a reporting app. Keep only three parts that a reviewer can confirm in the recording. Source ranges are written in minutes and seconds and end just before the second timestamp.

| Source range | Output range | What the viewer should see |
| --- | --- | --- |
| 00:05–00:17 | 00:00–00:12 | The import screen before the file is selected |
| 00:31–00:49 | 00:12–00:30 | Selecting the CSV and confirming the import |
| 01:02–01:14 | 00:30–00:42 | A result table with the imported rows |

The three ranges contribute 12, 18 and 12 seconds. Their running total is 42 seconds. If a cut must move to keep a menu visible, update both the source range and every output timestamp that follows it.

## Turn the cut sheet into an editing instruction

Give the coding agent the following instruction along with a recording you are allowed to use.

> Open `demo-take.mp4` with the OrkasVideoStudio editing tools. Confirm that the recording contains the three source ranges above. Trim those ranges, join them in the given order and preserve the original dimensions. Overlay the cues below at their output timestamps. Export `demo-review.mp4` and return the exact cut sheet. If a source range lacks the action it is supposed to show, stop at that range and ask for a corrected timestamp. Keep the input file intact.

For this example the short action cues could be a separate SRT file. It gives someone reviewing the recording a second artifact to compare without asking them to scrub the entire video.

```srt
1
00:00:01,000 --> 00:00:05,000
Open the CSV import screen.

2
00:00:13,000 --> 00:00:18,000
Select the input file and confirm.

3
00:00:31,000 --> 00:00:37,000
Check the rows in the result table.
```

These are editorial cues. If the source contains narration, add a transcript at the actual speech timestamps instead of presenting the cue text as a transcript. Keep the cues legible and clear of the controls the viewer needs to see.

## Verify before sharing

Play the join points around 00:12 and 00:30. Check that the second clip actually shows a file selection and the final clip shows the same operation's result table. Look at one frame where each cue is visible. Check that names, file paths and any sample customer data are appropriate for release.

You can check the encoded duration without playing the full file.

```sh
ffprobe -v error -show_entries format=duration -of csv=p=0 demo-review.mp4
```

Expect approximately 42 seconds for the example. Frame boundaries can add a small difference, but a much longer file is a reason to review the cut sheet. Archive the final MP4 and the accepted cut sheet together. A reviewer then has a reproducible way to tell what changed if the interface or narration needs another pass.

Disclosure: contributed on behalf of OrkasVideoStudio with AI assistance.
