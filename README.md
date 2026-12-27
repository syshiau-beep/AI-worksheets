# AI 互動學習單（GitHub Pages 版）

14 份 AI 互動學習單放在這個倉庫，學生用網頁連結填寫，送出後立即看到分數；
作答資料與分數會自動記錄到老師的 Google 試算表，老師可下載成 Excel。

網站首頁（總表）：`index.html`，內含每份學習單與配合影片連結。

## 檔案說明

| 檔案 | 說明 |
| --- | --- |
| `index.html` | 總表：14 份學習單連結＋配合影片連結 |
| `ai-concept.html`、`ai-history.html`、`ai-industries.html` | AI 三課互動學習單 |
| `1-1.html` ～ `4-1.html` | 《和 AI 做朋友》相識篇 11 份互動學習單（隨機出題） |
| `config.js` | 作答記錄設定：填入 Apps Script 網址的位置 |
| `apps-script/Code.gs` | Google Apps Script 程式（貼到試算表的 Apps Script 編輯器） |

## 老師要做的設定（一次即可）

### 步驟一：開啟 GitHub Pages

1. 在這個倉庫頁面上方點 **Settings**。
2. 左側選單點 **Pages**。
3. 「Build and deployment」→ Source 選 **Deploy from a branch**，
   Branch 選 **main**、資料夾選 **/ (root)**，按 **Save**。
4. 等約 1 分鐘，頁面上方會出現網站網址：
   `https://syshiau-beep.github.io/AI-worksheets/`
   把這個連結給學生，學生就能從總表點進每份學習單。

### 步驟二：建立作答記錄試算表並部署 Apps Script

1. 開一份新的 Google 試算表，命名例如「AI學習單作答記錄」。
2. 上方選單「擴充功能 → Apps Script」，把編輯器裡原本的程式全部刪掉，
   貼上本倉庫 `apps-script/Code.gs` 的全部內容，按儲存（磁片圖示）。
3. 右上角「部署 → 新增部署作業」，齒輪選「網頁應用程式」：
   - 執行身分：**我**（老師的帳號）
   - 誰可以存取：**所有人**
4. 按「部署」，依畫面完成授權，複製產生的網頁應用程式網址
   （以 `https://script.google.com/macros/s/` 開頭、`/exec` 結尾）。
5. 回到 GitHub 倉庫，打開 `config.js`，點鉛筆圖示編輯，
   把網址貼進 `appsScriptUrl` 的引號中間，例如：

   ```js
   window.WORKSHEET_CONFIG = {
     appsScriptUrl: "https://script.google.com/macros/s/AKfyc..../exec"
   };
   ```

6. 按 Commit changes 存檔。等約 1 分鐘 GitHub Pages 更新後即生效。

> 在還沒完成步驟二之前，學習單照常作答、批改、顯示分數，
> 只是不會把作答記錄到試算表。

### 步驟三：查看與下載 Excel

- 學生每次按「送出批改」，試算表的「作答記錄」工作表就會多一列：
  送出時間、學習單、班級、座號、姓名、分數、作答內容。
- 下載 Excel：試算表選單「檔案 → 下載 → Microsoft Excel (.xlsx)」。
- 同一位學生重新作答再送出，會再多一列新記錄（保留每次成績）。
- 學生端沒有下載功能，作答檔案由老師從試算表統一下載 Excel。

## 注意事項

- 客觀題答案存在學習單網頁程式中（瀏覽器端批改），學生正常使用看不到，
  但檢視網頁原始碼仍可找到；課堂使用請搭配隨機出題與現場巡視。
- 開放討論題不自動給分，作答內容會記錄在試算表供老師批改。
- 學生作答前請先填班級、座號、姓名，記錄才對得上人。
