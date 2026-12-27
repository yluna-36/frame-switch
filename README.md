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

## 素材与分工

四部短片都是[《蔚蓝档案》](https://www.bluearchive-cn.com/)的非官方无声同人作品。游戏著作权人为 [NEXON Games](https://halfanniv.bluearchive-cn.com/)。下表按 [Schale DB](https://schaledb.com/student) 对应服装版本列出游戏立绘署名，模型与动作的来源见表后。

| 短片 | 故事出处与游戏立绘 | 我的工作 · YLUNA |
| --- | --- | --- |
| **社长，镜头还开着！** | [《0068 来自歌剧的爱情！》](https://bluearchive-cn.com/news/1528)的歌剧院委托。爱露、睦月、佳代子、春香的礼服立绘由 [DoReMi](https://schaledb.com/student/aru_dress) 绘制。 | 我把试拍的摄影机留在故事里。第 28 秒春香拉动机关，我让幕布先动，月亮车再冲出来，最后给四个人拍一张合照。 |
| **按下夏天** | [《夏空のやくそく》](https://bluearchive.jp/news/newsJump/571)。未花、渚、圣娅的泳装立绘由 [kokosando](https://schaledb.com/student/mika_swimsuit) 绘制。 | 我改编了海边休假的对白和分镜。把渚屈膝、托盒、按开关分开调，再从侧面确认指尖和按钮在同一帧接触。 |
| **再许一次愿** | [《新春狂想曲第68号》](https://bluearchive-cn.com/news/489)。便利屋四人的新年立绘由 [DoReMi](https://schaledb.com/student/aru_newyear) 绘制。 | 我缩短了雪地里的追逐戏，用绳上的寿司暗示谁拖走了香火箱，编排爱露手持羽子板追箱的动作和日出时的四人合影。 |

**三部短片的 3D 素材**　制作时用的 11 份 GLB 原始文件与 [lihaohong6 / BlueArchiveModels](https://github.com/lihaohong6/BlueArchiveModels) 中的对应文件逐一吻合。我沿用了文件中的角色网格、贴图、骨骼和部分动作。lihaohong6 维护该仓库。各模型、贴图和动作的原作者及再发布许可尚未核实。

我在 [Three.js](https://threejs.org/) 里搭建布景、安排走位，把选取的动作和道具、镜头、字幕对齐，再让视频和实时舞台按同一帧号切换。合辑里的章节索引、逐帧查看和分段播放也由我实现。[Three.js 许可与作者署名](https://yluna-36.github.io/inner/lab/attempts/cinema/THREE-LICENSE.txt)

### 诺亚的工位 ·《屑屑》

- **原作与画面参考**　[《今天不卷了，屑屑》](https://www.bilibili.com/video/BV1NU411S7sx/)由 YuH_ChiliChill 发布，词曲和制作署名 ChiliChill，原版画师为 **姜可以吃_**。工位的构图参考了这部作品。
- **动作参考**　我对照 [Hauntuuu《今天不上班！若娜瓦的〈屑屑〉》](https://www.bilibili.com/video/BV1KFnz6uEWN/) 安排抬头、眨眼和打字的节奏。另用了一张诺亚侧身插画作造型参考，该图的画师和首发链接待核实。
- **我的工作**　用 OpenAI 图像生成工具辅助重绘工位和人物姿势，固定窗框与键盘，逐帧安排停顿和过渡，给文件堆上的小诺亚加了摇旗的动作，也让诺亚伸手碰了两次小鲸鱼。全片 2,698 帧，没有音轨或歌词。

<details>
<summary>另外三部短片的署名 · 《零点捉迷藏》冬装篇、睡衣篇和《宴会前五分钟》</summary>

这三部短片在个人网站展映，未收录在本仓库的播放器。两版《零点捉迷藏》取材于[《秘密的午夜派对 伴随钟声的捉迷藏》](https://www.taptap.cn/moment/798865224831599465)。我把追逐改成小雪和诺亚的跨年游戏，让礼盒藏住小雪，再让光环露出马脚。

- [**零点捉迷藏 · 冬装篇**](https://yluna-36.github.io/inner/lab/attempts/winter/)　造型参考[博多联动海报](https://bluearchive-5thstamp.jp/hakata/)，等身立绘由[ミシュネ（misyune）](https://x.com/misyune12/status/2128357092734247373)绘制。我用 AI 辅助绘制表情和冬夜布景，用代码控制纸片人物的手脚、衣摆和跟拍镜头。
- [**零点捉迷藏 · 睡衣篇**](https://yluna-36.github.io/inner/lab/attempts/midnight/)　睡衣造型设计署名 owa，[小雪](https://schaledb.com/student/koyuki_pajama)立绘署名 Blanchat，[诺亚](https://schaledb.com/student/noa_pajama)立绘署名 dydldidl。我把同一场追逐改成 3D 演出，调整角色走位、光环升起和烟花出现的时机。
- [**宴会前五分钟**](https://yluna-36.github.io/inner/lab/attempts/gala/)　取材于[《阳光绽放 她们的小夜曲》](https://bluearchive-cn.com/news/1467)。亚子、日奈的礼服立绘署名 [DoReMi](https://schaledb.com/student/hina_dress)。我编写了演出前的对白，设计了第一排座位卡和揭晓座位的镜头。

睡衣篇和《宴会前五分钟》另用到 4 份 GLB，文件同样可在上面的 BlueArchiveModels 仓库核对。立绘署名仅指游戏插画，模型、贴图和动作的个人署名尚未核实。

</details>

仓库收录封面和播放代码，原片和角色模型未打包。以上记录说明作品来源和改编分工，不能作为第三方素材的使用授权。

## 一张按帧标记的片单

这个仓库把四部短片放进同一个放映台。点击封面选片，选章节播放，按「上一帧」「下一帧」暂停并步进。前三部的「去原作换机位」会另开网站里的实时 3D 舞台，进入后可拖动镜头、单帧步进和保存剧照。《屑屑》是 24 帧的二维手书。

- [films.mjs](films.mjs) 保存 18 个章节的起始帧。比如手书的「伸个懒腰」从第 570 帧开始，时间码是 `00:23:18`，也就是 23.75 秒。先算帧再换算秒，避免从整秒跳入时错过动作。
- [screen.mjs](screen.mjs) 换片时暂停上一部，每部片子各自保留播放位置。视频由浏览器按时间定位，解码器对时间精度的处理会影响实际停帧。
- [stream.mjs](stream.mjs) 沿用《按下夏天》的分段播放器。72 秒拆成 12 段，支持 MediaSource 的浏览器会按播放位置取段。其余环境尝试原生 HLS 或按索引拼回 MP4。
- [原作的双模式控制器](https://github.com/yluna-36/yluna-36.github.io/blob/177cd57e5c1410675d3f9d30ab3336b37e90ddf1/inner/lab/attempts/cinema/player.js) 展示歌剧院和新年篇如何在视频与实时画面之间传递帧号。

## 运行

在仓库目录执行 `python3 -m http.server 8080 --bind 127.0.0.1`，打开 [本地放映台](http://127.0.0.1:8080/)。封面和章节随仓库提供，原片由网站按需读取，播放需要联网。

用 Node.js 22 或更新版本执行 `node test.mjs`。测试遍历 8,698 个帧号与 18 个章节边界，并用合成字节检查分段乱序完成、缺失索引、截断和总长度不符的情况。
