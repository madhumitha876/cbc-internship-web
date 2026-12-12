# Day 8: A database: SQLite

What I built: ...

What it printed: ...

What I learned: ...

![output](output_day8.png)

> How: open Day 8 in your ByteClass classroom and do its 5 steps, all in the browser. Fill the 3 lines above. Upload your screenshot as output_day8.png (that exact name) so the picture line shows it.

---
<details><summary>Only if you use a laptop with Git (not needed in the browser)</summary>

## Learn
- Tables, rows, SQL: SELECT, WHERE, GROUP BY
- SQLite is built into Node 22.13+ (node:sqlite), no install
- Always use ? parameters: they stop SQL injection

## Steps
1. Open your repo folder. Laptop: open Git Bash (Windows) or Terminal (Mac / Linux) and run `cd cbc-internship-web` then `git pull`. Colab: in a cell run `!git clone https://github.com/<your-username>/cbc-internship-web.git` (first time only), then `%cd cbc-internship-web` and `!git pull`; in Colab put `!` before every command below.
2. Make the folder: `mkdir -p day-08` (it is fine if it is already there).
3. Make the file `day-08/db.js`: in VS Code press File > New File, paste the whole Script above, press Ctrl + S (Mac: Cmd + S) and save it as `day-08/db.js`. Colab: start a new cell with the line `%%writefile day-08/db.js`, paste the script under it and run the cell.
4. Run it from the repo folder: `node day-08/db.js`. Colab: `!node day-08/db.js`.
5. Read what it prints. No red error? Good. Take a screenshot of the output (Windows: Win + Shift + S, Mac: Cmd + Shift + 4) and save it as `output_day8.png`.
6. When you run it, node day-08/db.js (a warning that SQLite is experimental is normal).
7. Change :memory: to shop.db and run twice: what happens to the row count?
8. Finish `day-08/README.md`: 3 short lines (what you built, what it printed, one thing you learned) plus your answers to the steps above. Save the screenshot in the same folder as `output_day8.png` and add the line `![output](output_day8.png)`.
9. Save it on GitHub: `git add .` then `git commit -m "Day 8: A database: SQLite"` then `git push`. (No Git on this computer? On your repo page press Add file > Upload files, drop the files into the right folder and press Commit changes.)
10. Open https://github.com/<your-username>/cbc-internship-web/tree/main/day-08 and check your files are there. Copy that address, paste it in the Day 8 box below and press Send. Day 9 opens at once.
11. Stuck? `ModuleNotFoundError` = run `pip install -r requirements.txt`. `python: command not found` = use `python3`. `No such file or directory` / `FileNotFoundError` = you are not in the repo folder: run `cd cbc-internship-web` first. Still stuck: ask in the class Q&A with a screenshot.

## Task
Load the products into SQLite and answer: the count, products and top price per category, the best 3 in stock under Rs 300, and show that a trick input finds nothing.

## Run
```
node day-08/db.js
```

Put your work in this folder, push, and send the folder link in ByteClass.

</details>
