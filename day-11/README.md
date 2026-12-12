# Day 11: Project: plan the Course enquiry app

What I built: ...

What it printed: ...

What I learned: ...

![output](output_day11.png)

> How: open Day 11 in your ByteClass classroom and do its 5 steps, all in the browser. Fill the 3 lines above. Upload your screenshot as output_day11.png (that exact name) so the picture line shows it.

---
<details><summary>Only if you use a laptop with Git (not needed in the browser)</summary>

## Learn
- Pages, API and data first, code second
- Write who can call each route
- Done means: tests, checks, admin token, phone layout

## Steps
1. Open your repo folder. Laptop: open Git Bash (Windows) or Terminal (Mac / Linux) and run `cd cbc-internship-web` then `git pull`. Colab: in a cell run `!git clone https://github.com/<your-username>/cbc-internship-web.git` (first time only), then `%cd cbc-internship-web` and `!git pull`; in Colab put `!` before every command below.
2. Make the folder: `mkdir -p day-11` (it is fine if it is already there).
3. Make the file `day-11/plan.js`: in VS Code press File > New File, paste the whole Script above, press Ctrl + S (Mac: Cmd + S) and save it as `day-11/plan.js`. Colab: start a new cell with the line `%%writefile day-11/plan.js`, paste the script under it and run the cell.
4. Run it from the repo folder: `node day-11/plan.js`. Colab: `!node day-11/plan.js`.
5. Read what it prints. No red error? Good. Take a screenshot of the output (Windows: Win + Shift + S, Mac: Cmd + Shift + 4) and save it as `output_day11.png`.
6. When you run it, it writes project/API.md.
7. Add one route of your own to the plan (for example DELETE an enquiry, admin only).
8. Finish `day-11/README.md`: 3 short lines (what you built, what it printed, one thing you learned) plus your answers to the steps above. Save the screenshot in the same folder as `output_day11.png` and add the line `![output](output_day11.png)`.
9. Save it on GitHub: `git add .` then `git commit -m "Day 11: Project: plan the Course enquiry app"` then `git push`. (No Git on this computer? On your repo page press Add file > Upload files, drop the files into the right folder and press Commit changes.)
10. Open https://github.com/<your-username>/cbc-internship-web/tree/main/day-11 and check your files are there. Copy that address, paste it in the Day 11 box below and press Send. Day 12 opens at once.
11. Stuck? `ModuleNotFoundError` = run `pip install -r requirements.txt`. `python: command not found` = use `python3`. `No such file or directory` / `FileNotFoundError` = you are not in the repo folder: run `cd cbc-internship-web` first. Still stuck: ask in the class Q&A with a screenshot.

## Task
Plan the app: 4 routes with who may call them, the data and what done means, in project/API.md.

## Run
```
node day-11/plan.js
```

Put your work in this folder, push, and send the folder link in ByteClass.

</details>
