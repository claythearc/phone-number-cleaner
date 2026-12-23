# Phone Number Cleaner

A small Chrome extension for LeadPerfection. When you copy a phone number, it strips the formatting so you paste just the digits:

`(931) - 555 - 5555` becomes `9315555555`

It also ignores anything picked up around the number, such as the label after it or image text before it:

`(555) 555 - 5555 (Home)` becomes `5555555555`

It only runs on LeadPerfection pages and does not send anything anywhere.

## Install (about 2 minutes)

1. **Download it:** [phone-cleaner-extension.zip](https://github.com/claythearc/phone-number-cleaner/releases/latest/download/phone-cleaner-extension.zip)
2. **Unzip it:** find the file in your Downloads folder, right-click it, and choose **Extract All**. Put the extracted folder somewhere it can stay, such as Documents. Chrome uses this folder every time it starts, so don't delete it afterwards.
3. **Open the extensions page:** in Chrome, type `chrome://extensions` in the address bar and press Enter.
4. **Turn on Developer mode:** it's a switch in the top-right corner of that page.
5. **Load it:** click **Load unpacked** (top-left), pick the folder you extracted in step 2, and click **Select Folder**.

"Phone Number Cleaner" should now appear in the list. Refresh any LeadPerfection tabs you already had open.

## Using it

Highlight a phone number in LeadPerfection and copy it as usual (Ctrl+C). A green "Phone number cleaned!" box appears briefly in the top-right corner, and whatever you paste will be digits only.

## Good to know

- If your selection contains more than one phone number, or is a long block of text, it is copied unchanged.
- Chrome may occasionally show a warning about "developer mode extensions". That's expected for extensions installed this way; just close it.
- To update, download the new zip, extract it over the old folder, then click the round reload arrow on the extension's card at `chrome://extensions`.
- To remove it, click **Remove** on that same card.
- It works the same way in Microsoft Edge; use `edge://extensions` instead.

## For the maintainer

Pushing a version tag builds the zip and publishes a release automatically:

```
git tag v1.1
git push origin v1.1
```

Creating the release from the GitHub **Releases** page with a new tag works too; the zip is attached to it a minute or so later.
