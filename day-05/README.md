# Day 5: fetch, JSON and async

What I built: Created a local HTTP server using Node.js, fetched course data using fetch(), and handled JSON responses using async/await.

What it printed:
-Status: 200 | courses: 6
-Free courses: Python for beginners, Web basics: HTML, CSS, JS
-Average paid fee: Rs 2749
-Longest course: Cloud and DevOps - 6 weeks
-Wrong path: 404 not found
-Server down: caught the error

What I learned: Learned how to use fetch, JSON, async/await, HTTP status codes, and try-catch error handling in Node.js.

![output](output_day5.png)

> How: open Day 5 in your ByteClass classroom and do its 5 steps, all in the browser. Fill the 3 lines above. Upload your screenshot as output_day5.png (that exact name) so the picture line shows it.

---
<details><summary>Only if you use a laptop with Git (not needed in the browser)</summary>

## Learn
- An API answers with JSON
- async / await waits without freezing the page
- Always handle the error: wrong path, server down

## Steps
1. Open your repo folder. Laptop: open Git Bash (Windows) or Terminal (Mac / Linux) and run `cd cbc-internship-web` then `git pull`. Colab: in a cell run `!git clone https://github.com/<your-username>/cbc-internship-web.git` (first time only), then `%cd cbc-internship-web` and `!git pull`; in Colab put `!` before every command below.
2. Make the folder: `mkdir -p day-05` (it is fine if it is already there).
3. Make the file `day-05/fetch_demo.js`: in VS Code press File > New File, paste the whole Script above, press Ctrl + S (Mac: Cmd + S) and save it as `day-05/fetch_demo.js`. Colab: start a new cell with the line `%%writefile day-05/fetch_demo.js`, paste the script under it and run the cell.
4. Run it from the repo folder: `node day-05/fetch_demo.js`. Colab: `!node day-05/fetch_demo.js`.
5. Read what it prints. No red error? Good. Take a screenshot of the output (Windows: Win + Shift + S, Mac: Cmd + Shift + 4) and save it as `output_day5.png`.
6. Add one more line: the longest course in weeks.
7. Finish `day-05/README.md`: 3 short lines (what you built, what it printed, one thing you learned) plus your answers to the steps above. Save the screenshot in the same folder as `output_day5.png` and add the line `![output](output_day5.png)`.
8. Save it on GitHub: `git add .` then `git commit -m "Day 5: fetch, JSON and async"` then `git push`. (No Git on this computer? On your repo page press Add file > Upload files, drop the files into the right folder and press Commit changes.)
9. Open https://github.com/<your-username>/cbc-internship-web/tree/main/day-05 and check your files are there. Copy that address, paste it in the Day 5 box below and press Send. Day 6 opens at once.
10. Stuck? `ModuleNotFoundError` = run `pip install -r requirements.txt`. `python: command not found` = use `python3`. `No such file or directory` / `FileNotFoundError` = you are not in the repo folder: run `cd cbc-internship-web` first. Still stuck: ask in the class Q&A with a screenshot.

## Task
Fetch the course list from a local API, list the free courses and the average paid fee, and handle a 404 and a server that is down.

## Run
```
node day-05/fetch_demo.js
```

Put your work in this folder, push, and send the folder link in ByteClass.

</details>
