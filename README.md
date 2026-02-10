# Copilot Ralph

A desktop application to vibe code using GitHub Copilot. Define your tasks in a simple UI to build them in a Ralph loop way.

<div align="center"><img src="screenshots/ss02.png" alt="Copilot Ralph screenshot" width="640"></div>

## Download

**MacOS:** [Download link](https://github.com/ashiqsultan/copilot-ralph/releases/download/v1.0.0/CopilotRalph.dmg) (universal dmg)

> For checksum check [Releases page](https://github.com/ashiqsultan/copilot-ralph/releases/).

## Requirement

You need to have copilot cli installed

If not please refer [GitHub Copilot CLI Installation](https://github.com/github/copilot-cli?tab=readme-ov-file#installation)

## Whats included

- Plan mode
- Each requirement runs in a separate call, to prevent llm context rot.
- Git commit on each task
- View files chanes on each task in git diff view
- Full visibiliy on whats happening as everything is store as plain json and txt files.

## How it works

The requirements are stored in plain JSON file
Plan mode is optional, but recommended. The entire plan is sent as a single call to AI.
The plan is stored for each requirement
Starting the execution mode will pick the requirements one by one and build the application

### Why I build this?

Im poor to have claude subscription and copilot is the only cheapest subscription I can find right now with decent models/

## Dev setup

Use npm or bun but fallback to npm if build not working

- Install packages with -> `npm install`
- Start dev mode -> `npm run dev`

## How to build for prod

- Test package locally -> `npm run package`
- Build production installer -> `npm run make`

The front end is built in React using Vite. Running the `npm run built` command will create the `dist` folder which contains the final code to be packaged.
