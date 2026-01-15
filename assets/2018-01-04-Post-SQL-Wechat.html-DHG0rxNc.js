import{_ as d}from"./plugin-vue_export-helper-DlAUqK2U.js";import{c,b as i,d as e,a,w as o,r,o as p,f as s}from"./app-CbWHiFeV.js";const h="/assets/timg-DNsoBqPw.jpg",g={},m={class:"table-of-contents"};function b(u,t){const n=r("router-link"),l=r("Toc");return p(),c("div",null,[t[5]||(t[5]=i('<blockquote><p>此文章不允许转载, 违者必究...</p></blockquote><blockquote><p>目的: 如何写 SQL 语句把 Wechat 的 <code>最近会话</code> 数据从数据库加载出来.</p></blockquote><p><strong>目录:</strong></p><ul><li>content</li></ul><div class="language-html" data-highlighter="shiki" data-ext="html" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code class="language-html"><span class="line"><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;">&lt;!-- Markdown 目录语法 --&gt;</span></span></code></pre></div>',5)),e("nav",m,[e("ul",null,[e("li",null,[a(n,{to:"#加载下面截图所需的数据"},{default:o(()=>[...t[0]||(t[0]=[s("加载下面截图所需的数据",-1)])]),_:1})]),e("li",null,[a(n,{to:"#数据库建模"},{default:o(()=>[...t[1]||(t[1]=[s("数据库建模",-1)])]),_:1})]),e("li",null,[a(n,{to:"#sql-语句怎么写"},{default:o(()=>[...t[2]||(t[2]=[s("SQL 语句怎么写?",-1)])]),_:1})]),e("li",null,[a(n,{to:"#查询速度"},{default:o(()=>[...t[3]||(t[3]=[s("查询速度",-1)])]),_:1})]),e("li",null,[a(n,{to:"#总结"},{default:o(()=>[...t[4]||(t[4]=[s("总结",-1)])]),_:1})])])]),t[6]||(t[6]=i('<div class="language-html" data-highlighter="shiki" data-ext="html" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code class="language-html"><span class="line"><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;">&lt;!-- Vue 目录组件 --&gt;</span></span></code></pre></div>',1)),a(l),t[7]||(t[7]=i('<h2 id="加载下面截图所需的数据" tabindex="-1"><a class="header-anchor" href="#加载下面截图所需的数据"><span>加载下面截图所需的数据</span></a></h2><blockquote><p>补充一点: 下面的 <code>最近会话</code> 需要按最后一条消息的时间排序.</p></blockquote><figure><img src="'+h+`" alt="截图" tabindex="0" loading="lazy"><figcaption>截图</figcaption></figure><h2 id="数据库建模" tabindex="-1"><a class="header-anchor" href="#数据库建模"><span>数据库建模</span></a></h2><blockquote><p>补充一点: 使用的是 sqlite3</p></blockquote><p><strong>tb_conversation 表</strong></p><table><thead><tr><th>字段</th><th style="text-align:center;">含义</th></tr></thead><tbody><tr><td>_id</td><td style="text-align:center;">主键</td></tr><tr><td>chat_with</td><td style="text-align:center;">与谁聊天</td></tr><tr><td>type</td><td style="text-align:center;">0 私聊, 1 群组 ...</td></tr></tbody></table><p><strong>tb_chat_message 表</strong></p><table><thead><tr><th>字段</th><th style="text-align:center;">含义</th></tr></thead><tbody><tr><td>_id</td><td style="text-align:center;">主键</td></tr><tr><td>msg_id</td><td style="text-align:center;">消息的唯一ID, 是个 UUID</td></tr><tr><td>chat_with</td><td style="text-align:center;">与谁聊天</td></tr><tr><td>timestamp</td><td style="text-align:center;">消息的时间戳</td></tr><tr><td>type</td><td style="text-align:center;">0 文本, 1 图片, 3 复合消息 ...</td></tr></tbody></table><p><strong>tb_chat_message_content_text 表</strong></p><blockquote><p>含义: 文本类型的消息内容</p></blockquote><table><thead><tr><th>字段</th><th style="text-align:center;">含义</th></tr></thead><tbody><tr><td>_id</td><td style="text-align:center;">主键</td></tr><tr><td>msg_id</td><td style="text-align:center;">属于哪条消息?</td></tr><tr><td>body</td><td style="text-align:center;">具体内容, TEXT sqlite3类型</td></tr></tbody></table><p><strong>tb_chat_message_content_image 表</strong></p><blockquote><p>含义: 图片类型的消息内容</p></blockquote><table><thead><tr><th>字段</th><th style="text-align:center;">含义</th></tr></thead><tbody><tr><td>_id</td><td style="text-align:center;">主键</td></tr><tr><td>msg_id</td><td style="text-align:center;">属于哪条消息?</td></tr><tr><td>download_url</td><td style="text-align:center;">下载地址</td></tr></tbody></table><p>还有其他 <strong>tb_chat_message_content_XXXYYYZZZZ 表</strong> ... 就不一一列举了</p><h2 id="sql-语句怎么写" tabindex="-1"><a class="header-anchor" href="#sql-语句怎么写"><span>SQL 语句怎么写?</span></a></h2><pre class="line-numbers" data-start="1" data-line=""><code class="language-sql">

SELECT
	chat_with,
    tb_conversation.type as conversation_type
	msg_id,
	MAX(timestamp) AS tp,
FROM
	tb_chat_message
JOIN tb_conversation ON tb_chat_message.chat_with = tb_conversation.chat_with
AND (
	tb_conversation.type = 0
	OR tb_conversation.type = 1
)
GROUP BY
	chat_with
ORDER BY
	tp

</code></pre><p><strong>讲解</strong></p><p>1 先连接查询所有最近会话的消息, 另外 sqlite3 的 <code>JOIN</code> 其实是 <code>INNER JOIN</code>, 可以加个 <code>LEFT</code> 在前面比较一下查询结果</p><pre class="line-numbers" data-start="8" data-line=""><code class="language-sql">

JOIN tb_conversation ON tb_chat_message.chat_with = tb_conversation.chat_with
AND (
	tb_conversation.type = 0
	OR tb_conversation.type = 1
)

</code></pre><p>2 对上面的结果分组</p><pre class="line-numbers" data-start="13" data-line=""><code class="language-sql">

GROUP BY
	chat_with

</code></pre><p>3 分别为每一组选出消息时间最大的那条记录 (其实就是每个会话的最后一条消息)</p><pre class="line-numbers" data-start="5" data-line=""><code class="language-sql">

MAX(timestamp) AS tp,

</code></pre><p>4 排序</p><pre class="line-numbers" data-start="15" data-line=""><code class="language-sql">

ORDER BY
	tp

</code></pre><h2 id="查询速度" tabindex="-1"><a class="header-anchor" href="#查询速度"><span>查询速度</span></a></h2><p><strong>环境</strong> :</p><ul><li><strong>tb_chat_message 表</strong> 有 10 000 条数据</li><li><strong>tb_conversation 表</strong> 有 100 条数据</li><li>测试环境 : window7 配置一般吧...</li></ul><p><strong>耗时</strong> : 0.207 s</p><h2 id="总结" tabindex="-1"><a class="header-anchor" href="#总结"><span>总结</span></a></h2><p>上面的内容还算比较简单, 用过 Wechat 的人都知道真实情况还包含 <code>置顶</code>, <code>草稿</code>, <code>公众号</code>, <code>订阅号</code>...</p><p>这样子的排序规则可复杂了... ( <sup>_</sup> )/~~拜拜</p>`,34))])}const k=d(g,[["render",b]]),x=JSON.parse('{"path":"/code/android/advance-topic/2018-01-04-Post-SQL-Wechat.html","title":"如何写 SQL 语句把 Wechat 的最近会话数据从数据库加载出来","lang":"zh-CN","frontmatter":{"title":"如何写 SQL 语句把 Wechat 的最近会话数据从数据库加载出来","subtitle":"","date":"2018-01-04T00:00:00.000Z","icon":"android","category":["高级话题"],"tag":["SQL","Wechat"],"description":"此文章不允许转载, 违者必究... 目的: 如何写 SQL 语句把 Wechat 的 最近会话 数据从数据库加载出来. 目录: content","head":[["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"Article\\",\\"headline\\":\\"如何写 SQL 语句把 Wechat 的最近会话数据从数据库加载出来\\",\\"image\\":[\\"\\"],\\"datePublished\\":\\"2018-01-04T00:00:00.000Z\\",\\"dateModified\\":\\"2026-01-14T06:16:17.000Z\\",\\"author\\":[{\\"@type\\":\\"Person\\",\\"name\\":\\"Mr.Hope\\",\\"url\\":\\"https://mister-hope.com\\"}]}"],["meta",{"property":"og:url","content":"https://mister-hope.com/code/android/advance-topic/2018-01-04-Post-SQL-Wechat.html"}],["meta",{"property":"og:site_name","content":"Mr.Hope"}],["meta",{"property":"og:title","content":"如何写 SQL 语句把 Wechat 的最近会话数据从数据库加载出来"}],["meta",{"property":"og:description","content":"此文章不允许转载, 违者必究... 目的: 如何写 SQL 语句把 Wechat 的 最近会话 数据从数据库加载出来. 目录: content"}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:locale","content":"zh-CN"}],["meta",{"property":"og:updated_time","content":"2026-01-14T06:16:17.000Z"}],["meta",{"property":"article:tag","content":"Wechat"}],["meta",{"property":"article:tag","content":"SQL"}],["meta",{"property":"article:published_time","content":"2018-01-04T00:00:00.000Z"}],["meta",{"property":"article:modified_time","content":"2026-01-14T06:16:17.000Z"}],["link",{"rel":"alternate","type":"application/atom+xml","href":"https://mister-hope.com/atom.xml","title":"Mr.Hope Atom Feed"}],["link",{"rel":"alternate","type":"application/json","href":"https://mister-hope.com/feed.json","title":"Mr.Hope JSON Feed"}],["link",{"rel":"alternate","type":"application/rss+xml","href":"https://mister-hope.com/rss.xml","title":"Mr.Hope RSS Feed"}]]},"git":{"createdTime":1768371377000,"updatedTime":1768371377000,"contributors":[{"name":"Your Name","username":"","email":"you@example.com","commits":1}]},"readingTime":{"minutes":2.05,"words":614},"filePathRelative":"code/android/advance-topic/2018-01-04-Post-SQL-Wechat.md","excerpt":"","autoDesc":true}');export{k as comp,x as data};
