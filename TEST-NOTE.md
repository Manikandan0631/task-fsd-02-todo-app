# Test note: My task list (Manikandan S)

Tested in headless Chromium with dummy tasks.

| Check | Result |
|---|---|
| Add three tasks, refresh | All three returned |
| Delete the middle task, refresh | It stayed deleted; the other two returned |
| Boundary: add spaces only | Rejected with a message |
| Type HTML (<b>x</b>) | Shown as plain text |
| 200-character word at 320px wide | No sideways scrolling |
| Invalid saved data | Page loaded with an empty list, no errors |

## What changed
Completed the add and delete TODOs, added messages (including for a failed save) and styled the list.

## One decision (rewrite in your own words)
Task text is inserted with textContent, so anything typed is never run as HTML.

## One thing I learned (write this yourself)
TODO
