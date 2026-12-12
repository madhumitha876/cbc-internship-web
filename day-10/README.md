# Day 10: Login basics: hashing and tokens

What I built: ...

What it printed: ...

What I learned: ...

![output](output_day10.png)

> How: open Day 10 in your ByteClass classroom and do its 5 steps, all in the browser. Fill the 3 lines above. Upload your screenshot as output_day10.png (that exact name) so the picture line shows it.

---
<details><summary>Only if you use a laptop with Git (not needed in the browser)</summary>

## Learn
- Never store a password: store a salted, slow hash (scrypt)
- A signed token proves who you are; changing it breaks the signature
- Secrets live in environment variables, never in code

## Steps
1. Open your repo folder. Laptop: open Git Bash (Windows) or Terminal (Mac / Linux) and run `cd cbc-internship-web` then `git pull`. Colab: in a cell run `!git clone https://github.com/<your-username>/cbc-internship-web.git` (first time only), then `%cd cbc-internship-web` and `!git pull`; in Colab put `!` before every command below.
2. Make the folder: `mkdir -p day-10` (it is fine if it is already there).
3. Make the file `day-10/auth.js`: in VS Code press File > New File, paste the whole Script above, press Ctrl + S (Mac: Cmd + S) and save it as `day-10/auth.js`. Colab: start a new cell with the line `%%writefile day-10/auth.js`, paste the script under it and run the cell.
4. Run it from the repo folder: `node day-10/auth.js`. Colab: `!node day-10/auth.js`.
5. Read what it prints. No red error? Good. Take a screenshot of the output (Windows: Win + Shift + S, Mac: Cmd + Shift + 4) and save it as `output_day10.png`.
6. Write in README: why does the same password give a different hash each time?
7. Finish `day-10/README.md`: 3 short lines (what you built, what it printed, one thing you learned) plus your answers to the steps above. Save the screenshot in the same folder as `output_day10.png` and add the line `![output](output_day10.png)`.
8. Save it on GitHub: `git add .` then `git commit -m "Day 10: Login basics: hashing and tokens"` then `git push`. (No Git on this computer? On your repo page press Add file > Upload files, drop the files into the right folder and press Commit changes.)
9. Open https://github.com/<your-username>/cbc-internship-web/tree/main/day-10 and check your files are there. Copy that address, paste it in the Day 10 box below and press Send. Day 11 opens at once.
10. Stuck? `ModuleNotFoundError` = run `pip install -r requirements.txt`. `python: command not found` = use `python3`. `No such file or directory` / `FileNotFoundError` = you are not in the repo folder: run `cd cbc-internship-web` first. Still stuck: ask in the class Q&A with a screenshot.

## Task
Hash and check a password with scrypt, sign a token with HMAC, and show that a changed or expired token is refused.

## Run
```
node day-10/auth.js
```

Put your work in this folder, push, and send the folder link in ByteClass.

</details>
