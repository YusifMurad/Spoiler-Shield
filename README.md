# Spoiler Shield

A browser extension for Chrome and Brave that stops spoilers for movies and series you have not watched yet.

## What I Built and Why

I never want to be spoiled. Feeds, search results and short videos can reveal an ending before I even notice what I am looking at. I built Spoiler Shield to catch those titles for me: watched movies come from my Letterboxd export, and watched series are a list I write myself.

## Problem Solved

* Spoilers show up in search results, social feeds, Reels and Shorts without warning.
* Muting words by hand on every site is tedious and easy to forget.
* A blocker should know what you have already watched, so it does not hide things for no reason.

## Features

* Warning screen with four choices: go back, continue, add to watched list, or close the page.
* Hides matching cards on YouTube, X, Instagram, Facebook, Threads, Reddit and Google.
* Checks Reels and Shorts before they play and lets you show, skip or delete them.
* Flagged videos show why they were hidden, with Show, Delete and Undo.
* Imports watched films from a Letterboxd `watched.csv` file.
* Optional extra title list built from IMDb datasets.
* Options to hide YouTube comments and thumbnails, or turn off Reels and Shorts.
* English and Turkish interface.

## Tools & Technologies Used

* JavaScript, HTML and CSS: the extension itself (Manifest V3), with no external libraries.
* Chrome Extension APIs: local storage, content scripts and a background service worker.
* Python 3: optional script that builds `titles.js` from IMDb datasets.

## Installation & Usage

1. Clone the repository: `git clone https://github.com/YusifMurad/Spoiler-Shield.git`
2. Open `brave://extensions` (or `chrome://extensions`) and turn on Developer mode.
3. Click **Load unpacked** and select the `Spoiler-Shield` folder.
4. Open the extension, add the series you have watched, and import your Letterboxd `watched.csv`.
5. Optional: run `python3 imdb_listesi.py`, then reload the extension. The generated list is for personal use, so do not commit the new `titles.js`.

## Privacy

Your lists are stored in your browser. The extension has no server of its own. It clicks “Not interested” on a site only when you press Delete.

## Challenges Faced

* Ambiguous titles: a song or an everyday word can share its name with a film, which causes false alarms.
* Dynamic pages: sites like YouTube change content without reloading, so new content has to be checked as it appears.
* Short videos: Reels and Shorts must be checked before they are visible or audible.
* Limits: matching is text based, so a spoiler shown only inside an image or video is not detected.
