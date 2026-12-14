---
title: 'Using Expect in SSH Bookmark Startup Scripts'
description: Run sudo su after SSH login and have electerm wait for the password prompt before replying. Learn how to set up Command and Expect steps and what happens if sudo skips the prompt.
date: 2026-12-14
tags: [ssh, bookmark, expect, sudo, automation]
---

If you run `sudo su` every time you open an SSH bookmark, you might be tempted to put the command on one line of your startup script and the password on the next. But what if `sudo` skips the password prompt? The shell could read your password as a command.

In **electerm v6.5.8**, SSH bookmarks gained a new startup step called **Expect**. A **Command** step runs `sudo su`. The **Expect** step waits for specific text in the terminal before sending a reply and pressing Enter.

## Check the prompt on your server

Connect as a user who can run `sudo su` and try it once by hand. Here’s a typical session for a user named `alice`.

```text
alice@dev:~$ sudo su
[sudo] password for alice:
```

Copy just the prompt, including the final colon. Press **Ctrl+C** to cancel the request. Under the [default sudo policy](https://man7.org/linux/man-pages/man5/sudoers.5.html), the password here is Alice’s own account password.

## Add two steps to the bookmark

**The Response field is visible in the editor and saved with the bookmark.** Only use a saved reply on a trusted host where you’re comfortable storing that password. To enter it yourself each time, add only the **Command** step and type your password in the terminal when prompted.

1. Edit the SSH bookmark and open **Authentication → Run script**.
2. Click **+ Run script**. Leave **Type** set to **Command**, keep the default **500 ms** delay, and enter `sudo su`.
3. Click **+ Run script** again. Change **Type** to **Expect** and fill in both fields.

| Field | What to enter |
| --- | --- |
| **Text to match** | `[sudo] password for alice:` or the exact prompt you copied |
| **Response** | The password you would type at that prompt, without extra quotes or a newline |

Save the bookmark and open a new connection. The bookmark editor’s **Test connection** button skips startup scripts. Once the shell appears, run `whoami` to check that it prints `root`. Type `exit` to return to your original shell.

## What if the prompt never appears?

Expect looks for **literal, case-sensitive text** in new terminal output. The brackets in `[sudo]` need no escaping. Use the full prompt so an unrelated line containing `password` won’t trigger the reply.

If the prompt doesn’t match within **10 seconds**, electerm warns you and stops the remaining startup steps. This can happen even when `sudo su` succeeds because `sudo` may remember a recent authentication. If your server never asks for a password, keep just the **Command** step.
