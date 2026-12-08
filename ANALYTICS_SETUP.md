# 網站流量統計設定

本站使用 GoatCounter 統計各頁造訪，在首頁顯示網站累計造訪數，並在每個內頁顯示該頁造訪數。GitHub 儲存庫的 Insights → Traffic 是儲存庫流量，並非 GitHub Pages 網站的逐頁流量。

1. 前往 https://www.goatcounter.com/signup ，自行建立帳號，記下 Account name（例如 `jhphysics`）。註冊需要設定密碼並完成真人驗證。
2. `assets/js/feedback-link.js` 已設定帳號代碼 `jhphysics`。
3. 登入 GoatCounter，在網站設定中開啟 **Allow adding visitor counts on your website**，首頁總計數才會公開顯示。
4. 將修改提交並部署到 GitHub Pages。各頁流量可在 `https://你的代碼.goatcounter.com` 檢視；首頁頁尾會顯示網站總計數，每個內頁右下角會顯示該頁造訪數。

總計數由 GoatCounter 快取，官方文件說明最多可能延遲四小時。若使用廣告封鎖器，統計請求可能被擋下。
