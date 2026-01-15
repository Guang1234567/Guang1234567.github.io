import{_ as p}from"./plugin-vue_export-helper-DlAUqK2U.js";import{c as s,b as o,d as t,a,w as i,r as d,o as c,f as n}from"./app-CbWHiFeV.js";const h={},b={class:"table-of-contents"};function u(g,e){const r=d("router-link"),l=d("Toc");return c(),s("div",null,[e[7]||(e[7]=o('<blockquote><p>此文章不允许转载, 违者必究...</p></blockquote><blockquote><p>最近 <i class="fa fa-github fa-lg"></i> <a href="https://github.com/square/sqlbrite" target="_blank" rel="noopener noreferrer">square/sqlbrite</a> 出 <code>3.x</code> 版本. 该版本基于 google 官方的 <code>android.arch.persistence:db:1.0.0</code> 重写了 API.</p><p><code>android.arch.persistence:db:1.0.0</code> 是一套 <code>android api for sqlite</code>, 目的是提供一套规范化的接口来隐藏各个厂商的 <code>Sqlite实现</code> 的具体细节, 从而降低开发者在持久化层投入的成本.</p><p>下面我将要基于 <code>android.arch.persistence:db:1.0.0</code> 这个规范化的接口将 <a href="https://github.com/sqlcipher/android-database-sqlcipher" target="_blank" rel="noopener noreferrer">android-database-sqlcipher</a> 和 <a href="https://github.com/Tencent/wcdb" target="_blank" rel="noopener noreferrer">wcdb</a> 这两个拥有<code>加密</code> 特性的 <code>Sqlite实现</code> 集成到 <a href="https://github.com/square/sqlbrite" target="_blank" rel="noopener noreferrer">square/sqlbrite</a>.</p></blockquote><p><strong>目录:</strong></p><ul><li>content</li></ul><div class="language-html" data-highlighter="shiki" data-ext="html" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code class="language-html"><span class="line"><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;">&lt;!-- Markdown 目录语法 --&gt;</span></span></code></pre></div>',5)),t("nav",b,[t("ul",null,[t("li",null,[a(r,{to:"#github-项目"},{default:i(()=>[...e[0]||(e[0]=[n("Github 项目",-1)])]),_:1})]),t("li",null,[a(r,{to:"#如何集成"},{default:i(()=>[...e[1]||(e[1]=[n("如何集成?",-1)])]),_:1})]),t("li",null,[a(r,{to:"#集成-android-database-sqlcipher"},{default:i(()=>[...e[2]||(e[2]=[n("集成 android-database-sqlcipher",-1)])]),_:1}),t("ul",null,[t("li",null,[a(r,{to:"#step-1"},{default:i(()=>[...e[3]||(e[3]=[n("Step 1",-1)])]),_:1})]),t("li",null,[a(r,{to:"#step-2"},{default:i(()=>[...e[4]||(e[4]=[n("Step 2",-1)])]),_:1})]),t("li",null,[a(r,{to:"#step-3"},{default:i(()=>[...e[5]||(e[5]=[n("Step 3",-1)])]),_:1})])])]),t("li",null,[a(r,{to:"#集成-wcdb"},{default:i(()=>[...e[6]||(e[6]=[n("集成 wcdb",-1)])]),_:1})])])]),e[8]||(e[8]=o('<div class="language-html" data-highlighter="shiki" data-ext="html" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code class="language-html"><span class="line"><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;">&lt;!-- Vue 目录组件 --&gt;</span></span></code></pre></div>',1)),a(l),e[9]||(e[9]=o(`<h2 id="github-项目" tabindex="-1"><a class="header-anchor" href="#github-项目"><span>Github 项目</span></a></h2><p>[<a href="https://github.com/Guang1234567/sqlbrite" target="_blank" rel="noopener noreferrer">Guang1234567/sqlbrite</a>] <i class="fa fa-hand-o-left fa-lg"></i> 集成 <a href="https://github.com/sqlcipher/android-database-sqlcipher" target="_blank" rel="noopener noreferrer">android-database-sqlcipher</a> 和 <a href="https://github.com/Tencent/wcdb" target="_blank" rel="noopener noreferrer">wcdb</a> 后的项目.</p><p><strong>USAGE</strong></p><hr><pre class="line-numbers" data-start="1" data-line="88-97,100"><code class="language-java">

package com.example.sqlbrite.todo.db;

import android.app.Application;
import android.arch.persistence.db.SupportSQLiteOpenHelper;
import android.arch.persistence.db.SupportSQLiteOpenHelper.Configuration;
import android.arch.persistence.db.SupportSQLiteOpenHelper.Factory;
import android.arch.persistence.db.framework.FrameworkSQLiteOpenHelperFactory;
import android.arch.persistence.db.sqlcipher.SqlcipherSQLiteOpenHelperFactory;
import android.arch.persistence.db.wcdb.WcdbSQLiteOpenHelperFactory;

import com.squareup.sqlbrite3.BriteDatabase;
import com.squareup.sqlbrite3.SqlBrite;

import dagger.Module;
import dagger.Provides;
import io.reactivex.schedulers.Schedulers;

import javax.inject.Singleton;

import timber.log.Timber;

@Module
public final class DbModule {
    @Provides
    @Singleton
    SqlBrite provideSqlBrite() {
        return new SqlBrite.Builder()
                .logger(new SqlBrite.Logger() {
                    @Override
                    public void log(String message) {
                        Timber.tag(&quot;Database&quot;).v(message);
                    }
                })
                .build();
    }

    @Provides
    @Singleton
    BriteDatabase provideDatabase(SqlBrite sqlBrite, Application application) {

        // 1) android native sqlite, no cipher
        /*
        Configuration configuration = Configuration.builder(application)
            .name(&quot;todo.db&quot;)
            .callback(new DbCallback())
            .build();

        Factory factory = new FrameworkSQLiteOpenHelperFactory();
        SupportSQLiteOpenHelper helper = factory.create(configuration);

        BriteDatabase db = sqlBrite.wrapDatabaseHelper(helper, Schedulers.io());
        db.setLoggingEnabled(true);
        //*/


        // 2) SQLCipher is an SQLite extension that provides 256 bit AES encryption of database files.
        /*
        Configuration configuration_sqlcipher = Configuration.builder(application)
                .name(&quot;todo_sqlcipher.db&quot;)
                .callback(new DbCallback())
                .build();

        SqlcipherSQLiteOpenHelperFactory factory_sqlcipher = new SqlcipherSQLiteOpenHelperFactory();
        SupportSQLiteOpenHelper helper_sqlcipher = factory_sqlcipher.create(configuration_sqlcipher, &quot;Passsword_1234567&quot;);

        BriteDatabase db_sqlcipher = sqlBrite.wrapDatabaseHelper(helper_sqlcipher, Schedulers.io());
        db_sqlcipher.setLoggingEnabled(true);
        //*/


        // 3) wcdb base on SQLCipher, no cipher
        /*
        Configuration configuration_wcdb = Configuration.builder(application)
                .name(&quot;todo_wcdb.db&quot;)
                .callback(new DbCallback())
                .build();

        WcdbSQLiteOpenHelperFactory factory_wcdb = new WcdbSQLiteOpenHelperFactory();
        SupportSQLiteOpenHelper helper_wcdb = factory_wcdb.create(configuration_wcdb);

        BriteDatabase db_wcdb = sqlBrite.wrapDatabaseHelper(helper_wcdb, Schedulers.io());
        db_wcdb.setLoggingEnabled(true);
        //*/


        // 4) wcdb base on SQLCipher, has cipher
        ///*
        Configuration configuration_wcdb_cipher = Configuration.builder(application)
                .name(&quot;todo_wcdb_cipher.db&quot;)
                .callback(new DbCallback())
                .build();

        WcdbSQLiteOpenHelperFactory factory_wcdb_cipher = new WcdbSQLiteOpenHelperFactory();
        SupportSQLiteOpenHelper helper_wcdb_cipher = factory_wcdb_cipher.create(configuration_wcdb_cipher, &quot;Passsword_7654321&quot;);

        BriteDatabase db_wcdb_cipher = sqlBrite.wrapDatabaseHelper(helper_wcdb_cipher, Schedulers.io());
        db_wcdb_cipher.setLoggingEnabled(true);
        //*/

        return db_wcdb_cipher;
    }
}

</code></pre><h2 id="如何集成" tabindex="-1"><a class="header-anchor" href="#如何集成"><span>如何集成?</span></a></h2><p>参照 <code>android.arch.persistence:db-framework:1.0.0</code> 的源码（照葫芦画瓢...）</p><p><code>android.arch.persistence:db-framework:1.0.0</code> 是 google 基于 <code>android.arch.persistence:db:1.0.0</code> 这个规范化接口, 把 <code>package android.database.*</code> 这个包下的<code>Android 官方 sqlite 实现</code> 按照规范化接口进行封装的类库.</p><h2 id="集成-android-database-sqlcipher" tabindex="-1"><a class="header-anchor" href="#集成-android-database-sqlcipher"><span>集成 android-database-sqlcipher</span></a></h2><h3 id="step-1" tabindex="-1"><a class="header-anchor" href="#step-1"><span>Step 1</span></a></h3><p>在 Android Studio 新建 android library module, 接着把 <code>android.arch.persistence:db-framework:1.0.0</code> clone 一份.</p><h3 id="step-2" tabindex="-1"><a class="header-anchor" href="#step-2"><span>Step 2</span></a></h3><p>将包名 <code>android.database.</code> 替换成 <code>net.sqlcipher.database.</code></p><h3 id="step-3" tabindex="-1"><a class="header-anchor" href="#step-3"><span>Step 3</span></a></h3><p>处理不兼容的接口, 怎么处理? 抛个异常...(如下面代码的高亮行)</p><pre class="line-numbers" data-start="1" data-line="11"><code class="language-java">

package android.arch.persistence.db.sqlcipher;

public class SqlcipherSQLiteDatabase{

    // ...

    @Override
    @RequiresApi(api = Build.VERSION_CODES.JELLY_BEAN)
    public Cursor query(final SupportSQLiteQuery supportQuery,
                        CancellationSignal cancellationSignal) {
        throw new UnsupportedOperationException(); // &lt;-- android-database-sqlcipher 没有这个接口...
    }

    // ...
}

</code></pre><p class="tip-green"><i class="fa fa-flag fa-2x pull-left faa-float animated"></i>o(╯□╰)o<br>毕竟是两套接口, 厂商不想兼容你这也是没办法的事情呀! </p><h2 id="集成-wcdb" tabindex="-1"><a class="header-anchor" href="#集成-wcdb"><span>集成 wcdb</span></a></h2><p>跟 <a href="#%E9%9B%86%E6%88%90-android-database-sqlcipher"># 集成 android-database-sqlcipher</a> 差不多, 只不过包名要替换成 <code>com.tencent.wcdb.database.</code></p>`,19))])}const f=p(h,[["render",u]]),S=JSON.parse('{"path":"/code/android/advance-topic/2017-12-27-Integrate-Cipher-Into-SqlBrite.html","title":"Android Cipher SQLite API Based On SqlBrite","lang":"zh-CN","frontmatter":{"title":"Android Cipher SQLite API Based On SqlBrite","subtitle":"基于 SqlBrite 添加支持加密的 API","date":"2017-12-27T00:00:00.000Z","icon":"android","category":["Database","Sqlite","SqlBrite","Android","Rxjava","高级话题"],"tag":["Database","Sqlite","SqlBrite","Android","Rxjava"],"description":"此文章不允许转载, 违者必究... 最近 square/sqlbrite 出 3.x 版本. 该版本基于 google 官方的 android.arch.persistence:db:1.0.0 重写了 API. android.arch.persistence:db:1.0.0 是一套 android api for sqlite, 目的是提供一套规...","head":[["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"Article\\",\\"headline\\":\\"Android Cipher SQLite API Based On SqlBrite\\",\\"image\\":[\\"\\"],\\"datePublished\\":\\"2017-12-27T00:00:00.000Z\\",\\"dateModified\\":\\"2026-01-14T06:16:17.000Z\\",\\"author\\":[{\\"@type\\":\\"Person\\",\\"name\\":\\"Mr.Hope\\",\\"url\\":\\"https://mister-hope.com\\"}]}"],["meta",{"property":"og:url","content":"https://mister-hope.com/code/android/advance-topic/2017-12-27-Integrate-Cipher-Into-SqlBrite.html"}],["meta",{"property":"og:site_name","content":"Mr.Hope"}],["meta",{"property":"og:title","content":"Android Cipher SQLite API Based On SqlBrite"}],["meta",{"property":"og:description","content":"此文章不允许转载, 违者必究... 最近 square/sqlbrite 出 3.x 版本. 该版本基于 google 官方的 android.arch.persistence:db:1.0.0 重写了 API. android.arch.persistence:db:1.0.0 是一套 android api for sqlite, 目的是提供一套规..."}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:locale","content":"zh-CN"}],["meta",{"property":"og:updated_time","content":"2026-01-14T06:16:17.000Z"}],["meta",{"property":"article:tag","content":"Rxjava"}],["meta",{"property":"article:tag","content":"Android"}],["meta",{"property":"article:tag","content":"SqlBrite"}],["meta",{"property":"article:tag","content":"Sqlite"}],["meta",{"property":"article:tag","content":"Database"}],["meta",{"property":"article:published_time","content":"2017-12-27T00:00:00.000Z"}],["meta",{"property":"article:modified_time","content":"2026-01-14T06:16:17.000Z"}],["link",{"rel":"alternate","type":"application/atom+xml","href":"https://mister-hope.com/atom.xml","title":"Mr.Hope Atom Feed"}],["link",{"rel":"alternate","type":"application/json","href":"https://mister-hope.com/feed.json","title":"Mr.Hope JSON Feed"}],["link",{"rel":"alternate","type":"application/rss+xml","href":"https://mister-hope.com/rss.xml","title":"Mr.Hope RSS Feed"}]]},"git":{"createdTime":1768371377000,"updatedTime":1768371377000,"contributors":[{"name":"Your Name","username":"","email":"you@example.com","commits":1}]},"readingTime":{"minutes":2.47,"words":740},"filePathRelative":"code/android/advance-topic/2017-12-27-Integrate-Cipher-Into-SqlBrite.md","excerpt":"","autoDesc":true}');export{f as comp,S as data};
