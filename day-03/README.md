# Day 3: JavaScript basics

What I built: A JavaScript product analysis program using real product data from a JSON file. It calculates stock availability, total stock value, product categories, top-rated products, and the most expensive book.

What it printed: Total products, in-stock and out-of-stock counts, total stock value in Rs, products per category, top-rated products, products under Rs 200, and the most expensive book.

What I learned: I learned how to use const, arrays, objects, filter(), reduce(), sort(), map(), arrow functions, and console.log() to analyze real-world data using JavaScript.

![output](output_day3.png)

> How: open Day 3 in your ByteClass classroom and do its 5 steps, all in the browser. Fill the 3 lines above. Upload your screenshot as output_day3.png (that exact name) so the picture line shows it.

---
<details><summary>Only if you use a laptop with Git (not needed in the browser)</summary>

## Learn
- let, const, functions and arrow functions
- Arrays of objects: map, filter, reduce, sort
- console.log is your best friend

## Steps
1. Open your repo folder. Laptop: open Git Bash (Windows) or Terminal (Mac / Linux) and run `cd cbc-internship-web` then `git pull`. Colab: in a cell run `!git clone https://github.com/<your-username>/cbc-internship-web.git` (first time only), then `%cd cbc-internship-web` and `!git pull`; in Colab put `!` before every command below.
2. Make the folder: `mkdir -p day-03` (it is fine if it is already there).
3. Make the file `day-03/products.js`: in VS Code press File > New File, paste the whole Script above, press Ctrl + S (Mac: Cmd + S) and save it as `day-03/products.js`. Colab: start a new cell with the line `%%writefile day-03/products.js`, paste the script under it and run the cell.
4. Run it from the repo folder: `node day-03/products.js`. Colab: `!node day-03/products.js`.
5. Read what it prints. No red error? Good. Take a screenshot of the output (Windows: Win + Shift + S, Mac: Cmd + Shift + 4) and save it as `output_day3.png`.
6. When you run it, node day-03/products.js.
7. Add one line: the most expensive product in Books.
8. Finish `day-03/README.md`: 3 short lines (what you built, what it printed, one thing you learned) plus your answers to the steps above. Save the screenshot in the same folder as `output_day3.png` and add the line `![output](output_day3.png)`.
9. Save it on GitHub: `git add .` then `git commit -m "Day 3: JavaScript basics"` then `git push`. (No Git on this computer? On your repo page press Add file > Upload files, drop the files into the right folder and press Commit changes.)
10. Open https://github.com/<your-username>/cbc-internship-web/tree/main/day-03 and check your files are there. Copy that address, paste it in the Day 3 box below and press Send. Day 4 opens at once.
11. Stuck? `ModuleNotFoundError` = run `pip install -r requirements.txt`. `python: command not found` = use `python3`. `No such file or directory` / `FileNotFoundError` = you are not in the repo folder: run `cd cbc-internship-web` first. Still stuck: ask in the class Q&A with a screenshot.

## Task
With data/products.json, count products in and out of stock, the stock value, products per category, the top 3 by rating and those under Rs 200.

## Run
```
node day-03/products.js
```

Put your work in this folder, push, and send the folder link in ByteClass.

</details>
