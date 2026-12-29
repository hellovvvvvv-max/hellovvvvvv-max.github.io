# 技术与业务发现笔记

1. **原牙贴面 HTML 合规修正点**：
   - 占位 WhatsApp 号 `60123456789` 必须移除；
   - 原文 `"You're not ugly. You just don't dare smile."` 与第 6 张 Before/After 对比图属于 Meta/Google 医疗医美高危拒审点，已跳过第 6 张图并全面改写为专业口腔美学表述；
   - `¥` 符号改为 `USD + 参考 CNY` 双标价避免海外用户误判为日元 JPY。
2. **原广州康养 PPT 一致性修正点**：
   - 第 5 页“珠江新城高端酒店”与第 6/13 页“广州白鹅潭福朋喜来登”冲突，统一为 `Four Points by Sheraton Guangzhou, Bai'E Tan`；
   - 第 14/16 页“中俄康养/俄英双语”在主站调整为国际通用英文表达，俄语/中俄专项服务聚焦在 `/from/russia` 页面承接。
3. **0 元免服务器免域名策略**：
   - Astro 5 `output: 'static'` 生成纯静态 `dist/`，拖进 Cloudflare Pages 永久免费获得 `https://<project>.pages.dev` 与全球 CDN，零后端依赖；表单支持 Web3Forms 免费直邮且无 Key 时自动拼接消息一键跳 WhatsApp。
