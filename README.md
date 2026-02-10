# Copilot Ralph

<p>
	<img src="screenshots/ss02.png" alt="Copilot Ralph screenshot" width="640">
</p>

## Download

**macOS (Universal DMG, v1.0.0):** [Download Release](https://github.com/ashiqsultan/copilot-ralph/releases/download/v1.0.0/CopilotRalph.dmg)

>If you need a checksum or additional installer formats, please check [Releases page](https://github.com/ashiqsultan/copilot-ralph/releases/).


## What is this

A desktop application to define requirements in a simple UI and execute using copilot in a loop mode.

### Benifits

- Contains plan mode
- Each requirement runs in its own call, so the context window can focus on the current task
- Does git commit on each change
- View what files changed in git viewet
- Full visibiliy on whats happening as everything is store as plain json and txt files.

### How it works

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



**Installation (macOS)**

1. Download the `.dmg` file from the link above.
2. Open the disk image and drag the "Copilot Ralph" app into your `Applications` folder.
3. Eject the disk image and run the app from `Applications`.

If macOS prevents the app from opening due to security settings, open **System Settings → Privacy & Security** and click "Open Anyway" for Copilot Ralph, or right-click the app and choose "Open" to bypass Gatekeeper for this app.



