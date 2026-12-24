/* World Open Fencing — public navigation only. No tournament data is read. */
(function () {
  'use strict';
  const origin = 'https://worldopenfencing.github.io';
  const support = 'https://www.buymeacoffee.com/openfencing';
  const contact = 'mailto:worldopenfencing@gmail.com';
  const labels = {
    en: ['Main website','Tournament Manager','Fencing Rules','Fencing Tools','Quick Pool','Data & privacy','Contact','Support the project'],
    ja: ['総合ホームページ','大会運営','ルール・審判ガイド','フェンシングツール','クイックプール','データとプライバシー','問い合わせ','開発を応援'],
    'zh-Hant': ['總網站首頁','賽事管理','擊劍規則','擊劍工具','快速分組賽','資料與隱私','聯絡我們','支持開發'],
    fr: ['Site principal','Gestion de tournois','Règles d’escrime','Outils d’escrime','Poule rapide','Données et confidentialité','Contact','Soutenir le projet'],
    es: ['Sitio web principal','Gestión de torneos','Reglas de esgrima','Herramientas','Poule rápida','Datos y privacidad','Contacto','Apoyar el proyecto']
  };
  const policies = {
    en: ['Data & privacy','Tournament Manager, Fencing Tools and Quick Pool are designed to store working data in the browser. Download backups where available. Clearing browser data may remove saved work.','Tournament Manager: optional QR/URL sharing publishes a copy of results online. The sharing expiry applies only to the online copy, not to local data or downloaded backups. See the detailed tournament data policy.','This navigation uses public links, does not read tournament data and does not create tracking identifiers. External links, including the donation service and official rules, are governed by their own services.'],
    ja: ['データとプライバシー','大会運営・ツール集・クイックプールの作業データは、端末のブラウザ内に保存する設計です。バックアップ機能がある場合はご利用ください。ブラウザのデータを消去すると保存内容が失われることがあります。','大会運営では、任意のQRコード・URL共有により結果のコピーをオンライン公開できます。公開期限が適用されるのはオンライン共有用データだけで、端末の保存データやバックアップには適用されません。詳細は大会運営のデータ方針をご覧ください。','共通ナビゲーションは公開リンクを使用し、大会データを読み取ったり追跡用識別子を生成したりしません。寄付サービスや公式規則などの外部リンクには、各サービスの方針が適用されます。'],
    'zh-Hant': ['資料與隱私','賽事管理、工具與快速分組賽的工作資料設計為儲存在瀏覽器內。若有備份功能，請下載備份。清除瀏覽器資料可能會刪除已儲存的內容。','賽事管理可選擇透過 QR 碼或網址公開賽果副本。公開期限只適用於線上副本，不影響裝置內的資料或已下載的備份。請參閱賽事資料政策。','共用導覽僅使用公開連結，不讀取賽事資料，也不建立追蹤識別碼。捐款服務、官方規則等外部連結適用各服務的政策。'],
    fr: ['Données et confidentialité','Les données de travail des outils, des poules rapides et de la gestion de tournois sont conçues pour être conservées dans le navigateur. Téléchargez les sauvegardes disponibles. Effacer les données du navigateur peut supprimer votre travail.','La gestion de tournois permet de publier une copie des résultats via un QR code ou une URL. L’expiration ne concerne que cette copie en ligne, pas les données locales ni les sauvegardes téléchargées. Consultez la politique détaillée.','La navigation commune utilise des liens publics, ne lit pas les données de tournois et ne crée pas d’identifiants de suivi. Les liens externes suivent les politiques de leurs services respectifs.'],
    es: ['Datos y privacidad','Los datos de trabajo de la gestión de torneos, las herramientas y las poules rápidas están diseñados para guardarse en el navegador. Descarga copias de seguridad cuando estén disponibles. Borrar los datos del navegador puede eliminar el trabajo guardado.','La gestión de torneos permite publicar voluntariamente una copia de los resultados mediante un código QR o una URL. La caducidad solo se aplica a la copia en línea, no a los datos locales ni a las copias descargadas. Consulta la política detallada.','La navegación común utiliza enlaces públicos, no lee datos de torneos ni crea identificadores de seguimiento. Los enlaces externos se rigen por las políticas de sus respectivos servicios.']
  };
  const keys = ['home','tournament','rules','tools','quick','privacy','contact','support'];
  function norm(value) {
    const s = (value || '').toLowerCase();
    if (s.startsWith('zh')) return 'zh-Hant';
    const base = s.split('-')[0];
    return Object.hasOwn(labels,base) ? base : 'en';
  }
  function urls(language) {
    const lang = norm(language), ftm = lang === 'zh-Hant' ? 'zh-TW' : lang;
    const tools = lang === 'ja' ? '' : (lang === 'zh-Hant' ? 'zh' : lang) + '/';
    const rules = lang === 'ja' ? '' : lang + '/';
    return {home: origin + '/?lang=' + lang, tournament: origin+'/fencing-tournament/?lang='+ftm,
      demo: origin+'/fencing-tournament/demo.html?lang='+ftm, rules:origin+'/rules/'+rules,
      tools:origin+'/tools/'+tools, quick:origin+'/quick-pool/?lang='+ftm,
      privacy:origin+'/?lang='+lang+'#privacy', tournamentPrivacy:origin+'/fencing-tournament/?lang='+ftm+'#privacy',
      contact,support};
  }
  const lang = () => norm(document.documentElement.lang);
  const current = () => {
    const path = location.pathname.split('/')[1];
    return ({'fencing-tournament':'tournament',rules:'rules',tools:'tools','quick-pool':'quick'})[path] || 'home';
  };
  function identify(a) {
    if(a.dataset.dest && Object.hasOwn(urls(lang()),a.dataset.dest)) return a.dataset.dest;
    if(a.dataset.wofDest) return a.dataset.wofDest;
    let u; try {u=new URL(a.href,location.href);} catch {return null;}
    if(u.href.startsWith(contact)) return 'contact';
    if(u.href === support) return 'support';
    if(u.origin !== origin || u.hash) return null;
    if(u.pathname === '/') return 'home';
    if(u.pathname === '/fencing-tournament/') return 'tournament';
    if(u.pathname === '/fencing-tournament/demo.html') return 'demo';
    if(/^\/rules\/(?:en\/|fr\/|es\/|zh-Hant\/)?$/.test(u.pathname)) return 'rules';
    if(/^\/tools\/(?:en\/|fr\/|es\/|zh\/)?$/.test(u.pathname)) return 'tools';
    if(u.pathname === '/quick-pool/') return 'quick';
    return null;
  }
  function apply() {
    const language=lang(), map=urls(language), words=labels[language], site=current();
    document.querySelectorAll('a[href]').forEach(a=>{
      const key=identify(a);
      if(!key || !map[key]) return;
      // Retain special feedback/bug mail subjects in existing pages.
      if(key==='contact' && a.href.includes('?')) return;
      a.href=map[key];
      if(a.classList.contains('wof-home-link')) {
        const span=a.querySelector('.wof-home-label');
        if(span) {span.textContent=words[0]; Object.keys(labels).forEach(k=>span.setAttribute('data-'+(k==='zh-Hant'?'zh-tw':k),labels[k][0]));}
      }
      if(a.classList.contains('main-home-link')) {const span=a.querySelector('span');if(span)span.textContent=words[0];a.setAttribute('aria-label',words[0]);}
      if(site==='rules' && key==='home' && a.closest('footer')) a.textContent=words[0];
    });
    const footer=document.querySelector('footer');
    if(footer && site!=='quick') {
      let nav=footer.querySelector('[data-wof-common]');
      if(!nav){nav=document.createElement('nav');nav.dataset.wofCommon='';nav.className='wof-common-nav';footer.append(nav);}
      nav.setAttribute('aria-label','World Open Fencing');
      nav.replaceChildren();
      const wanted=site==='home'?['privacy','contact']:['home','tournament','rules','tools','quick','privacy','contact'].filter(k=>k!==site);
      const existing=new Set([...document.querySelectorAll('a[href]')].filter(a=>!nav.contains(a)).map(identify));
      for(const key of wanted) {
        if(existing.has(key) && !['privacy','contact'].includes(key)) continue;
        if(key==='contact' && [...footer.querySelectorAll('a[href]')].some(a=>!nav.contains(a)&&identify(a)==='contact')) continue;
        const a=document.createElement('a');a.href=map[key];a.dataset.wofDest=key;a.textContent=words[keys.indexOf(key)];
        if(site==='quick'){a.target='_blank';a.rel='noopener noreferrer';}
        nav.append(a);
      }
    }
    const policy=document.getElementById('wof-policy');
    if(policy) {
      const p=policies[language];
      policy.querySelector('h2').textContent=p[0];
      policy.querySelectorAll('p').forEach((el,i)=>el.textContent=p[i+1]||'');
      const a=policy.querySelector('a');a.href=map.tournamentPrivacy;a.textContent=words[1]+' · '+words[5];
    }
  }
  function init() {
    const style=document.createElement('style');
    style.textContent='.wof-common-nav{width:100%;display:flex;flex-wrap:wrap;justify-content:center;gap:6px 16px;padding:12px 0;font-size:.875rem}.wof-common-nav a{color:inherit;text-decoration:underline;text-underline-offset:3px;padding:5px 0}.wof-common-nav a:focus-visible{outline:2px solid currentColor;outline-offset:3px}@media print{.wof-common-nav{display:none!important}}';
    document.head.append(style);
    apply();
    new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
  window.WorldOpenFencing=Object.freeze({norm,urls,labels});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
