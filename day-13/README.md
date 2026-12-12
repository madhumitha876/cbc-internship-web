# Day 13: Project: the front end

What I built: ...

What it printed: ...

What I learned: ...

![output](output_day13.png)

> How: open Day 13 in your ByteClass classroom and do its 5 steps, all in the browser. Fill the 3 lines above. Upload your screenshot as output_day13.png (that exact name) so the picture line shows it.

---
<details><summary>Only if you use a laptop with Git (not needed in the browser)</summary>

## Learn
- A form that sends JSON with fetch
- Show the server's error messages to the user
- textContent, never innerHTML, for data

## Steps
1. Open your repo folder. Laptop: open Git Bash (Windows) or Terminal (Mac / Linux) and run `cd cbc-internship-web` then `git pull`. Colab: in a cell run `!git clone https://github.com/<your-username>/cbc-internship-web.git` (first time only), then `%cd cbc-internship-web` and `!git pull`; in Colab put `!` before every command below.
2. Make the folder: `mkdir -p project/public day-13` (it is fine if it is already there).
3. Make the file `project/public/index.html`: in VS Code press File > New File, paste the part of the Script above from the line `# ===== project/public/index.html =====` down to the next `# =====` line, press Ctrl + S (Mac: Cmd + S) and save it as `project/public/index.html`. Colab: start a new cell with the line `%%writefile project/public/index.html`, paste the script under it and run the cell.
4. Make the file `project/public/app.js`: in VS Code press File > New File, paste the part of the Script above from the line `# ===== project/public/app.js =====` down to the next `# =====` line, press Ctrl + S (Mac: Cmd + S) and save it as `project/public/app.js`. Colab: start a new cell with the line `%%writefile project/public/app.js`, paste the script under it and run the cell.
5. Make the file `project/public/style.css`: in VS Code press File > New File, paste the part of the Script above from the line `# ===== project/public/style.css =====` down to the next `# =====` line, press Ctrl + S (Mac: Cmd + S) and save it as `project/public/style.css`. Colab: start a new cell with the line `%%writefile project/public/style.css`, paste the script under it and run the cell.
6. Make the file `day-13/front_test.js`: in VS Code press File > New File, paste the part of the Script above from the line `# ===== day-13/front_test.js =====` down to the next `# =====` line, press Ctrl + S (Mac: Cmd + S) and save it as `day-13/front_test.js`. Colab: start a new cell with the line `%%writefile day-13/front_test.js`, paste the script under it and run the cell.
7. Run it from the repo folder: `node day-13/front_test.js`. Colab: `!node day-13/front_test.js`.
8. Read what it prints. No red error? Good. Take a screenshot of the output (Windows: Win + Shift + S, Mac: Cmd + Shift + 4) and save it as `output_day13.png`.
9. Make project/public/index.html, app.js and style.css, and day-13/front_test.js.
10. Start the server and fill the form on your phone (same Wi-Fi) or in phone view.
11. Finish `project/README.md`: 3 short lines (what you built, what it printed, one thing you learned) plus your answers to the steps above. Save the screenshot in the same folder as `output_day13.png` and add the line `![output](output_day13.png)`.
12. Save it on GitHub: `git add .` then `git commit -m "Day 13: Project: the front end"` then `git push`. (No Git on this computer? On your repo page press Add file > Upload files, drop the files into the right folder and press Commit changes.)
13. Open https://github.com/<your-username>/cbc-internship-web/tree/main/project and check your files are there. Copy that address, paste it in the Day 13 box below and press Send. Day 14 opens at once.
14. Stuck? `ModuleNotFoundError` = run `pip install -r requirements.txt`. `python: command not found` = use `python3`. `No such file or directory` / `FileNotFoundError` = you are not in the repo folder: run `cd cbc-internship-web` first. Still stuck: ask in the class Q&A with a screenshot.

## Task
Build the enquiry page: course cards with a level filter and a form that shows the server's answer, passing the 6 front-end checks.

## Run
```
node day-13/front_test.js
```

Put your work in this folder, push, and send the folder link in ByteClass.

</details>
