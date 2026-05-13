# 家電 POS 收銀系統

這是一套家電賣場使用的 POS 收銀系統原型，介面參考傳統門市收銀軟體的高資訊密度操作方式，並已中文化。

目前版本以 Vue 3 前端為主，資料暫存在瀏覽器 `localStorage`，適合先測試收銀流程、商品掃碼、客戶帶入、結帳找零與報表畫面。

## 主要功能

- 銷售收據作業
- 商品編號或條碼輸入
- 30 筆測試商品資料
- 30 筆測試客戶資料
- 客戶編號快速帶入
- 結帳付款視窗
- 現金、刷卡、分期 App 金額輸入
- 發票號碼記錄
- 找零與差額即時計算
- 銷售總表
- 商品銷售排行
- 付款報表
- 庫存查詢報表
- 客戶資料與消費報表
- 報表 CSV 匯出
- 商品與客戶測試 CSV 下載

## 開發環境

建議環境：

- Node.js 20 以上
- npm

安裝套件：

```bash
npm install
```

啟動開發伺服器：

```bash
npm run dev
```

預設網址：

```text
http://127.0.0.1:5173/
```

正式建置：

```bash
npm run build
```

## 測試資料

商品 CSV：

```text
public/sample-products.csv
```

客戶 CSV：

```text
public/sample-customers.csv
```

瀏覽器下載路徑：

```text
http://127.0.0.1:5173/sample-products.csv
http://127.0.0.1:5173/sample-customers.csv
```

可測試商品：

```text
商品編號：P100001
條碼：4710001000011
```

可測試客戶：

```text
客戶編號：C200001
```

## 操作流程

1. 在「客戶編號」輸入 `C200001` 並按 Enter，帶入客戶資料。
2. 在「商品代碼/條碼」輸入 `P100001` 或 `4710001000011` 並按 Enter。
3. 調整商品數量、折扣或備註。
4. 按 `結帳 (F7)`。
5. 輸入現金、刷卡、分期 App 金額與發票號碼。
6. 確認找零與差額。
7. 按「確認結帳」後，資料會存入報表。

## 報表

左側選單或上方選單可切換：

- 銷售報表
- 庫存查詢
- 客戶資料

報表頁可使用：

- 產生示範銷售資料
- 清空銷售資料
- 匯出目前報表 CSV
- 關鍵字搜尋

## 系統畫面截圖

### 銷售收據

![銷售收據](docs/screenshots/pos-sale.png)

### 銷售報表

![銷售報表](docs/screenshots/pos-reports.png)

### 庫存查詢報表

![庫存查詢報表](docs/screenshots/pos-stock.png)

### 客戶資料報表

![客戶資料報表](docs/screenshots/pos-customers.png)

## 文件

欄位說明：

[docs/pos-field-dictionary.md](docs/pos-field-dictionary.md)
