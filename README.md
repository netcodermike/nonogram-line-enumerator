# Nonogram Line Enumerator

Find all consistent patterns for one nonogram row and identify forced cells.

![Sample run from Nonogram Line Enumerator](docs/demo.webp)

## Run

Install Node.js 22 or newer. Run these commands from the repository root.

```sh
node app.mjs sample.json
```

Replace `sample.json` with a JSON file following the same structure. The app prints a JSON report to standard output.

Use 1 to 18 cells, with ? unknown, # filled and . empty. Runs are positive lengths separated by at least one empty cell.

## Verify

Run `python check.py` with Python 3.11 or newer after the build step when applicable. The check verifies the bundled scenario and confirms that an invalid input returns an error.

The browser edition shows the number of completions still consistent with your marks. **Undo mark** reverses both manual changes and a filled-in hint. Its row evaluator is shared with the Node CLI.
