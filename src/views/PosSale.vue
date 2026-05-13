<template>
  <div class="pos-shell">
    <aside class="side-panel">
      <div class="brand-block">
        <div class="store-mark">家電<br />POS</div>
        <div>
          <strong>收銀系統</strong>
          <span>{{ today }}</span>
          <span>{{ currentTime }}</span>
        </div>
      </div>

      <section class="side-section">
        <header>收銀</header>
        <button type="button" class="side-link active" @click="activeView = 'sale'">銷售收據</button>
        <button type="button" class="side-link" @click="saveReceipt">發票/暫存</button>
        <button type="button" class="side-link">訂金</button>
        <button type="button" class="side-link" @click="newReceipt">新單</button>
      </section>

      <section class="side-section">
        <header>資料與報表</header>
        <button type="button" class="side-link" @click="activeView = 'reports'">銷售報表</button>
        <button type="button" class="side-link" @click="activeView = 'stock'">庫存查詢</button>
        <button type="button" class="side-link" @click="activeView = 'customers'">客戶資料</button>
        <button type="button" class="side-link" @click="downloadCsv('/sample-products.csv')">商品Excel</button>
        <button type="button" class="side-link" @click="downloadCsv('/sample-customers.csv')">客戶Excel</button>
      </section>

      <section class="side-section task-list">
        <header>POS 任務</header>
        <div class="task-row selected">QR 付款</div>
        <div class="task-row">QR 客戶取貨</div>
      </section>

      <div class="online-box">
        <span>192.168.61.202</span>
        <strong>Online</strong>
      </div>
    </aside>

    <main class="receipt-window">
      <nav class="menu-strip">
        <span>系統</span>
        <span>資料</span>
        <span>使用者</span>
        <button type="button" @click="activeView = 'sale'">銷售</button>
        <button type="button" @click="activeView = 'reports'">報表</button>
        <button type="button" @click="activeView = 'stock'">庫存</button>
        <button type="button" @click="activeView = 'customers'">客戶</button>
        <label><input v-model="bringQr" type="checkbox" /> 客戶帶走 QR</label>
        <label><input v-model="copyInfo" type="checkbox" /> 複製資訊</label>
      </nav>

      <section class="title-strip">
        <h1>{{ viewTitle }}</h1>
        <div class="window-controls">
          <button type="button">_</button>
          <button type="button">□</button>
          <button type="button">×</button>
        </div>
      </section>

      <template v-if="activeView === 'sale'">
        <section class="toolbar">
          <button type="button" @click="newReceipt">新增單 (F1)</button>
          <button type="button" @click="saveReceipt">儲存 (F2)</button>
          <button type="button" @click="activeView = 'reports'">查看報表 (F6)</button>
          <button type="button" class="success" @click="openCheckout">結帳 (F7)</button>
          <button type="button" class="danger">會員等級</button>
          <button type="button" @click="discountRate = 5">折扣 -5%</button>
          <button type="button">核准</button>
          <button type="button" class="promo">促銷</button>
        </section>

        <section class="summary-row">
          <label><span>單號</span><input v-model="receiptNo" /></label>
          <label><span>卡片帳戶</span><input v-model.number="cardAmount" class="number blue" type="number" /></label>
          <label><span>折扣 %</span><input v-model.number="discountRate" class="number red" type="number" min="0" /></label>
          <label><span>分期 App</span><input v-model.number="installmentAmount" class="number red" type="number" /></label>
          <label><span>客戶付款</span><input v-model.number="customerPaid" class="number blue" type="number" /></label>
          <label class="total-field"><span>總金額</span><output>{{ currency(grandTotal) }}</output></label>
        </section>

        <section class="customer-panel">
          <div class="form-actions">
            <button type="button" @click="downloadCsv('/sample-products.csv')">下載商品 Excel/CSV</button>
            <button type="button" @click="downloadCsv('/sample-customers.csv')">下載客戶 Excel/CSV</button>
            <label><input v-model="autoCardDiscount" type="checkbox" /> 自動卡片折扣</label>
            <label><input v-model="autoMemberDiscount" type="checkbox" /> 自動會員折扣</label>
            <label><input v-model="depositTransfer" type="checkbox" /> 轉訂金</label>
          </div>

          <div class="customer-grid">
            <label>
              <span>客戶編號</span>
              <input v-model="customerCodeInput" placeholder="C200001" @keyup.enter="loadCustomerByCode" />
            </label>
            <label><span>客戶</span><input v-model="customer.name" /></label>
            <label><span>城市</span><input v-model="customer.city" /></label>
            <label><span>電話</span><input v-model="customer.phone" /></label>
            <label><span>會員</span><input v-model="customer.level" /></label>
            <label><span>點數</span><input v-model.number="customer.points" class="number" type="number" /></label>
            <label class="wide"><span>地址</span><input v-model="customer.address" /></label>
            <label><span>鄉鎮區</span><input v-model="customer.district" /></label>
            <label><span>Email</span><input v-model="customer.email" /></label>
            <label><span>交貨日</span><input v-model="customer.deliveryDate" type="date" /></label>
            <label><span>時間</span><input v-model="customer.startTime" type="time" /></label>
            <label><span>至</span><input v-model="customer.endTime" type="time" /></label>
            <label><span>交貨方式</span><select v-model="customer.deliveryPlace"><option>門市取貨</option><option>宅配到府</option><option>安裝配送</option></select></label>
            <label class="wide"><span>送貨說明</span><input v-model="customer.deliveryNote" /></label>
          </div>

          <div class="flags-row">
            <label><input v-model="customer.redStar" type="checkbox" /> 紅星會員</label>
            <label><input v-model="customer.goldCard" type="checkbox" /> 金卡</label>
            <label><input v-model="customer.diamondCard" type="checkbox" /> 鑽石卡</label>
            <label class="warning"><input v-model="customer.emptyBox" type="checkbox" /> 外箱、配件需保留</label>
            <label class="success-label"><input v-model="customer.fastDelivery" type="checkbox" /> 快速配送</label>
          </div>
        </section>

        <section class="entry-panel">
          <div class="employee-row">
            <label><span>員工</span><input v-model="cashierCode" class="yellow-input" /><input v-model="cashierName" /></label>
            <label class="warehouse-select">
              <select v-model="warehouse"><option>一般倉</option><option>展示倉</option><option>配送倉</option></select>
              <label><input v-model="showWarehouseStock" type="checkbox" /> 顯示倉庫庫存</label>
            </label>
          </div>

          <div class="scan-row">
            <label><span>商品代碼/條碼</span><input v-model="scanCode" placeholder="P100001 或 4710001000011" @keyup.enter="addByCode" /></label>
            <label><input v-model="freeGift" type="checkbox" /> 贈品</label>
            <label><input v-model="installation" type="checkbox" /> 安裝</label>
            <label><input v-model="noDiscount" type="checkbox" /> 不折扣</label>
            <label><input v-model="removePromo" type="checkbox" /> 取消促銷</label>
            <button type="button" class="primary-action" @click="addByCode">加入</button>
          </div>

          <div class="quick-products">
            <button v-for="product in products.slice(0, 10)" :key="product.code" type="button" @click="addProduct(product)">
              <strong>{{ product.name }}</strong>
              <span>{{ product.code }} · {{ currency(product.price) }} · 庫 {{ stockLeft(product.code) }}</span>
            </button>
          </div>

          <div class="entry-grid">
            <span>商品名稱</span><span>櫃位</span><span>數量</span><span>單價</span><span>單位</span><span>稅別</span><span>促銷</span><span>取貨地</span><span>小計</span>
            <input v-model="manualName" />
            <select v-model="manualCounter"><option>ACS</option><option>TV</option><option>冷氣</option></select>
            <input v-model.number="manualQty" class="number" type="number" min="1" />
            <input v-model.number="manualPrice" class="number" type="number" min="0" />
            <span class="cell-static">台</span>
            <span class="cell-static">應稅</span>
            <input v-model.number="manualDiscount" class="number" type="number" min="0" />
            <select v-model="manualPickup"><option>門市</option><option>倉庫</option><option>宅配</option></select>
            <output>{{ currency(manualSubtotal) }}</output>
          </div>
        </section>

        <section class="detail-table">
          <table>
            <thead>
              <tr>
                <th>項次</th><th>商品代碼</th><th>商品名稱</th><th>櫃位</th><th>數量</th><th>單價</th><th>單位</th><th>折扣</th><th>%</th><th>小計</th><th>備註</th><th>促銷</th><th>倉位</th><th>人員</th><th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in cart" :key="item.id">
                <td>{{ index + 1 }}</td><td>{{ item.code }}</td><td>{{ item.name }}</td><td>{{ item.counter }}</td>
                <td><input v-model.number="item.qty" class="table-number" type="number" min="1" /></td>
                <td>{{ currency(item.price) }}</td><td>{{ item.unit }}</td>
                <td><input v-model.number="item.discount" class="table-number" type="number" min="0" /></td>
                <td>{{ discountRate }}</td><td>{{ currency(lineTotal(item)) }}</td>
                <td><input v-model="item.note" /></td><td>{{ item.promo }}</td><td>{{ item.slot }}</td><td>{{ cashierCode }}</td>
                <td><button type="button" class="remove-line" @click="removeLine(item.id)">刪除</button></td>
              </tr>
              <tr v-if="cart.length === 0"><td colspan="15" class="empty-row">尚未加入商品。可掃 P100001 或 4710001000011 測試。</td></tr>
            </tbody>
          </table>
        </section>
      </template>

      <section v-else class="report-screen">
        <div class="report-toolbar">
          <button type="button" @click="activeView = 'sale'">回銷售畫面</button>
          <button type="button" @click="seedDemoSales">產生示範銷售資料</button>
          <button type="button" @click="clearSales">清空銷售資料</button>
          <button type="button" @click="exportReportCsv">匯出目前報表CSV</button>
          <input v-model="reportKeyword" placeholder="搜尋商品、客戶、單號" />
        </div>

        <template v-if="activeView === 'reports'">
          <div class="report-cards">
            <div><span>今日單數</span><strong>{{ sales.length }}</strong></div>
            <div><span>今日營收</span><strong>{{ currency(reportTotal) }}</strong></div>
            <div><span>銷售數量</span><strong>{{ reportQty }}</strong></div>
            <div><span>平均客單</span><strong>{{ currency(averageTicket) }}</strong></div>
          </div>

          <div class="report-grid">
            <article>
              <h2>銷售總表</h2>
              <table><thead><tr><th>單號</th><th>發票號碼</th><th>時間</th><th>客戶</th><th>數量</th><th>應收</th><th>付款</th><th>找零</th></tr></thead>
                <tbody><tr v-for="sale in filteredSales" :key="sale.receiptNo"><td>{{ sale.receiptNo }}</td><td>{{ sale.invoiceNo || '-' }}</td><td>{{ sale.createdAt }}</td><td>{{ sale.customerName || '-' }}</td><td>{{ sale.totalQty }}</td><td>{{ currency(sale.grandTotal) }}</td><td>{{ currency(sale.paid) }}</td><td>{{ currency(sale.change || 0) }}</td></tr></tbody>
              </table>
            </article>
            <article>
              <h2>商品銷售排行</h2>
              <table><thead><tr><th>商品</th><th>數量</th><th>銷售額</th></tr></thead>
                <tbody><tr v-for="row in productSalesReport" :key="row.code"><td>{{ row.code }} {{ row.name }}</td><td>{{ row.qty }}</td><td>{{ currency(row.amount) }}</td></tr></tbody>
              </table>
            </article>
            <article>
              <h2>付款報表</h2>
              <table><thead><tr><th>付款方式</th><th>金額</th></tr></thead>
                <tbody><tr><td>現金</td><td>{{ currency(paymentReport.cash) }}</td></tr><tr><td>卡片</td><td>{{ currency(paymentReport.card) }}</td></tr><tr><td>分期 App</td><td>{{ currency(paymentReport.installment) }}</td></tr></tbody>
              </table>
            </article>
          </div>
        </template>

        <template v-if="activeView === 'stock'">
          <div class="report-cards">
            <div><span>商品數</span><strong>{{ products.length }}</strong></div>
            <div><span>低於安全庫存</span><strong>{{ lowStockRows.length }}</strong></div>
            <div><span>庫存總值</span><strong>{{ currency(stockValue) }}</strong></div>
            <div><span>已售數量</span><strong>{{ reportQty }}</strong></div>
          </div>
          <article>
            <h2>庫存查詢報表</h2>
            <table><thead><tr><th>商品代碼</th><th>條碼</th><th>品名</th><th>分類</th><th>倉位</th><th>原庫存</th><th>已售</th><th>可售</th><th>安全庫存</th><th>狀態</th></tr></thead>
              <tbody><tr v-for="row in filteredStockRows" :key="row.code"><td>{{ row.code }}</td><td>{{ row.barcode }}</td><td>{{ row.name }}</td><td>{{ row.category }}</td><td>{{ row.slot }}</td><td>{{ row.stock }}</td><td>{{ row.sold }}</td><td>{{ row.left }}</td><td>{{ row.safetyStock }}</td><td><strong :class="{ alert: row.left <= row.safetyStock }">{{ row.left <= row.safetyStock ? '需補貨' : '正常' }}</strong></td></tr></tbody>
            </table>
          </article>
        </template>

        <template v-if="activeView === 'customers'">
          <div class="report-cards">
            <div><span>客戶數</span><strong>{{ customers.length }}</strong></div>
            <div><span>金卡以上</span><strong>{{ vipCount }}</strong></div>
            <div><span>已消費客戶</span><strong>{{ purchasedCustomerCount }}</strong></div>
            <div><span>最高點數</span><strong>{{ maxPoints }}</strong></div>
          </div>
          <article>
            <h2>客戶資料與消費報表</h2>
            <table><thead><tr><th>客戶編號</th><th>姓名</th><th>電話</th><th>城市</th><th>地址</th><th>等級</th><th>點數</th><th>消費金額</th><th>帶入</th></tr></thead>
              <tbody><tr v-for="row in filteredCustomerRows" :key="row.code"><td>{{ row.code }}</td><td>{{ row.name }}</td><td>{{ row.phone }}</td><td>{{ row.city }}</td><td>{{ row.address }}</td><td>{{ row.level }}</td><td>{{ row.points }}</td><td>{{ currency(row.amount) }}</td><td><button type="button" @click="selectCustomer(row.code)">帶入</button></td></tr></tbody>
            </table>
          </article>
        </template>
      </section>

      <div v-if="checkoutVisible" class="modal-backdrop">
        <section class="checkout-dialog" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
          <header>
            <h2 id="checkout-title">結帳付款</h2>
            <button type="button" @click="checkoutVisible = false">×</button>
          </header>

          <div class="checkout-body">
            <div class="checkout-total">
              <span>應收總金額</span>
              <strong>{{ currency(grandTotal) }}</strong>
            </div>

            <label>
              <span>發票號碼</span>
              <input v-model="checkout.invoiceNo" placeholder="例如 AB12345678" />
            </label>
            <label>
              <span>現金收款</span>
              <input v-model.number="checkout.cash" class="number" type="number" min="0" />
            </label>
            <label>
              <span>刷卡金額</span>
              <input v-model.number="checkout.card" class="number" type="number" min="0" />
            </label>
            <label>
              <span>分期 App</span>
              <input v-model.number="checkout.installment" class="number" type="number" min="0" />
            </label>
            <label>
              <span>備註</span>
              <input v-model="checkout.remark" />
            </label>

            <div class="checkout-summary">
              <div><span>收款合計</span><strong>{{ currency(checkoutPaid) }}</strong></div>
              <div><span>找零</span><strong>{{ currency(checkoutChange) }}</strong></div>
              <div><span>差額</span><strong :class="{ alert: checkoutShortage > 0 }">{{ currency(checkoutShortage) }}</strong></div>
            </div>
          </div>

          <footer>
            <button type="button" @click="checkoutVisible = false">取消</button>
            <button type="button" class="primary-action" :disabled="checkoutShortage > 0" @click="confirmCheckout">確認結帳</button>
          </footer>
        </section>
      </div>

      <footer class="status-strip">
        <label><input v-model="noAutoInvoice" type="checkbox" /> 不自動開立發票</label>
        <span>總數量: {{ totalQty }}</span>
        <span>總折扣: {{ currency(totalDiscount) }}</span>
        <span>應收: {{ currency(grandTotal) }}</span>
        <span>找零: {{ currency(changeAmount) }}</span>
        <strong>{{ branchName }}</strong>
      </footer>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import { seedCustomers, seedProducts, type Product } from "../data/posSeed";

type ViewName = "sale" | "reports" | "stock" | "customers";
type CartItem = Product & { id: number; qty: number; discount: number; note: string };
type SaleRecord = {
  receiptNo: string;
  createdAt: string;
  customerCode: string;
  customerName: string;
  totalQty: number;
  subtotal: number;
  discount: number;
  grandTotal: number;
  paid: number;
  cash: number;
  card: number;
  installment: number;
  change: number;
  invoiceNo: string;
  remark: string;
  items: Array<{ code: string; name: string; qty: number; price: number; discount: number; amount: number }>;
};

const SALES_KEY = "pos-demo-sales";

const products = seedProducts;
const customers = seedCustomers;
const initialView = new URLSearchParams(window.location.search).get("view");
const activeView = ref<ViewName>(
  initialView === "reports" || initialView === "stock" || initialView === "customers"
    ? initialView
    : "sale",
);
const currentTime = ref("");
const receiptNo = ref("POS20260513001");
const cardAmount = ref(0);
const discountRate = ref(0);
const installmentAmount = ref(0);
const customerPaid = ref(0);
const bringQr = ref(true);
const copyInfo = ref(false);
const autoCardDiscount = ref(true);
const autoMemberDiscount = ref(true);
const depositTransfer = ref(false);
const freeGift = ref(false);
const installation = ref(false);
const noDiscount = ref(false);
const removePromo = ref(false);
const showWarehouseStock = ref(true);
const noAutoInvoice = ref(false);
const checkoutVisible = ref(false);
const scanCode = ref("");
const customerCodeInput = ref("");
const cashierCode = ref("A017");
const cashierName = ref("王小明");
const warehouse = ref("一般倉");
const branchName = ref("台北家電旗艦店");
const manualName = ref("");
const manualCounter = ref("ACS");
const manualQty = ref(1);
const manualPrice = ref(0);
const manualDiscount = ref(0);
const manualPickup = ref("門市");
const reportKeyword = ref("");
const cart = ref<CartItem[]>([]);
const sales = ref<SaleRecord[]>(loadSales());
const checkout = reactive({
  invoiceNo: "",
  cash: 0,
  card: 0,
  installment: 0,
  remark: "",
});

const customer = reactive({
  code: "",
  name: "",
  address: "",
  city: "台北市",
  district: "",
  phone: "",
  email: "",
  level: "",
  points: 0,
  deliveryPlace: "門市取貨",
  deliveryDate: "2026-05-13",
  startTime: "19:54",
  endTime: "19:54",
  deliveryNote: "",
  redStar: false,
  goldCard: false,
  diamondCard: false,
  emptyBox: true,
  fastDelivery: false,
});

let itemId = 1;
let timer: ReturnType<typeof setInterval> | undefined;

const today = computed(() => new Date().toLocaleDateString("zh-TW"));
const viewTitle = computed(() => ({ sale: "銷售收據", reports: "銷售報表", stock: "庫存查詢報表", customers: "客戶資料報表" })[activeView.value]);
const manualSubtotal = computed(() => Math.max(0, manualQty.value * manualPrice.value - manualDiscount.value));
const totalQty = computed(() => cart.value.reduce((sum, item) => sum + Number(item.qty || 0), 0));
const subtotal = computed(() => cart.value.reduce((sum, item) => sum + lineTotal(item), 0));
const totalDiscount = computed(() => cart.value.reduce((sum, item) => sum + Number(item.discount || 0), 0) + subtotal.value * (Number(discountRate.value || 0) / 100));
const grandTotal = computed(() => Math.max(0, subtotal.value - subtotal.value * (Number(discountRate.value || 0) / 100)));
const changeAmount = computed(() => Math.max(0, Number(customerPaid.value || 0) + Number(cardAmount.value || 0) + Number(installmentAmount.value || 0) - grandTotal.value));
const checkoutPaid = computed(() => Number(checkout.cash || 0) + Number(checkout.card || 0) + Number(checkout.installment || 0));
const checkoutChange = computed(() => Math.max(0, checkoutPaid.value - grandTotal.value));
const checkoutShortage = computed(() => Math.max(0, grandTotal.value - checkoutPaid.value));
const reportTotal = computed(() => sales.value.reduce((sum, sale) => sum + sale.grandTotal, 0));
const reportQty = computed(() => sales.value.reduce((sum, sale) => sum + sale.totalQty, 0));
const averageTicket = computed(() => (sales.value.length ? reportTotal.value / sales.value.length : 0));

const filteredSales = computed(() => {
  const keyword = reportKeyword.value.trim().toLowerCase();
  if (!keyword) return sales.value;
  return sales.value.filter((sale) => [sale.receiptNo, sale.customerCode, sale.customerName, ...sale.items.map((item) => `${item.code} ${item.name}`)].join(" ").toLowerCase().includes(keyword));
});

const productSalesReport = computed(() => {
  const rows = new Map<string, { code: string; name: string; qty: number; amount: number }>();
  sales.value.flatMap((sale) => sale.items).forEach((item) => {
    const row = rows.get(item.code) || { code: item.code, name: item.name, qty: 0, amount: 0 };
    row.qty += item.qty;
    row.amount += item.amount;
    rows.set(item.code, row);
  });
  return Array.from(rows.values()).sort((a, b) => b.amount - a.amount);
});

const paymentReport = computed(() => ({
  cash: sales.value.reduce((sum, sale) => sum + Math.max(0, sale.paid - sale.card - sale.installment), 0),
  card: sales.value.reduce((sum, sale) => sum + sale.card, 0),
  installment: sales.value.reduce((sum, sale) => sum + sale.installment, 0),
}));

const stockRows = computed(() => products.map((product) => {
  const sold = productSalesReport.value.find((row) => row.code === product.code)?.qty || 0;
  return { ...product, sold, left: product.stock - sold };
}));
const lowStockRows = computed(() => stockRows.value.filter((row) => row.left <= row.safetyStock));
const stockValue = computed(() => stockRows.value.reduce((sum, row) => sum + row.left * row.price, 0));
const filteredStockRows = computed(() => filterRows(stockRows.value, ["code", "barcode", "name", "category", "slot"]));

const customerRows = computed(() => customers.map((row) => ({
  ...row,
  amount: sales.value.filter((sale) => sale.customerCode === row.code).reduce((sum, sale) => sum + sale.grandTotal, 0),
})));
const filteredCustomerRows = computed(() => filterRows(customerRows.value, ["code", "name", "phone", "city", "address", "level"]));
const vipCount = computed(() => customers.filter((row) => ["金卡", "鑽石"].includes(row.level)).length);
const purchasedCustomerCount = computed(() => customerRows.value.filter((row) => row.amount > 0).length);
const maxPoints = computed(() => Math.max(...customers.map((row) => row.points)));

function loadSales(): SaleRecord[] {
  try {
    return JSON.parse(localStorage.getItem(SALES_KEY) || "[]") as SaleRecord[];
  } catch {
    return [];
  }
}

function persistSales() {
  localStorage.setItem(SALES_KEY, JSON.stringify(sales.value));
}

function filterRows<T extends Record<string, unknown>>(rows: T[], keys: Array<keyof T>) {
  const keyword = reportKeyword.value.trim().toLowerCase();
  if (!keyword) return rows;
  return rows.filter((row) => keys.some((key) => String(row[key] ?? "").toLowerCase().includes(keyword)));
}

const currency = (value: number) => new Intl.NumberFormat("zh-TW", { style: "currency", currency: "TWD", maximumFractionDigits: 0 }).format(Number(value || 0));
const lineTotal = (item: CartItem) => Math.max(0, Number(item.qty || 0) * item.price - Number(item.discount || 0));
const stockLeft = (code: string) => stockRows.value.find((row) => row.code === code)?.left ?? 0;

function addProduct(product: Product) {
  const existing = cart.value.find((item) => item.code === product.code);
  if (existing) {
    existing.qty += 1;
    return;
  }
  cart.value.push({ ...product, id: itemId++, qty: 1, discount: 0, note: installation.value ? "需安排安裝" : "" });
}

function addByCode() {
  const code = scanCode.value.trim().toUpperCase();
  const product = products.find((item) => item.code === code || item.barcode === code);
  if (product) {
    addProduct(product);
    scanCode.value = "";
    return;
  }
  if (!manualName.value.trim() || manualPrice.value <= 0) {
    ElMessage.warning("請輸入有效商品代碼/條碼，或填寫手動商品名稱與單價");
    return;
  }
  cart.value.push({
    id: itemId++,
    code: code || "MANUAL",
    barcode: "",
    name: manualName.value.trim(),
    category: "手動",
    counter: manualCounter.value,
    qty: Number(manualQty.value || 1),
    price: Number(manualPrice.value || 0),
    unit: "台",
    discount: Number(manualDiscount.value || 0),
    promo: freeGift.value ? "贈品" : "手動",
    slot: manualPickup.value,
    stock: 0,
    safetyStock: 0,
    supplier: "",
    note: installation.value ? "需安排安裝" : "",
  });
  scanCode.value = "";
  manualName.value = "";
  manualPrice.value = 0;
  manualDiscount.value = 0;
}

function loadCustomerByCode() {
  selectCustomer(customerCodeInput.value);
}

function selectCustomer(code: string) {
  const found = customers.find((item) => item.code.toUpperCase() === code.trim().toUpperCase());
  if (!found) {
    ElMessage.warning("找不到客戶編號");
    return;
  }
  Object.assign(customer, {
    ...found,
    deliveryPlace: customer.deliveryPlace,
    deliveryDate: customer.deliveryDate,
    startTime: customer.startTime,
    endTime: customer.endTime,
    deliveryNote: customer.deliveryNote,
    redStar: found.level !== "一般",
    goldCard: found.level === "金卡",
    diamondCard: found.level === "鑽石",
  });
  customerCodeInput.value = found.code;
  activeView.value = "sale";
}

function removeLine(id: number) {
  cart.value = cart.value.filter((item) => item.id !== id);
}

function newReceipt() {
  cart.value = [];
  customerPaid.value = 0;
  cardAmount.value = 0;
  installmentAmount.value = 0;
  discountRate.value = 0;
  checkoutVisible.value = false;
  checkout.invoiceNo = "";
  checkout.cash = 0;
  checkout.card = 0;
  checkout.installment = 0;
  checkout.remark = "";
  receiptNo.value = `POS${Date.now().toString().slice(-10)}`;
}

function openCheckout() {
  if (cart.value.length === 0) {
    ElMessage.warning("請先加入商品");
    return;
  }
  checkout.cash = Math.max(0, grandTotal.value - Number(cardAmount.value || 0) - Number(installmentAmount.value || 0));
  checkout.card = Number(cardAmount.value || 0);
  checkout.installment = Number(installmentAmount.value || 0);
  checkout.invoiceNo = checkout.invoiceNo || nextInvoiceNo();
  checkoutVisible.value = true;
}

function saveReceipt() {
  openCheckout();
}

function confirmCheckout() {
  if (cart.value.length === 0) {
    ElMessage.warning("請先加入商品");
    return;
  }
  if (checkoutShortage.value > 0) {
    ElMessage.warning("收款金額不足，不能結帳");
    return;
  }
  const record: SaleRecord = {
    receiptNo: receiptNo.value,
    createdAt: new Date().toLocaleString("zh-TW", { hour12: false }),
    customerCode: customer.code,
    customerName: customer.name,
    totalQty: totalQty.value,
    subtotal: subtotal.value,
    discount: totalDiscount.value,
    grandTotal: grandTotal.value,
    paid: checkoutPaid.value,
    cash: Number(checkout.cash || 0),
    card: Number(checkout.card || 0),
    installment: Number(checkout.installment || 0),
    change: checkoutChange.value,
    invoiceNo: checkout.invoiceNo,
    remark: checkout.remark,
    items: cart.value.map((item) => ({ code: item.code, name: item.name, qty: item.qty, price: item.price, discount: item.discount, amount: lineTotal(item) })),
  };
  sales.value = [record, ...sales.value.filter((sale) => sale.receiptNo !== record.receiptNo)];
  persistSales();
  customerPaid.value = checkout.cash;
  cardAmount.value = checkout.card;
  installmentAmount.value = checkout.installment;
  checkoutVisible.value = false;
  ElMessage.success(`結帳完成，找零 ${currency(checkoutChange.value)}`);
  newReceipt();
}

function nextInvoiceNo() {
  const serial = String(12345678 + sales.value.length + 1).slice(-8);
  return `AB${serial}`;
}

function seedDemoSales() {
  const demo: SaleRecord[] = customers.slice(0, 8).map((buyer, index) => {
    const first = products[index]!;
    const second = products[(index + 10) % products.length]!;
    const items = [
      { code: first.code, name: first.name, qty: 1, price: first.price, discount: index % 2 ? 500 : 0, amount: first.price - (index % 2 ? 500 : 0) },
      { code: second.code, name: second.name, qty: 1 + (index % 2), price: second.price, discount: 0, amount: second.price * (1 + (index % 2)) },
    ];
    const amount = items.reduce((sum, item) => sum + item.amount, 0);
    const card = index % 3 === 0 ? amount : 0;
    const installment = index % 3 === 1 ? amount : 0;
    const cash = amount - card - installment;
    return {
      receiptNo: `DEMO20260513${String(index + 1).padStart(2, "0")}`,
      createdAt: `2026/5/13 ${String(10 + index).padStart(2, "0")}:15:00`,
      customerCode: buyer.code,
      customerName: buyer.name,
      totalQty: items.reduce((sum, item) => sum + item.qty, 0),
      subtotal: amount,
      discount: index % 2 ? 500 : 0,
      grandTotal: amount,
      paid: amount,
      cash,
      card,
      installment,
      change: 0,
      invoiceNo: `AB${String(12345670 + index)}`,
      remark: "示範資料",
      items,
    };
  });
  sales.value = [...demo, ...sales.value];
  persistSales();
  ElMessage.success("已產生示範銷售資料");
}

function clearSales() {
  sales.value = [];
  persistSales();
  ElMessage.success("銷售資料已清空");
}

function downloadCsv(path: string) {
  window.open(path, "_blank");
}

function exportReportCsv() {
  let rows: Array<Record<string, unknown>>;
  if (activeView.value === "stock") rows = filteredStockRows.value;
  else if (activeView.value === "customers") rows = filteredCustomerRows.value;
  else rows = filteredSales.value;
  const csv = toCsv(rows);
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${activeView.value}-report.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function toCsv(rows: Array<Record<string, unknown>>) {
  if (rows.length === 0) return "";
  const headers = Object.keys(rows[0]!);
  const escape = (value: unknown) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  return [headers.join(","), ...rows.map((row) => headers.map((header) => escape(row[header])).join(","))].join("\n");
}

function updateTime() {
  currentTime.value = new Date().toLocaleTimeString("zh-TW", { hour12: false });
}

onMounted(() => {
  if (new URLSearchParams(window.location.search).get("demo") === "1" && sales.value.length === 0) {
    seedDemoSales();
  }
  updateTime();
  timer = setInterval(updateTime, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<style scoped>
.pos-shell {
  min-width: 1160px;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 150px minmax(1010px, 1fr);
  background: #139b96;
  color: #102d2d;
  font-family: "Microsoft JhengHei", "Segoe UI", Arial, sans-serif;
  font-size: 13px;
  letter-spacing: 0;
}

button,
input,
select {
  font: inherit;
}

button {
  border-radius: 2px;
  cursor: pointer;
}

.side-panel {
  display: flex;
  flex-direction: column;
  background: #3c4747;
  color: #f4f8f8;
  border-right: 3px solid #177e7a;
}

.brand-block {
  display: grid;
  grid-template-columns: 54px 1fr;
  gap: 8px;
  align-items: center;
  padding: 12px 8px;
  background: #24736f;
}

.brand-block span {
  display: block;
  margin-top: 4px;
  background: #f5f5f5;
  color: #111;
  text-align: center;
  line-height: 20px;
}

.store-mark {
  display: grid;
  place-items: center;
  height: 58px;
  background: #5bd1c5;
  color: #16413e;
  font-weight: 800;
  text-align: center;
}

.side-section {
  margin-top: 8px;
  border-top: 1px solid #69807f;
  border-bottom: 1px solid #263232;
}

.side-section header {
  padding: 7px 9px;
  background: #5f7473;
  font-weight: 700;
}

.side-link {
  display: block;
  width: 100%;
  padding: 7px 10px;
  border: 0;
  background: #3c4747;
  color: #fff;
  text-align: left;
}

.side-link.active,
.side-link:hover,
.task-row.selected {
  background: #4d4ab3;
}

.task-row {
  height: 24px;
  padding: 4px 9px;
  background: #e8dddd;
  color: #102d2d;
  border-bottom: 1px solid #c9c9c9;
}

.online-box {
  margin-top: auto;
  padding: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #d8fb73;
}

.online-box strong,
.promo,
.warning {
  background: #ffd923;
  color: #b61c16;
  padding: 2px 5px;
  font-weight: 800;
}

.receipt-window {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.menu-strip,
.title-strip,
.toolbar,
.status-strip {
  display: flex;
  align-items: center;
}

.menu-strip {
  height: 28px;
  gap: 14px;
  padding: 0 10px;
  background: #394848;
  color: #e7eeee;
}

.menu-strip button {
  height: 22px;
  border: 1px solid #607272;
  background: #536463;
  color: #fff;
}

.menu-strip label:first-of-type {
  margin-left: auto;
}

.title-strip {
  height: 44px;
  padding: 0 10px;
  background: #2f5858;
  color: #fff;
  border-bottom: 1px solid #6fd4cf;
}

.title-strip h1 {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
}

.window-controls {
  margin-left: auto;
  display: flex;
  gap: 4px;
}

.window-controls button {
  width: 28px;
  height: 24px;
  border: 1px solid #98a9a8;
  background: #506060;
  color: #fff;
}

.toolbar {
  height: 32px;
  gap: 4px;
  padding: 0 10px;
  background: #279f99;
  border-bottom: 1px solid #76cbc7;
}

.toolbar button,
.form-actions button,
.primary-action,
.report-toolbar button {
  height: 24px;
  border: 1px solid #627a7a;
  background: #dde6e6;
  color: #123;
}

.toolbar .success {
  background: #d8ffd5;
}

.toolbar .danger {
  background: #f26b68;
  color: #fff;
}

.summary-row {
  display: grid;
  grid-template-columns: 180px 180px 170px 190px 190px 1fr;
  gap: 8px;
  padding: 8px 10px 5px;
  background: #23b9b3;
}

label span,
.entry-grid span {
  color: #225a58;
  font-weight: 700;
}

.summary-row label,
.customer-grid label,
.employee-row label,
.scan-row label {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 7px;
}

input,
select,
output {
  height: 24px;
  min-width: 0;
  box-sizing: border-box;
  border: 1px solid #697f7e;
  background: #f5f0f1;
  color: #162829;
  padding: 2px 5px;
}

input[type="checkbox"] {
  width: 14px;
  height: 14px;
  vertical-align: middle;
}

.number {
  text-align: right;
}

.blue {
  color: #0d3bb0;
  font-weight: 800;
}

.red {
  color: #d31616;
  font-weight: 800;
}

.total-field output {
  display: block;
  background: #ffe017;
  color: #db1c12;
  font-size: 20px;
  font-weight: 900;
  text-align: right;
}

.customer-panel,
.entry-panel {
  padding: 4px 10px;
  background: #29bab4;
  border-bottom: 1px solid #78d6d2;
}

.form-actions,
.flags-row,
.scan-row,
.employee-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}

.customer-grid {
  display: grid;
  grid-template-columns: 1fr 1.3fr 1fr 1fr 1fr 90px;
  gap: 5px 8px;
}

.customer-grid .wide {
  grid-column: span 2;
}

.success-label {
  background: #49b332;
  color: #fff;
  padding: 2px 5px;
}

.employee-row {
  justify-content: space-between;
}

.employee-row label:first-child {
  grid-template-columns: auto 120px 260px;
}

.yellow-input {
  background: #ffd91a;
}

.warehouse-select {
  display: flex;
  gap: 10px;
}

.scan-row {
  flex-wrap: wrap;
}

.scan-row label:first-child {
  grid-template-columns: auto 280px;
}

.primary-action {
  width: 70px;
  background: #174da6;
  color: #fff;
}

.quick-products {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
  margin-bottom: 7px;
}

.quick-products button {
  height: 54px;
  border: 1px solid #3f7774;
  background: #e9fbfb;
  color: #123;
  text-align: left;
}

.quick-products strong,
.quick-products span {
  display: block;
}

.quick-products span {
  margin-top: 4px;
  color: #00615d;
}

.entry-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 70px 110px 55px 55px 90px 90px 130px;
  align-items: center;
}

.entry-grid span,
.entry-grid output,
.cell-static {
  height: 25px;
  display: grid;
  place-items: center;
  border: 1px solid #4c7473;
  background: #bff0ee;
  box-sizing: border-box;
}

.entry-grid output {
  background: #f5f0f1;
  justify-content: end;
  padding-right: 5px;
}

.detail-table,
.report-screen {
  flex: 1;
  min-height: 260px;
  overflow: auto;
  background: #f7f4f4;
  border-top: 1px solid #487675;
}

table {
  width: 100%;
  border-collapse: collapse;
  color: #111;
}

th,
td {
  height: 28px;
  border: 1px solid #d0d0d0;
  padding: 3px 5px;
  white-space: nowrap;
}

th {
  background: #eef4f4;
  font-weight: 700;
}

td input {
  width: 100%;
  height: 22px;
}

.table-number {
  width: 58px;
  text-align: right;
}

.empty-row {
  height: 130px;
  color: #777;
  text-align: center;
}

.remove-line {
  height: 22px;
  border: 1px solid #b15a52;
  background: #fff0ee;
  color: #9d1c12;
}

.report-screen {
  padding: 10px;
}

.report-toolbar {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}

.report-toolbar input {
  width: 260px;
  margin-left: auto;
}

.report-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 10px;
}

.report-cards div {
  border: 1px solid #9fb9b7;
  background: #e9fbfb;
  padding: 8px;
}

.report-cards span,
.report-cards strong {
  display: block;
}

.report-cards strong {
  margin-top: 4px;
  font-size: 22px;
  color: #b61c16;
}

.report-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 10px;
}

.report-grid article:first-child {
  grid-row: span 2;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.45);
}

.checkout-dialog {
  width: min(520px, calc(100vw - 32px));
  border: 2px solid #154d4a;
  background: #29bab4;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.35);
}

.checkout-dialog header,
.checkout-dialog footer {
  display: flex;
  align-items: center;
  padding: 8px;
  background: #2f5858;
  color: #fff;
}

.checkout-dialog header h2 {
  margin: 0;
  font-size: 20px;
}

.checkout-dialog header button {
  width: 28px;
  height: 24px;
  margin-left: auto;
  border: 1px solid #98a9a8;
  background: #506060;
  color: #fff;
}

.checkout-body {
  padding: 10px;
}

.checkout-body label {
  display: grid;
  grid-template-columns: 90px 1fr;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.checkout-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  padding: 8px;
  border: 1px solid #4c7473;
  background: #ffe017;
  color: #b61c16;
}

.checkout-total span {
  font-weight: 800;
}

.checkout-total strong {
  font-size: 28px;
}

.checkout-summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.checkout-summary div {
  border: 1px solid #4c7473;
  background: #e9fbfb;
  padding: 8px;
}

.checkout-summary span,
.checkout-summary strong {
  display: block;
}

.checkout-summary strong {
  margin-top: 4px;
  font-size: 20px;
  color: #0d3bb0;
}

.checkout-dialog footer {
  justify-content: flex-end;
  gap: 8px;
}

.checkout-dialog footer button {
  height: 28px;
  min-width: 86px;
  border: 1px solid #627a7a;
  background: #dde6e6;
  color: #123;
}

.checkout-dialog footer .primary-action {
  background: #174da6;
  color: #fff;
}

.checkout-dialog footer .primary-action:disabled {
  background: #8aa1a0;
  color: #eee;
  cursor: not-allowed;
}

article h2 {
  margin: 0;
  padding: 6px 8px;
  background: #bff0ee;
  border: 1px solid #9fb9b7;
  border-bottom: 0;
  font-size: 15px;
}

.alert {
  color: #d31616;
}

.status-strip {
  height: 32px;
  gap: 18px;
  padding: 0 10px;
  background: #22b8b2;
  border-top: 1px solid #0c7c78;
}

.status-strip span {
  background: #ffd91a;
  color: #c21d12;
  padding: 3px 7px;
  font-size: 18px;
  font-weight: 900;
}

.status-strip strong {
  margin-left: auto;
  color: #fff;
}

@media (max-width: 900px) {
  .pos-shell {
    min-width: 0;
    grid-template-columns: 1fr;
  }

  .side-panel {
    display: none;
  }

  .summary-row,
  .customer-grid,
  .quick-products,
  .entry-grid,
  .report-cards,
  .report-grid {
    grid-template-columns: 1fr;
  }

  .receipt-window {
    overflow: visible;
  }
}
</style>
