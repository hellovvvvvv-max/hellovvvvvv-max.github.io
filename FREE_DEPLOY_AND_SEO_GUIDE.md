# 0 元免服务器免域名上线与 90 天免费自然流实操指南

你的网站已经构建为 **100% 纯静态多页网站（Astro 5 SSG）**，编译后的完整站点位于 `dist/` 目录，**不需要购买任何服务器、不需要配置数据库、也不必先花钱买域名**。

---

## 第一步：1 分钟替换你自己的品牌与真实联系方式

只需打开并修改 **1 个文件**：`src/config/site.ts`

1. **`brandName`**：把 `BayBridge Care` 改成你自己的英文品牌名；
2. **`siteUrl`**：部署完成后，把你的免费 Cloudflare Pages 网址填进去（如 `https://你的品牌名.pages.dev`），同时更新 `astro.config.mjs` 与 `public/robots.txt` 最后一行的 Sitemap 地址；
3. **`contact.whatsappDigits` & `whatsappDisplay`**：换成你的真实 WhatsApp 商业号（纯数字带国家区号，例如 `86138xxxxxxxx` 或 `659xxxxxxx`）；
4. **`contact.email` & `wechatId`**：换成你的真实收件邮箱和微信号；
5. **（推荐免费配置）表单直接发邮件到你邮箱**：
   - 打开 [web3forms.com](https://web3forms.com)（永久免费，免服务器）→ 输入你的邮箱点击 `Create Your Access Key` → 收到一串 Key；
   - 把 Key 填进 `src/config/site.ts` 的 `forms.web3FormsAccessKey` 里，重新执行一次 `npm run build` 即可！
   - *(即使暂时留空，客户点击提交表单也会自动拼接完整结构化需求，一键拉起你的 WhatsApp 和邮件客户端，零丢失！)*

改完后在项目目录运行重新编译：
```powershell
npm run build
```

---

## 第二步：30 秒 0 元免费上线（无需服务器、无需买域名）

### 方案 A：Cloudflare Pages 拖拽上线（强烈推荐 · 永久免费不限流量）
1. 免费注册并登录 [dash.cloudflare.com](https://dash.cloudflare.com)；
2. 左侧菜单点击 **Workers & Pages** → **Create** → 选择 **Pages** 标签 → 点击 **Upload assets（直接上传）**；
3. 给项目起一个英文名（例如 `baybridge-care`），点击确定；
4. 直接把你电脑里的 `c:\Users\1\Downloads\11\gba-medical-site\dist` 整个文件夹拖进上传框 → 点击 **Deploy site**；
5. **30 秒后立刻获得永久免费的 HTTPS 全球加速官网网址**：`https://baybridge-care.pages.dev`！
6. 顺手在 Cloudflare 左侧开启免费的 **Web Analytics**，即可实时看海外访客数和国家来源。

### 方案 B：Vercel 免费上线（备选）
- 登录 [vercel.com](https://vercel.com)，连接 GitHub 仓库或使用 Vercel CLI 部署，免费获得 `https://你的项目名.vercel.app`。

> **未来升级自有域名**：等你用免费网址跑出首批成交后，随时去 Cloudflare Registrar 花约 $10/年买一个 `.com` 域名，在 Pages 后台 **Custom domains** 点一下绑定即可（1 分钟生效，无需改一行网站代码）。

---

## 第三步：开启 Google 自然搜索收录（上线第 1 天必做）

1. 打开免费的 [Google Search Console](https://search.google.com/search-console)；
2. 添加你的网址（例如 `https://baybridge-care.pages.dev`），使用 HTML 标签或 Cloudflare 一键验证；
3. 在左侧 **Sitemaps（站点地图）** 填入：`sitemap-index.xml` 并提交；
4. 在顶部搜索框依次粘贴并点击 **请求编入索引（Request Indexing）** 以下 6 个高转化核心页：
   - `/`（首页）
   - `/treatments/porcelain-veneers`（0.2mm 瓷贴面）
   - `/tours/guangzhou-wellness-6d`（广州 6 日康养体检）
   - `/tools/china-visa-checker`（2026 免签查询器）
   - `/tools/cost-calculator`（省钱计算器）
   - `/from/singapore`（新加坡客源着陆页）
5. 同步去 [Bing Webmaster Tools](https://www.bing.com/webmasters) 导入 Google Search Console（一键同步，还能顺带喂给 ChatGPT Search 索引！）。

---

## 第四步：前 90 天免费自然流冷启动打法（打破新站 0 流量期）

全新网站在 Google 爬坡需要 4–12 周，前 30 天用你的 **免费工具页 + 指南页** 去海外社区做精准引流，既能立刻拿到首批咨询，又能给网站积累真实点击和外链加速 Google 排名：

| 周次 | 核心免费动作 | 推荐分发阵地 |
| --- | --- | --- |
| **第 1–2 周** | 用「2026 免签查询器」和「0.2mm 瓷贴面透明价格表」回答海外网友真实提问（不硬广，先给干货+附工具链接） | Reddit (`r/chinatravel`, `r/askSingapore`, `r/malaysia`, `r/medicaltourism`), Quora |
| **第 3–4 周** | 将 6 篇英文支柱指南改写成 30 秒英文短视频/图文（选题：*“16颗瓷贴面在新加坡 $20,000 vs 广州 $2,480 差在哪？”*、*“240小时免签去广州做 VIP 体检+顺德美食”*），主页 Bio 挂你的免费官网 | TikTok, Instagram Reels, YouTube Shorts, 小红书海外华人标签 |
| **第 2–3 个月** | 每周往 `src/content/guides/` 里新增 1–2 篇长尾指南 `.md`（如 *Dental Veneers Cost in Guangzhou vs Bangkok/Korea*, *Foshan Fosun Hospital English Guide*），重新 `npm run build` 拖上传更新，滚雪球吃长尾自然流与 AI 搜索推荐 | Google Search + ChatGPT / Perplexity (自动抓取 `llms.txt`) |

---

## 后期实拍素材替换清单

为进一步提高欧美及新加坡高净值客户成交率，后续可按以下路径直接替换你真实签约的实拍素材（保持同名即可零代码更新）：
- **真实签约医生档案**：修改 `src/data/doctors.ts`
- **真实脱敏客户评价**：修改 `src/data/testimonials.ts`
- **合作医院与诊所实拍图**：替换 `public/images/wellness/` 与 `public/images/veneers/` 中对应 WebP 图片
