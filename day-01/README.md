# Day 1: HTML: the page skeleton

What I built: Created a personal portfolio webpage using HTML with my name, project, navigation links and contact section

What it printed: The JavaScript checker successfully passed all 7 HTML validation tests.

What I learned: Learned HTML tags, attributes, nesting, semantic elements, headings, images and how to validate an HTML webpage.

![output](output_day1.png)

> How: open Day 1 in your ByteClass classroom and do its 5 steps, all in the browser. Fill the 3 lines above. Upload your screenshot as output_day1.png (that exact name) so the picture line shows it.

---
<details><summary>Only if you use a laptop with Git (not needed in the browser)</summary>

## Learn
- Tags, attributes and nesting
- head is for the browser and Google; body is for people
- One h1, alt text on every image, lang on html

## Steps
1. Open your repo folder. Laptop: open Git Bash (Windows) or Terminal (Mac / Linux) and run `cd cbc-internship-web` then `git pull`. Colab: in a cell run `!git clone https://github.com/<your-username>/cbc-internship-web.git` (first time only), then `%cd cbc-internship-web` and `!git pull`; in Colab put `!` before every command below.
2. Not done Day 0 yet? Do it first (open Day 0 above): your repo `cbc-internship-web` must be on GitHub before you start.
3. Make the folder: `mkdir -p day-01` (it is fine if it is already there).
4. Make the file `day-01/index.html`: in VS Code press File > New File, paste the part of the Script above from the line `# ===== day-01/index.html =====` down to the next `# =====` line, press Ctrl + S (Mac: Cmd + S) and save it as `day-01/index.html`. Colab: start a new cell with the line `%%writefile day-01/index.html`, paste the script under it and run the cell.
5. Make the file `day-01/page_check.js`: in VS Code press File > New File, paste the part of the Script above from the line `# ===== day-01/page_check.js =====` down to the next `# =====` line, press Ctrl + S (Mac: Cmd + S) and save it as `day-01/page_check.js`. Colab: start a new cell with the line `%%writefile day-01/page_check.js`, paste the script under it and run the cell.
6. Run it from the repo folder: `node day-01/page_check.js`. Colab: `!node day-01/page_check.js`.
7. Read what it prints. No red error? Good. Take a screenshot of the output (Windows: Win + Shift + S, Mac: Cmd + Shift + 4) and save it as `output_day1.png`.
8. Make day-01/index.html (your own name and one project) and day-01/page_check.js.
9. Run: node day-01/page_check.js and fix every FAIL.
10. Open index.html in the browser.
11. Finish `day-01/README.md`: 3 short lines (what you built, what it printed, one thing you learned) plus your answers to the steps above. Save the screenshot in the same folder as `output_day1.png` and add the line `![output](output_day1.png)`.
12. Save it on GitHub: `git add .` then `git commit -m "Day 1: HTML: the page skeleton"` then `git push`. (No Git on this computer? On your repo page press Add file > Upload files, drop the files into the right folder and press Commit changes.)
13. Open https://github.com/<your-username>/cbc-internship-web/tree/main/day-01 and check your files are there. Copy that address, paste it in the Day 1 box below and press Send. Day 2 opens at once.
14. Stuck? `ModuleNotFoundError` = run `pip install -r requirements.txt`. `python: command not found` = use `python3`. `No such file or directory` / `FileNotFoundError` = you are not in the repo folder: run `cd cbc-internship-web` first. Still stuck: ask in the class Q&A with a screenshot.

## Task
Write your one-page portfolio in HTML that passes all 7 page checks.

## Run
```
node day-01/page_check.js
```

Put your work in this folder, push, and send the folder link in ByteClass.

</details>
