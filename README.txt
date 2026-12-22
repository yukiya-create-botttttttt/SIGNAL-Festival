S/GNAL FESTIVAL — 靜態發布版
================================
這是虛構電子音樂祭的課程示範網站。請先完整解壓縮。

【本機預覽】
雙擊 index.html。六個頁面、圖片、配樂和動畫程式都已放在本資料夾。
Chrome / Edge 瀏覽器建議使用最新版。WebGL、瀏覽器本機檔案政策與音樂
自動播放限制可能影響部分效果；網路字型離線時會使用備用字型。
本機預覽不是公開網址。右下角點擊播放鍵即可播放暫用配樂。

【GitHub Pages】
將本資料夾「裡面」的 index.html、其他 HTML、assets/、這份說明和授權
聲明一起上傳到倉庫根目錄。不必 npm install、不必建立工作流程。
Settings > Pages > Deploy from a branch，選擇 main / (root)，儲存。
若用舊倉庫，請先確認裡面沒有其他網站需要保留；不要直接刪除舊作業。
GitHub Pages 發布後以 GitHub 提供的網址確認所有頁面。
本檔案使用相對路徑，支援專案型 Pages 路徑。

【音樂】
目前實際內附：Blue Carrier（原創暫用電子背景配樂，99 秒）。
沒有互動音效；尚未包含下列四首 Mixkit 原始音檔。
預計歌單：Atoms in Peace（預設）、Deep Techno Ambience、
Machine Drum Vibes、Digital Clouds。Mixkit 音樂原始下載及條款：
https://mixkit.co/license/modal/musicFree/
https://mixkit.co/free-stock-music/electronica/
https://mixkit.co/free-stock-music/techno/
https://mixkit.co/free-stock-music/chillout/
取得官方音檔後，可放入 assets/audio/，修改 assets/audio-player.js
開頭 playlist 的 title、artist、src。不把尚未確認權利的其他歌曲放在
公開版本中，不提供單獨下載音樂的頁面。
各頁播放器是同一設計，會嘗試記憶進度及音量；跨頁不保證無縫延續，
瀏覽器可能要求重新點擊播放。離線以進度顯示取代即時頻譜。

【其他】
授權詢問表單、購物車與活動內容均為課程模擬，不會寄送表單資料。
原有私人電子郵件換成示意信箱。請勿把真實私人資料放在公開網站。
保留原有視覺、3D 與滾動動畫程式。已驗證本地檔案連結、靜態
JavaScript 語法、腳本載入順序與 HTTP 檔案讀取；目前環境無可用
瀏覽器引擎，尚未完成實際畫面及聲音播放的瀏覽器測試。
