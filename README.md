# 无声小剧场 · Frame Switch

[打开网站片单 ↗](https://yluna-36.github.io/inner/lab/#theater)　·　[直接进歌剧院换机位 ↗](https://yluna-36.github.io/inner/lab/attempts/opera/#3d)

我喜欢在镜头快切走的时候把它停下来。幕布已经动了，谁还没发现摄影机开着？按下开关的那一刻，从侧面看，手指真的碰到按钮了吗？

<table>
<tr>
<td width="50%" valign="top">
<a href="https://yluna-36.github.io/inner/lab/attempts/opera/"><img src="covers/opera.webp" alt="舞台上的月亮车" width="100%"></a>
<br><strong>社长，镜头还开着！</strong>　60 秒<br>
第 28 秒，先看拉环，再看幕布。<br>
<a href="https://yluna-36.github.io/inner/lab/attempts/opera/">看原片</a> · <a href="https://yluna-36.github.io/inner/lab/attempts/opera/#3d">换机位 ↗</a>
</td>
<td width="50%" valign="top">
<a href="https://yluna-36.github.io/inner/lab/attempts/summer/"><img src="covers/summer.webp" alt="海边的夏日午茶" width="100%"></a>
<br><strong>按下夏天</strong>　72 秒<br>
选「开关」这一幕，绕到侧面看指尖。<br>
<a href="https://yluna-36.github.io/inner/lab/attempts/summer/">看原片</a> · <a href="https://yluna-36.github.io/inner/lab/attempts/summer/#3d">换机位 ↗</a>
</td>
</tr>
<tr>
<td valign="top">
<a href="https://yluna-36.github.io/inner/lab/attempts/newyear/"><img src="covers/newyear.webp" alt="新年灯笼街" width="100%"></a>
<br><strong>再许一次愿</strong>　68 秒<br>
在日出那一幕转动镜头，重新取一张合影。<br>
<a href="https://yluna-36.github.io/inner/lab/attempts/newyear/">看原片</a> · <a href="https://yluna-36.github.io/inner/lab/attempts/newyear/#3d">换机位 ↗</a>
</td>
<td valign="top">
<a href="https://yluna-36.github.io/inner/lab/attempts/noa-xiexie/"><img src="covers/noa-xiexie.webp" alt="诺亚的工位和文件堆" width="100%"></a>
<br><strong>诺亚的工位 ·《屑屑》</strong>　约 112 秒<br>
第二遍看右上角的文件堆，小诺亚也困了。<br>
<a href="https://yluna-36.github.io/inner/lab/attempts/noa-xiexie/">看手书和创作记录 ↗</a>
</td>
</tr>
</table>

## 一张按帧标记的片单

这个仓库把四部短片放进同一个放映台。点击封面选片，选章节播放，按「上一帧」「下一帧」暂停并步进。前三部的「去原作换机位」会另开网站里的实时 3D 舞台，进入后可拖动镜头、单帧步进和保存剧照。《屑屑》是 24 帧的二维手书。

- [films.mjs](films.mjs) 保存 18 个章节的起始帧。比如手书的「伸个懒腰」从第 570 帧开始，时间码是 `00:23:18`，也就是 23.75 秒。先算帧再换算秒，避免从整秒跳入时错过动作。
- [screen.mjs](screen.mjs) 换片时暂停上一部，每部片子各自保留播放位置。视频由浏览器按时间定位，解码器对时间精度的处理会影响实际停帧。
- [stream.mjs](stream.mjs) 沿用《按下夏天》的分段播放器。72 秒拆成 12 段，支持 MediaSource 的浏览器会按播放位置取段。其余环境尝试原生 HLS 或按索引拼回 MP4。
- [原作的双模式控制器](https://github.com/yluna-36/yluna-36.github.io/blob/177cd57e5c1410675d3f9d30ab3336b37e90ddf1/inner/lab/attempts/cinema/player.js) 展示歌剧院和新年篇如何在视频与实时画面之间传递帧号。

## 运行

在仓库目录执行 `python3 -m http.server 8080 --bind 127.0.0.1`，打开 [本地放映台](http://127.0.0.1:8080/)。封面和章节随仓库提供，原片由网站按需读取，播放需要联网。

用 Node.js 22 或更新版本执行 `node test.mjs`。测试遍历 8,698 个帧号与 18 个章节边界，并用合成字节检查分段乱序完成、缺失索引、截断和总长度不符的情况。

以上均为《蔚蓝档案》非官方无声同人作品。《屑屑》包含 AI 辅助绘制。各片的原作、参考来源和制作说明见原页。角色、模型与原素材权利归原权利人，仓库未打包原片或角色模型。
