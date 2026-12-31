// HTML of the public pages, written to match the approved design (solid colours, 8-px spacing, one lime button; IBM Plex Sans Arabic).
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICON = {'down': 'M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14', 'chat': 'M4 20l1.500-4A8 8 0 1 1 8.500 19z', 'mail': 'M3 6h18v12H3zM3 7l9 7 9-7', 'fwd': 'M15 5l-7 7 7 7'};
const ic = (k, s = 24) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24"><path d="${ICON[k]}"/></svg>`;
const mb = n => (n > 0 ? (n / 1048576).toFixed(n >= 104857600 ? 0 : 1) + ' MB' : '');
const num = n => Number(n || 0).toLocaleString('en-US');
const downloads = n => { const k = n % 100; return n === 1 ? 'تحميل واحد' : n === 2 ? 'تحميلان' : num(n) + ' ' + (k >= 3 && k <= 10 ? 'تحميلات' : k >= 11 ? 'تحميلاً' : 'تحميل'); };
const ltr = s => `<bdi dir="ltr">${esc(s)}</bdi>`;
const CSS = `
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:#F3F5EE;color:#171A13;font:400 15px/24px 'IBM Plex Sans Arabic',system-ui,sans-serif;overflow-x:hidden}
h1,h2,h3,p{margin:0}a{color:#3F6B12;text-decoration:none}svg{display:block;flex:none;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
a:focus-visible{outline:2px solid #3F6B12;outline-offset:4px;border-radius:8px}
.w{max-width:1120px;margin:0 auto;padding-left:24px;padding-right:24px}
.top{display:flex;align-items:center;justify-content:space-between;padding-top:16px;padding-bottom:16px}
.brand{display:flex;align-items:center;gap:8px;font-size:17px;font-weight:700;color:inherit;min-height:48px}.brand img{width:40px;height:40px}.all{font-weight:600;min-height:48px;display:flex;align-items:center}
.icon{width:96px;height:96px;border-radius:24px;object-fit:cover;display:block;flex:none;background:#E7ECDD}.icon.s{width:56px;height:56px;border-radius:14px}
.hero{padding-top:24px;padding-bottom:48px;display:grid;gap:48px}.main{display:flex;flex-direction:column;gap:24px;min-width:0}
.id{display:flex;flex-direction:column;gap:24px}.id p{display:none}h1{font-size:32px;line-height:40px;font-weight:700;overflow-wrap:anywhere}
.tag{font-size:17px;color:#586050;margin-top:-16px}.meta{font-size:13px;line-height:20px;color:#586050;text-align:center;margin-top:8px}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;min-height:56px;padding:0 24px;border-radius:16px;background:#B6EE4E;color:#171A13;font-size:17px;font-weight:600}.btn:hover{background:#A9E23C}.btn.off{background:#E7ECDD;color:#586050}
.pc{display:none;color:#586050}
.shots{display:flex;gap:16px;overflow-x:auto;margin:0 -24px;padding:0 24px;scroll-snap-type:x proximity;scroll-padding:24px;scrollbar-width:none;min-width:0}.shots::-webkit-scrollbar{display:none}
.shots img{height:382px;width:auto;max-width:80vw;object-fit:cover;border:1px solid #E0E5D7;border-radius:16px;flex:none;display:block;scroll-snap-align:start;background:#FFF}
.body{display:grid;gap:48px;padding-bottom:48px}.col{display:flex;flex-direction:column;gap:48px;min-width:0}
h2{font-size:20px;line-height:28px;font-weight:600;margin-bottom:8px}h3{font-size:17px;line-height:24px;font-weight:600;margin-bottom:4px}.m{color:#586050}.pre{white-space:pre-line;overflow-wrap:anywhere}
.feats{display:grid;gap:24px}ol{margin:0;padding:0;list-style:none}ol li{display:flex;align-items:center;gap:16px;min-height:64px;padding:8px 0}ol li+li{border-top:1px solid #E0E5D7}ol b{width:24px;font-size:20px;font-weight:700;color:#3F6B12;flex:none}
.lst{background:#FFF;border-radius:16px;padding:0 16px}.row{display:flex;align-items:center;gap:16px;min-height:80px;padding:8px 0;color:#171A13}.lst .row+.row{border-top:1px solid #E0E5D7}.row div{flex:1;min-width:0}.row b{display:block;font-size:17px;font-weight:600}.row span{display:block;font-size:13px;line-height:20px;color:#586050}.row svg{color:#586050}
.deep{background:#1F2A17;color:#FFF}.deep .m{color:#BCCBA8}.deep a{color:#FFF}
.hh{padding-top:32px;padding-bottom:40px}.hh p{font-size:17px;margin-top:8px}.apps{display:grid;gap:16px;padding-top:32px;padding-bottom:48px}.apps .row{background:#FFF;border-radius:16px;padding:16px;min-height:96px}
.ft{padding-top:32px;padding-bottom:32px}.ft a.c{display:flex;align-items:center;gap:16px;min-height:48px;font-weight:600;width:fit-content}.ft a.c svg{color:#BCCBA8}.ft p{margin:8px 0}.ft small{display:block;font-size:13px;color:#BCCBA8;margin-top:16px}
@media (min-width:900px){.top{padding-top:24px;padding-bottom:24px}.hero{grid-template-columns:minmax(0,480px) minmax(0,1fr);gap:80px;align-items:center;padding-top:48px;padding-bottom:80px}.hero.one{grid-template-columns:minmax(0,560px)}
.id{flex-direction:row;align-items:center}.id p{display:block;font-size:17px;color:#586050}.icon{width:112px;height:112px;border-radius:28px}h1{font-size:48px;line-height:56px}.tag{margin-top:0;font-size:20px;line-height:28px}.cta{width:320px}.meta{text-align:right}.pc{display:block}
.shots{margin:0;padding:0;scroll-padding:0}.body{grid-template-columns:repeat(2,minmax(0,1fr));gap:80px;padding-bottom:80px}.hh{padding-top:48px;padding-bottom:64px}.apps{grid-template-columns:repeat(2,minmax(0,1fr));padding-top:48px;padding-bottom:80px}}
`;
function shell({ title, desc, image, url, body }) {
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#1F2A17">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${esc(image)}"><meta name="twitter:card" content="summary">
<link rel="icon" href="/mascot.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap">
<style>${CSS}</style></head><body>${body}</body></html>`;
}
const brand = `<a class="brand" href="/"><img src="/mascot.png" alt=""><span dir="ltr">Ooz apps</span></a>`;
const top = `<header class="w top">${brand}<a class="all" href="/">كل التطبيقات</a></header>`;
const contact = (href, i, t) => `<a class="c" href="${href}">${ic(i, 20)}${ltr(t)}</a>`;
const foot = `<footer class="deep"><div class="w ft">${brand}<p class="m">برامج وتطبيقات لشغلك</p>${contact('https://wa.me/249912606138', 'chat', '+249 91 260 6138')}${contact('https://wa.me/201553483027', 'chat', '+20 155 348 3027')}${contact('mailto:ooz85@outlook.com', 'mail', 'ooz85@outlook.com')}<small>تصميم م. أسامة أبو الحسن</small></div></footer>`;
const iconOf = a => (a.icon_id ? `/img/${+a.icon_id}` : '/mascot.png');
const row = a => `<a class="row" href="/${esc(a.slug)}"><img class="icon s" src="${iconOf(a)}" alt=""><div><b><bdi>${esc(a.name)}</bdi></b>${a.version_name ? (a.tagline ? `<span>${esc(a.tagline)}</span>` : '') : '<span>قريباً</span>'}</div>${ic('fwd', 16)}</a>`;
const STEPS = {
  android: ['اضغط «تحميل» وانتظر حتى يكتمل الملف', 'افتح الملف من الإشعارات أو مجلد التنزيلات', 'إن طلب الهاتف، اسمح بالتثبيت من هذا المصدر ثم اضغط «تثبيت»'],
  windows: ['اضغط «تحميل» وانتظر حتى يكتمل الملف', 'افتح الملف من مجلد التنزيلات، وفك الضغط أولاً إن كان ZIP', 'إن ظهرت رسالة حماية ويندوز، اضغط «More info» ثم «Run anyway»'],
};
function app(a, others, origin) {
  const android = a.platform !== 'windows', has = !!a.version_name, os = android ? 'أندرويد' : 'ويندوز';
  const feats = (a.features || []).filter(f => f && f.t);
  const shots = (a.shots || []).map(id => `<img src="/img/${+id}" alt="لقطة شاشة من ${esc(a.name)}">`).join('');
  const price = a.price_label == null ? 'مجاني' : String(a.price_label).trim(), free = price === 'مجاني';
  const meta = [esc(price), has ? 'الإصدار ' + ltr(a.version_name) : '', has && a.size > 0 ? ltr(mb(+a.size)) : '', a.total > 0 ? downloads(+a.total) : ''].filter(Boolean).join('، ');
  const cta = has ? `<a class="btn" href="/d/${esc(a.slug)}" rel="nofollow">${ic('down')}<span>تحميل ${android ? 'لأندرويد' : 'لويندوز'}</span></a>` : '<span class="btn off">قريباً</span>';
  const left = [feats.length ? `<section class="feats">${feats.map(f => `<div><h3>${esc(f.t)}</h3>${f.d ? `<p class="m">${esc(f.d)}</p>` : ''}</div>`).join('')}</section>` : '',
    a.description ? `<section><h2>عن التطبيق</h2><p class="m pre">${esc(a.description)}</p></section>` : ''].join('');
  const steps = `<section><h2>طريقة التثبيت</h2><ol>${STEPS[android ? 'android' : 'windows'].map((s, i) => `<li><b>${i + 1}</b><span>${s}</span></li>`).join('')}</ol></section>`;
  const news = has && a.notes ? `<section><h2>ما الجديد</h2><p class="m pre">${esc(a.notes)}</p></section>` : '';
  const more = others.length ? `<section><h2>تطبيقات أخرى</h2><div class="lst">${others.slice(0, 6).map(row).join('')}</div></section>` : '';
  const body = `${top}<main><div class="w hero${shots ? '' : ' one'}"><div class="main"><div class="id"><img class="icon" src="${iconOf(a)}" alt=""><div><h1><bdi>${esc(a.name)}</bdi></h1><p>${os}</p></div></div>
${a.tagline ? `<p class="tag">${esc(a.tagline)}</p>` : ''}<div class="cta">${cta}${meta ? `<p class="meta">${meta}</p>` : ''}</div>${android && has ? '<p class="pc">على الكمبيوتر؟ افتح هذه الصفحة من هاتفك.</p>' : ''}</div>
${shots ? `<div class="shots" tabindex="0" aria-label="لقطات الشاشة">${shots}</div>` : ''}</div>
<div class="w body">${left ? `<div class="col">${left}</div><div class="col">${steps}${news}${more}</div>` : `<div class="col">${steps}${news}</div>${more ? `<div class="col">${more}</div>` : ''}`}</div></main>${foot}`;
  return shell({ title: a.name + (free ? ' | تحميل مجاني' : ' | تحميل'), desc: a.tagline || ('حمّل ' + a.name + (free ? ' مجاناً' : '') + ' من Ooz apps'), image: origin + iconOf(a), url: origin + '/' + a.slug, body });
}
const hero = (h, p) => `<div class="deep"><header class="w top">${brand}</header><div class="w hh"><h1>${h}</h1>${p ? `<p class="m">${p}</p>` : ''}</div></div>`;
const page = (h, p, apps, origin) => shell({ title: 'Ooz apps | برامج وتطبيقات لشغلك', desc: 'حمّل تطبيقات Ooz apps', image: origin + '/mascot.png', url: origin + '/', body: `${hero(h, p)}<main class="w apps">${apps.map(row).join('') || '<p class="m">قريباً</p>'}</main>${foot}` });
const home = (apps, origin) => page('برامج وتطبيقات لشغلك', 'للمدارس والمحلات والصيدليات وشركات الأدوية.', apps, origin);
const notFound = (apps, origin) => page('هذه الصفحة غير موجودة', 'اختر من تطبيقاتنا.', apps, origin);
const error = () => shell({ title: 'Ooz apps', desc: '', image: '/mascot.png', url: '/', body: `${hero('تعذّر فتح الصفحة', 'حاول مرة أخرى بعد قليل.')}${foot}` });
module.exports = { app, home, notFound, error, esc };
