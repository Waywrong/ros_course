# W15 網頁

- `index.html`：課堂範例。先 `ros2 launch w15_web web.launch.py`，再用瀏覽器打開這個檔案。
- `roslib.min.js`：[roslibjs](https://github.com/RobotWebTools/roslibjs) 1.4.1，從 npm 套件 `roslib@1.4.1` 的 `build/roslib.min.js` 原封不動複製（SHA-256 `3c510df2bc04be9d5b07efafb01eb5f473d8a5092d93292351a715ca60daf9d6`）。放在 repo 裡，教室沒有網路也能用。授權是 BSD，全文在 `LICENSE-roslibjs`（內文是三條款的 BSD；npm 的套件資料寫 BSD-2-Clause，以檔案內文為準）。
  - roslibjs 2.x 只提供 ES module（要用 `import`），不能像這裡用一個 `<script src>` 載入，所以用 1.4.1。
- 自己的網頁（作業 6）：把 `roslib.min.js` 一起複製到自己的資料夾，和 html 檔放在一起。

---

# W15 web page

- `index.html`: the in-class example. Start `ros2 launch w15_web web.launch.py`, then open this file in a browser.
- `roslib.min.js`: [roslibjs](https://github.com/RobotWebTools/roslibjs) 1.4.1, copied unchanged from `build/roslib.min.js` in the npm package `roslib@1.4.1` (SHA-256 `3c510df2bc04be9d5b07efafb01eb5f473d8a5092d93292351a715ca60daf9d6`). It lives in the repo so it works without a network in the classroom. It is BSD-licensed; the full text is in `LICENSE-roslibjs` (the text is the three-clause BSD license; npm's metadata says BSD-2-Clause, and the file's text is what counts).
  - roslibjs 2.x ships only as an ES module (it needs `import`) and can't be loaded with one `<script src>` as here, hence 1.4.1.
- Your own page (homework 6): copy `roslib.min.js` into your folder, next to your html file.
