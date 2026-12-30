# Snow Sprint Log

A manual practice log for the five-car edition of [RAVE 34](https://rave34.net/). Keep the files together and open index.html in a browser. No installation, server or game connection is required. The game link in the header is optional.

1. Pick a car and give the steering assist setting a label of up to 32 characters. Change the default “My setup” if you plan to compare settings.
2. Enter a positive finish time like 1:52.37 and choose **Add finish**. Use one to three digits for minutes and two for seconds (00–59). The optional fraction accepts one or two digits with a dot or comma.
3. Leave the time blank and choose **Log restart** if you abandon a run. Each restart adds one start. Only finishes contribute to best and median times.
4. Select a car and label to switch groups, or click a setup in the history. Labels ignore capitalization and extra spaces. **Undo last** removes the latest attempt across all groups.

For example, two finishes of 1:50.00 and 1:54.01 with one restart give a finish rate of 66.7%, a best of 1:50.00 and a median of 1:52.005. A third decimal appears when the middle two times average to a half-hundredth.

Entries live only in the current page. Record any results you want to keep before refreshing or closing it. This tool uses no cookies, analytics, game code or external libraries.

## Tests

Run `node --test sprint.test.js` with Node.js 18 or newer. The tests use built-in modules only.
