export type Product = {
  code: string;
  barcode: string;
  name: string;
  category: string;
  counter: string;
  price: number;
  unit: string;
  promo: string;
  slot: string;
  stock: number;
  safetyStock: number;
  supplier: string;
};

export type Customer = {
  code: string;
  name: string;
  phone: string;
  city: string;
  district: string;
  address: string;
  email: string;
  level: string;
  points: number;
};

export const seedProducts: Product[] = [
  { code: "P100001", barcode: "4710001000011", name: "55吋 4K 智慧電視", category: "電視", counter: "TV", price: 23900, unit: "台", promo: "週年慶", slot: "A01", stock: 18, safetyStock: 5, supplier: "星光家電" },
  { code: "P100002", barcode: "4710001000028", name: "65吋 OLED 電視", category: "電視", counter: "TV", price: 58900, unit: "台", promo: "會員價", slot: "A02", stock: 7, safetyStock: 3, supplier: "星光家電" },
  { code: "P100003", barcode: "4710001000035", name: "43吋 連網液晶電視", category: "電視", counter: "TV", price: 13900, unit: "台", promo: "滿額折", slot: "A03", stock: 22, safetyStock: 6, supplier: "宏視科技" },
  { code: "P100004", barcode: "4710001000042", name: "變頻冷暖分離式冷氣", category: "冷氣", counter: "冷氣", price: 32800, unit: "組", promo: "安裝補助", slot: "C12", stock: 11, safetyStock: 4, supplier: "涼風空調" },
  { code: "P100005", barcode: "4710001000059", name: "一對二變頻冷氣", category: "冷氣", counter: "冷氣", price: 56800, unit: "組", promo: "專案價", slot: "C13", stock: 5, safetyStock: 3, supplier: "涼風空調" },
  { code: "P100006", barcode: "4710001000066", name: "窗型冷氣 5-7坪", category: "冷氣", counter: "冷氣", price: 12900, unit: "台", promo: "現折", slot: "C14", stock: 16, safetyStock: 5, supplier: "北極電器" },
  { code: "P100007", barcode: "4710001000073", name: "520L 雙門冰箱", category: "冰箱", counter: "家電", price: 28900, unit: "台", promo: "滿額折", slot: "B05", stock: 14, safetyStock: 4, supplier: "冰河家電" },
  { code: "P100008", barcode: "4710001000080", name: "610L 四門變頻冰箱", category: "冰箱", counter: "家電", price: 45900, unit: "台", promo: "節能補助", slot: "B06", stock: 8, safetyStock: 3, supplier: "冰河家電" },
  { code: "P100009", barcode: "4710001000097", name: "小型雙門冰箱 180L", category: "冰箱", counter: "家電", price: 9900, unit: "台", promo: "租屋推薦", slot: "B07", stock: 25, safetyStock: 8, supplier: "白熊電器" },
  { code: "P100010", barcode: "4710001000103", name: "15KG 滾筒洗衣機", category: "洗衣機", counter: "家電", price: 21900, unit: "台", promo: "贈耗材", slot: "B11", stock: 17, safetyStock: 5, supplier: "潔淨科技" },
  { code: "P100011", barcode: "4710001000110", name: "18KG 直立式洗衣機", category: "洗衣機", counter: "家電", price: 17900, unit: "台", promo: "會員價", slot: "B12", stock: 12, safetyStock: 4, supplier: "潔淨科技" },
  { code: "P100012", barcode: "4710001000127", name: "洗脫烘滾筒洗衣機", category: "洗衣機", counter: "家電", price: 36900, unit: "台", promo: "高階款", slot: "B13", stock: 6, safetyStock: 3, supplier: "潔淨科技" },
  { code: "P100013", barcode: "4710001000134", name: "30L 微波爐", category: "廚房家電", counter: "小家電", price: 3990, unit: "台", promo: "會員價", slot: "D03", stock: 31, safetyStock: 10, supplier: "日用電器" },
  { code: "P100014", barcode: "4710001000141", name: "蒸氣烘烤爐 25L", category: "廚房家電", counter: "小家電", price: 8990, unit: "台", promo: "新品", slot: "D04", stock: 13, safetyStock: 5, supplier: "日用電器" },
  { code: "P100015", barcode: "4710001000158", name: "IH 電子鍋 10人份", category: "廚房家電", counter: "小家電", price: 7990, unit: "台", promo: "現折", slot: "D05", stock: 19, safetyStock: 6, supplier: "米香電器" },
  { code: "P100016", barcode: "4710001000165", name: "氣炸鍋 6L", category: "廚房家電", counter: "小家電", price: 3290, unit: "台", promo: "熱銷", slot: "D06", stock: 34, safetyStock: 12, supplier: "米香電器" },
  { code: "P100017", barcode: "4710001000172", name: "直立式吸塵器", category: "清潔家電", counter: "小家電", price: 6990, unit: "台", promo: "滿額折", slot: "E01", stock: 21, safetyStock: 7, supplier: "潔力生活" },
  { code: "P100018", barcode: "4710001000189", name: "掃地機器人", category: "清潔家電", counter: "小家電", price: 15900, unit: "台", promo: "APP折", slot: "E02", stock: 10, safetyStock: 4, supplier: "潔力生活" },
  { code: "P100019", barcode: "4710001000196", name: "除濕機 16L", category: "生活家電", counter: "家電", price: 10900, unit: "台", promo: "季節促銷", slot: "E08", stock: 23, safetyStock: 8, supplier: "乾爽科技" },
  { code: "P100020", barcode: "4710001000202", name: "空氣清淨機 12坪", category: "生活家電", counter: "家電", price: 12900, unit: "台", promo: "濾網組合", slot: "E09", stock: 15, safetyStock: 5, supplier: "清新電器" },
  { code: "P100021", barcode: "4710001000219", name: "電熱水瓶 5L", category: "生活家電", counter: "小家電", price: 2490, unit: "台", promo: "會員價", slot: "D10", stock: 27, safetyStock: 8, supplier: "日用電器" },
  { code: "P100022", barcode: "4710001000226", name: "瞬熱式淨水器", category: "生活家電", counter: "家電", price: 18900, unit: "台", promo: "安裝補助", slot: "F01", stock: 9, safetyStock: 3, supplier: "淨源科技" },
  { code: "P100023", barcode: "4710001000233", name: "三溫飲水機", category: "生活家電", counter: "家電", price: 22900, unit: "台", promo: "專案價", slot: "F02", stock: 4, safetyStock: 3, supplier: "淨源科技" },
  { code: "P100024", barcode: "4710001000240", name: "藍牙聲霸喇叭", category: "影音", counter: "影音", price: 8900, unit: "台", promo: "電視加購", slot: "A15", stock: 20, safetyStock: 6, supplier: "宏聲音響" },
  { code: "P100025", barcode: "4710001000257", name: "無線後環繞喇叭", category: "影音", counter: "影音", price: 6900, unit: "組", promo: "組合價", slot: "A16", stock: 12, safetyStock: 4, supplier: "宏聲音響" },
  { code: "P100026", barcode: "4710001000264", name: "電競筆電 15吋", category: "電腦", counter: "資訊", price: 42900, unit: "台", promo: "學生專案", slot: "G01", stock: 7, safetyStock: 3, supplier: "迅捷電腦" },
  { code: "P100027", barcode: "4710001000271", name: "商務筆電 14吋", category: "電腦", counter: "資訊", price: 29900, unit: "台", promo: "商務價", slot: "G02", stock: 11, safetyStock: 4, supplier: "迅捷電腦" },
  { code: "P100028", barcode: "4710001000288", name: "27吋 4K 螢幕", category: "電腦", counter: "資訊", price: 11900, unit: "台", promo: "加購價", slot: "G05", stock: 18, safetyStock: 6, supplier: "迅捷電腦" },
  { code: "P100029", barcode: "4710001000295", name: "智慧門鎖", category: "智慧家庭", counter: "智慧", price: 14900, unit: "組", promo: "含基本安裝", slot: "H01", stock: 8, safetyStock: 4, supplier: "安居科技" },
  { code: "P100030", barcode: "4710001000301", name: "智慧監視攝影機", category: "智慧家庭", counter: "智慧", price: 3990, unit: "台", promo: "兩入優惠", slot: "H02", stock: 29, safetyStock: 10, supplier: "安居科技" },
];

export const seedCustomers: Customer[] = [
  { code: "C200001", name: "陳志明", phone: "0912-000-001", city: "台北市", district: "大安區", address: "復興南路一段100號", email: "c200001@example.com", level: "金卡", points: 1280 },
  { code: "C200002", name: "林雅婷", phone: "0912-000-002", city: "新北市", district: "板橋區", address: "文化路二段88號", email: "c200002@example.com", level: "銀卡", points: 640 },
  { code: "C200003", name: "王柏翰", phone: "0912-000-003", city: "桃園市", district: "中壢區", address: "中正路300號", email: "c200003@example.com", level: "一般", points: 120 },
  { code: "C200004", name: "黃怡君", phone: "0912-000-004", city: "台中市", district: "西屯區", address: "台灣大道三段168號", email: "c200004@example.com", level: "鑽石", points: 3200 },
  { code: "C200005", name: "張家豪", phone: "0912-000-005", city: "高雄市", district: "左營區", address: "明誠二路66號", email: "c200005@example.com", level: "金卡", points: 1880 },
  { code: "C200006", name: "吳佳蓉", phone: "0912-000-006", city: "台南市", district: "東區", address: "崇學路52號", email: "c200006@example.com", level: "銀卡", points: 550 },
  { code: "C200007", name: "劉冠宇", phone: "0912-000-007", city: "新竹市", district: "東區", address: "光復路一段77號", email: "c200007@example.com", level: "一般", points: 80 },
  { code: "C200008", name: "蔡佩芬", phone: "0912-000-008", city: "台北市", district: "信義區", address: "松仁路99號", email: "c200008@example.com", level: "金卡", points: 1450 },
  { code: "C200009", name: "周建宏", phone: "0912-000-009", city: "新北市", district: "新店區", address: "北新路三段120號", email: "c200009@example.com", level: "一般", points: 230 },
  { code: "C200010", name: "許芳瑜", phone: "0912-000-010", city: "桃園市", district: "桃園區", address: "中山路215號", email: "c200010@example.com", level: "銀卡", points: 760 },
  { code: "C200011", name: "鄭宗翰", phone: "0912-000-011", city: "台中市", district: "北屯區", address: "崇德路二段39號", email: "c200011@example.com", level: "金卡", points: 1660 },
  { code: "C200012", name: "洪美玲", phone: "0912-000-012", city: "高雄市", district: "苓雅區", address: "四維三路72號", email: "c200012@example.com", level: "一般", points: 90 },
  { code: "C200013", name: "邱俊傑", phone: "0912-000-013", city: "台北市", district: "內湖區", address: "瑞光路188號", email: "c200013@example.com", level: "鑽石", points: 4100 },
  { code: "C200014", name: "曾淑華", phone: "0912-000-014", city: "新北市", district: "三重區", address: "重新路四段18號", email: "c200014@example.com", level: "銀卡", points: 810 },
  { code: "C200015", name: "彭國倫", phone: "0912-000-015", city: "新竹縣", district: "竹北市", address: "縣政二路101號", email: "c200015@example.com", level: "一般", points: 310 },
  { code: "C200016", name: "廖婉如", phone: "0912-000-016", city: "台中市", district: "南屯區", address: "公益路二段56號", email: "c200016@example.com", level: "金卡", points: 1720 },
  { code: "C200017", name: "郭哲維", phone: "0912-000-017", city: "嘉義市", district: "西區", address: "中興路90號", email: "c200017@example.com", level: "一般", points: 140 },
  { code: "C200018", name: "曹宜庭", phone: "0912-000-018", city: "台南市", district: "永康區", address: "中華路500號", email: "c200018@example.com", level: "銀卡", points: 680 },
  { code: "C200019", name: "羅文傑", phone: "0912-000-019", city: "高雄市", district: "三民區", address: "建工路80號", email: "c200019@example.com", level: "金卡", points: 1320 },
  { code: "C200020", name: "余欣怡", phone: "0912-000-020", city: "台北市", district: "士林區", address: "中山北路五段260號", email: "c200020@example.com", level: "一般", points: 260 },
  { code: "C200021", name: "沈威廷", phone: "0912-000-021", city: "新北市", district: "林口區", address: "文化三路一段33號", email: "c200021@example.com", level: "銀卡", points: 930 },
  { code: "C200022", name: "唐郁涵", phone: "0912-000-022", city: "桃園市", district: "龜山區", address: "復興一路42號", email: "c200022@example.com", level: "金卡", points: 1510 },
  { code: "C200023", name: "江明哲", phone: "0912-000-023", city: "台中市", district: "太平區", address: "中山路四段20號", email: "c200023@example.com", level: "一般", points: 190 },
  { code: "C200024", name: "葉品妤", phone: "0912-000-024", city: "彰化縣", district: "彰化市", address: "中正路一段70號", email: "c200024@example.com", level: "鑽石", points: 3650 },
  { code: "C200025", name: "何俊良", phone: "0912-000-025", city: "台南市", district: "安平區", address: "永華路二段150號", email: "c200025@example.com", level: "銀卡", points: 720 },
  { code: "C200026", name: "賴秀卿", phone: "0912-000-026", city: "高雄市", district: "鳳山區", address: "青年路二段240號", email: "c200026@example.com", level: "一般", points: 60 },
  { code: "C200027", name: "方冠廷", phone: "0912-000-027", city: "基隆市", district: "仁愛區", address: "愛三路36號", email: "c200027@example.com", level: "金卡", points: 1180 },
  { code: "C200028", name: "宋佳穎", phone: "0912-000-028", city: "宜蘭縣", district: "羅東鎮", address: "興東路68號", email: "c200028@example.com", level: "銀卡", points: 840 },
  { code: "C200029", name: "范承恩", phone: "0912-000-029", city: "花蓮縣", district: "花蓮市", address: "中山路210號", email: "c200029@example.com", level: "一般", points: 100 },
  { code: "C200030", name: "謝孟潔", phone: "0912-000-030", city: "台東縣", district: "台東市", address: "新生路55號", email: "c200030@example.com", level: "金卡", points: 1250 },
];
