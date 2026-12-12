# Day 12: Project: the back end

What I built: ...

What it printed: ...

What I learned: ...

![output](output_day12.png)

> How: open Day 12 in your ByteClass classroom and do its 5 steps, all in the browser. Fill the 3 lines above. Upload your screenshot as output_day12.png (that exact name) so the picture line shows it.

---
<details><summary>Only if you use a laptop with Git (not needed in the browser)</summary>

## Learn
- One server file: routes, checks, database
- Rate limit the public form
- Admin routes need a token from an env variable

## Steps
1. Open your repo folder. Laptop: open Git Bash (Windows) or Terminal (Mac / Linux) and run `cd cbc-internship-web` then `git pull`. Colab: in a cell run `!git clone https://github.com/<your-username>/cbc-internship-web.git` (first time only), then `%cd cbc-internship-web` and `!git pull`; in Colab put `!` before every command below.
2. Make the folder: `mkdir -p project day-12` (it is fine if it is already there).
3. Make the file `project/server.js`: in VS Code press File > New File, paste the part of the Script above from the line `# ===== project/server.js =====` down to the next `# =====` line, press Ctrl + S (Mac: Cmd + S) and save it as `project/server.js`. Colab: start a new cell with the line `%%writefile project/server.js`, paste the script under it and run the cell.
4. Make the file `day-12/server_test.js`: in VS Code press File > New File, paste the part of the Script above from the line `# ===== day-12/server_test.js =====` down to the next `# =====` line, press Ctrl + S (Mac: Cmd + S) and save it as `day-12/server_test.js`. Colab: start a new cell with the line `%%writefile day-12/server_test.js`, paste the script under it and run the cell.
5. Run it from the repo folder: `node day-12/server_test.js`. Colab: `!node day-12/server_test.js`.
6. Read what it prints. No red error? Good. Take a screenshot of the output (Windows: Win + Shift + S, Mac: Cmd + Shift + 4) and save it as `output_day12.png`.
7. Make project/server.js from the script and day-12/server_test.js.
8. Run the app: ADMIN_TOKEN=pick-a-long-one node project/server.js (Windows: set ADMIN_TOKEN=... first).
9. Finish `project/README.md`: 3 short lines (what you built, what it printed, one thing you learned) plus your answers to the steps above. Save the screenshot in the same folder as `output_day12.png` and add the line `![output](output_day12.png)`.
10. Save it on GitHub: `git add .` then `git commit -m "Day 12: Project: the back end"` then `git push`. (No Git on this computer? On your repo page press Add file > Upload files, drop the files into the right folder and press Commit changes.)
11. Open https://github.com/<your-username>/cbc-internship-web/tree/main/project and check your files are there. Copy that address, paste it in the Day 12 box below and press Send. Day 13 opens at once.
12. Stuck? `ModuleNotFoundError` = run `pip install -r requirements.txt`. `python: command not found` = use `python3`. `No such file or directory` / `FileNotFoundError` = you are not in the repo folder: run `cd cbc-internship-web` first. Still stuck: ask in the class Q&A with a screenshot.

## Task
Build the API with SQLite, server checks, a rate limit and an admin list, and pass the 6 tests.

## Run
```
node day-12/server_test.js
```

Put your work in this folder, push, and send the folder link in ByteClass.

</details>
