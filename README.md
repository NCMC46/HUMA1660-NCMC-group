# 山水有情

HUMA 1660 第十八组线上展览 · [查看展览](https://huma1660-group18.pages.dev/) · [作品目录](https://huma1660-group18.pages.dev/#index)

## 协作修改

先同步 main，再从自己的分支提交变更。合并到 main 后，Cloudflare Pages 会运行 `npm run build` 并发布 dist。

- public/catalog.js 内的 intro、units、works、endText 对应导言、单元、八件作品及结语。每件作品的 text 数组每项是一段文字。段落中有英文单引号时请转义。
- public/art/1.jpg 至 8.jpg 与目录顺序相同，9.jpg 是《京江送别图》局部。points 数组依次记录局部名称、从左和从上数的百分比、相对全图的倍率。
- 作品换图后请检查 public/app.js 的 initial 初始视野、目录缩略图及 detail 对读局部，并更新馆藏链接与图源。展品页可用 #1 至 #8 直接访问。
- public/style.css 控制外观，public/app.js 包含观画、导览和伴听控制。伴听默认关闭，点击右上角「伴听」以柔和音量淡入播放古琴独奏《阳关三叠》（public/yangguan-sandie.m4a，CC BY-SA 3.0），站内翻页不断音，再次点击淡出暂停。
- 标题字使用 Ma Shan Zheng 子集，授权见 public/OFL.txt。图版来源与伴听曲目署名见站内文献与图源页。

## 本地查看

可直接打开 public/index.html 浏览及试听。使用 Node.js 22 或以上运行 `npm run build` 可生成与上线一致的静态目录，无需安装第三方依赖。请勿将会议录音或内部材料放入公开仓库。
