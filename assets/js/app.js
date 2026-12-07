(() => {
  'use strict';
  const script = document.currentScript;
  const siteBase = new URL('../../', script.src);
  const base = siteBase.href.endsWith('/') ? siteBase.href : `${siteBase.href}/`;
  const config = window.HARDVPN_CONFIG || {};
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
  const platformArtwork = {
    android: ['google-play.svg', 'Google Play icon for Android downloads'],
    windows: ['windows.svg', 'Four-color Windows icon'],
    ios: ['apple.svg', 'Apple logo'],
    macos: ['finder.svg', 'Finder-style macOS icon']
  };
  const languageFlags = {
    en: '<svg viewBox="0 0 24 16" aria-hidden="true"><path fill="#012169" d="M0 0h24v16H0z"/><path stroke="#fff" stroke-width="4" d="m0 0 24 16M24 0 0 16"/><path stroke="#c8102e" stroke-width="1.5" d="m0 0 24 16M24 0 0 16"/><path stroke="#fff" stroke-width="6" d="M12 0v16M0 8h24"/><path stroke="#c8102e" stroke-width="3" d="M12 0v16M0 8h24"/></svg>',
    fa: `<img src="${base}assets/images/iran-lion-sun-flag.svg" alt="">`
  };

  const translations = {
    en: {
      navHome:'Home', navDownload:'Download', navSupport:'Support Us', navCommunity:'Community Network', languageLabel:'Language', signIn:'Sign In', signUp:'Sign Up',
      heroEyebrow:'A community-powered freedom project', heroTitle:'Freedom to Connect.', heroTitleMobile:'Freedom to Connect.', heroCopy:"A resilient, community-minded connection project built around a simple idea: an open internet should be within everyone's reach.", heroCopyMobile:"A resilient, community-minded connection project built around a simple idea: an open internet should be within everyone's reach.", downloadNow:'Explore downloads', supportUs:'Support Us', heroNote:'Built for people. Sustained by community.', heroFootLeft:'Privacy-minded by design', heroFootCenter:'No borders. No barriers.', heroFootRight:'Made for a more open internet',
      introKicker:'OUR PURPOSE', introTitle:'The internet belongs<br>to <em>everyone.</em>', introTitleMobile:'Open internet.<br>For everyone.', introCopy:'HardVpn is an independent community project exploring accessible ways to stay connected. We believe technology can help people reach information, communicate freely, and support one another.', introCopyMobile:'Independent by design. Built with community.', learnCommunity:'Discover the community network',
      downloadKicker:'GET CONNECTED', downloadTitle:'Find your way in.', downloadCopy:'Choose your platform to explore the current download information.', downloadCopyMobile:'Pick your device.', viewDetails:'View platform details', downloadPlaceholder:'Download destinations are being prepared. No unofficial links are provided.',
      supportKicker:'COMMUNITY SUPPORTED', supportTitle:'Keep HardVpn Alive.<br><em>Support Internet Freedom.</em>', supportTitleMobile:'Keep the internet open.', supportCopy:'HardVpn is built for the community, and it can only keep moving with the community behind it. Your support helps sustain independent work and a more open internet.', supportCopyMobile:'Help sustain independent work and a stronger community network.', directSupport:'DIRECT SUPPORT', paypalTitle:'Support with PayPal', paypalCopy:'Make a contribution through our official PayPal page when it is available.', donatePaypal:'Donate with PayPal', placeholderLink:'Payment link placeholder — no payment is processed here.', cryptoSupport:'CRYPTO CONTRIBUTION', cryptoTitle:'Support with crypto', cryptoCopy:'Wallet details will be published here after they are verified.', btcNetwork:'Bitcoin network', ethNetwork:'Ethereum network', copy:'Copy', walletPlaceholder:'Placeholder addresses only. Always verify wallet details before sending.',
      communityKicker:'COMMUNITY NETWORK', communityTitle:'Bring your server.<br><em>Expand the network.</em>', communityTitleMobile:'Grow the network.', communityCopy:'Have a VPS and want to contribute? We welcome server owners interested in supporting a community-powered network. Contributions are voluntary, coordinated, and guided by documentation — no automated provisioning or unsafe install scripts.', communityCopyMobile:'Run a VPS? Help make a community-powered network stronger.', contribute:'Contribute a server', readDocs:'Read contribution notes', docsPlaceholder:'Documentation link placeholder — setup guidance is not published yet.',
      footerTag:'Freedom to connect, built together.', footerExplore:'EXPLORE', footerInfo:'INFORMATION', privacy:'Privacy Policy', terms:'Terms of Service', footerNote:'Independent by nature.<br>Open by intention.', copyright:'All rights reserved.', footerDomain:'hardvpn.net · A community project', comingKicker:'ON THE WAY', comingTitle:'Coming soon.', comingCopy:'Accounts are not available yet. HardVpn is currently focused on building the project in the open.', gotIt:'Got it',
      detailEyebrow:'PLATFORM DOWNLOAD', detailBack:'Back to all platforms', detailTitle:'HardVpn for {platform}', detailCopy:'The official {platform} download destination is not available yet. Check back here for a verified release and installation guidance.', detailStatus:'COMING SOON', detailButton:'Download for {platform}', detailUnavailable:'Official download link not configured yet.', detailSafe:'For your safety, only download HardVpn from links published on hardvpn.net.', pagePrivacy:'Privacy Policy', pageTerms:'Terms of Service', legalIntro:'This page is a starter policy for this community project and should be reviewed before the service launches.', legalHeadingOne:'What this website does', legalTextOne:'This static website provides project information and links. It does not create accounts, process payments, or operate a VPN service. Placeholder links and wallet addresses are not active.', legalHeadingTwo:'Data and privacy', legalTextTwo:'The website stores your language choice in your browser’s local storage. No analytics, tracking scripts, or external fonts are included in this static build. Your hosting provider may maintain standard server logs.', legalHeadingThree:'Contact and updates', legalTextThree:'Policies will be updated when project services are introduced. Do not send sensitive information through this informational website.', legalTermsOne:'Use of this website', legalTermsTextOne:'This website is informational. Any future software or network access will be subject to separate terms, documentation, and applicable law.', legalTermsTwo:'No service commitment', legalTermsTextTwo:'Downloads, payments, accounts, and community-server contribution processes are not active. Do not rely on placeholder links or send funds to placeholder addresses.', legalTermsThree:'Responsible participation', legalTermsTextThree:'Community participation must be voluntary, lawful, and follow published safety guidance. This site does not authorize access to systems you do not own or administer.', backHome:'Return to HardVpn', copied:'Copied to clipboard.', copyFailed:'Could not copy automatically. Please select and copy the address.', toastUnavailable:'This destination is not configured yet.',
      mobileType:'MOBILE', desktopType:'DESKTOP', mapCaption:'COMMUNITY / EVERYWHERE', platforms: { android:'Android', windows:'Windows', ios:'iOS', macos:'macOS' }
    },
    fa: {
      navHome:'خانه', navDownload:'دریافت', navSupport:'حمایت از ما', navCommunity:'شبکهٔ همگانی', languageLabel:'زبان', signIn:'ورود', signUp:'ثبت‌نام',
      heroEyebrow:'پروژه‌ای برای آزادی با پشتیبانی جامعه', heroTitle:'آزادی برای اتصال؛<br>حتی در سخت‌ترین شرایط.', heroTitleMobile:'آزادانه متصل بمانید.', heroCopy:'پروژه‌ای تاب‌آور و جامعه‌محور با یک باور ساده: اینترنت آزاد باید در دسترس همه باشد.', heroCopyMobile:'وی‌پی‌انی جامعه‌محور برای اینترنتی آزادتر.', downloadNow:'مشاهدهٔ دریافت‌ها', supportUs:'حمایت از ما', heroNote:'برای مردم ساخته شده؛ با جامعه پایدار می‌ماند.', heroFootLeft:'طراحی‌شده با توجه به حریم خصوصی', heroFootCenter:'بدون مرز. بدون مانع.', heroFootRight:'برای اینترنتی آزادتر',
      introKicker:'هدف ما', introTitle:'اینترنت به <em>همه</em><br>تعلق دارد.', introTitleMobile:'اینترنت آزاد<br>برای همه.', introCopy:'هاردوی‌پی‌ان پروژه‌ای مستقل و جامعه‌محور است که راه‌های دسترس‌پذیر برای متصل ماندن را بررسی می‌کند. باور داریم فناوری می‌تواند دسترسی به اطلاعات، ارتباط آزاد و پشتیبانی از یکدیگر را ممکن کند.', introCopyMobile:'مستقل در طراحی؛ ساخته‌شده با همراهی جامعه.', learnCommunity:'آشنایی با شبکهٔ همگانی',
      downloadKicker:'متصل شوید', downloadTitle:'راه خود را پیدا کنید.', downloadCopy:'برای مشاهدهٔ اطلاعات دریافت، سکوی خود را انتخاب کنید.', downloadCopyMobile:'دستگاه خود را انتخاب کنید.', viewDetails:'مشاهدهٔ جزئیات سکو', downloadPlaceholder:'نشانی‌های دریافت در حال آماده‌سازی هستند. پیوند تأییدنشده‌ای ارائه نمی‌شود.',
      supportKicker:'با پشتیبانی جامعه', supportTitle:'هاردوی‌پی‌ان را زنده نگه دارید.<br><em>از آزادی اینترنت حمایت کنید.</em>', supportTitleMobile:'اینترنت را آزاد نگه داریم.', supportCopy:'هاردوی‌پی‌ان برای جامعه ساخته شده و ادامهٔ راهش به پشتیبانی جامعه نیاز دارد. کمک شما از کار مستقل و اینترنتی آزادتر پشتیبانی می‌کند.', supportCopyMobile:'از کار مستقل و شبکهٔ همگانی پشتیبانی کنید.', directSupport:'حمایت مستقیم', paypalTitle:'حمایت با پی‌پال', paypalCopy:'پس از آماده‌شدن صفحهٔ رسمی پی‌پال، می‌توانید از آنجا کمک کنید.', donatePaypal:'کمک با پی‌پال', placeholderLink:'نشانی پرداخت نمونه است؛ در اینجا پرداختی انجام نمی‌شود.', cryptoSupport:'کمک رمزارزی', cryptoTitle:'حمایت با رمزارز', cryptoCopy:'جزئیات کیف پول پس از تأیید در اینجا منتشر خواهد شد.', btcNetwork:'شبکهٔ بیت‌کوین', ethNetwork:'شبکهٔ اتریوم', copy:'رونوشت', walletPlaceholder:'نشانی‌ها نمونه‌اند. پیش از هر پرداخت، اطلاعات کیف پول را بررسی کنید.',
      communityKicker:'شبکهٔ همگانی', communityTitle:'سرور خود را بیاورید.<br><em>شبکه را گسترش دهید.</em>', communityTitleMobile:'شبکه را گسترش دهیم.', communityCopy:'سرور مجازی دارید و مایل به همکاری هستید؟ از مدیران سرور که می‌خواهند از شبکه‌ای جامعه‌محور پشتیبانی کنند استقبال می‌کنیم. همکاری داوطلبانه و هماهنگ‌شده و بر پایهٔ مستندات خواهد بود؛ هیچ راه‌اندازی خودکار یا اسکریپت ناامن ریشه‌ای ارائه نمی‌شود.', communityCopyMobile:'سرور مجازی دارید؟ به تقویت شبکهٔ همگانی کمک کنید.', contribute:'مشارکت با سرور', readDocs:'خواندن راهنمای مشارکت', docsPlaceholder:'پیوند مستندات نمونه است؛ راهنمای راه‌اندازی هنوز منتشر نشده است.',
      footerTag:'آزادی اتصال، با همکاری یکدیگر.', footerExplore:'کاوش', footerInfo:'اطلاعات', privacy:'سیاست حریم خصوصی', terms:'شرایط استفاده', footerNote:'مستقل در ذات؛<br>آزاد در هدف.', copyright:'تمامی حقوق محفوظ است.', footerDomain:'hardvpn.net · پروژه‌ای جامعه‌محور', comingKicker:'به‌زودی', comingTitle:'به‌زودی.', comingCopy:'حساب کاربری هنوز فعال نیست. تمرکز هاردوی‌پی‌ان اکنون بر ساخت شفاف پروژه است.', gotIt:'متوجه شدم',
      detailEyebrow:'دریافت برای سکو', detailBack:'بازگشت به همهٔ سکوها', detailTitle:'هاردوی‌پی‌ان برای {platform}', detailCopy:'نشانی رسمی دریافت برای {platform} هنوز آماده نیست. برای دریافت نسخهٔ تأییدشده و راهنمای نصب دوباره مراجعه کنید.', detailStatus:'به‌زودی', detailButton:'دریافت برای {platform}', detailUnavailable:'پیوند رسمی دریافت هنوز تنظیم نشده است.', detailSafe:'برای امنیت خود، هاردوی‌پی‌ان را فقط از پیوندهای منتشرشده در hardvpn.net دریافت کنید.', pagePrivacy:'سیاست حریم خصوصی', pageTerms:'شرایط استفاده', legalIntro:'این صفحه پیش‌نویس اولیه‌ای برای پروژهٔ جامعه‌محور است و پیش از آغاز خدمات باید بازبینی شود.', legalHeadingOne:'این وب‌سایت چه می‌کند؟', legalTextOne:'این وب‌سایت ایستا اطلاعات پروژه و پیوندها را ارائه می‌کند. حساب کاربری نمی‌سازد، پرداخت پردازش نمی‌کند و سرویس وی‌پی‌ان اجرا نمی‌کند. پیوندها و نشانی‌های کیف پول نمونه و غیرفعال هستند.', legalHeadingTwo:'داده‌ها و حریم خصوصی', legalTextTwo:'زبان انتخابی شما در حافظهٔ محلی مرورگر ذخیره می‌شود. در این نسخهٔ ایستا ابزار تحلیل، ردیابی یا قلم بیرونی وجود ندارد. شرکت میزبانی ممکن است گزارش‌های استاندارد سرور را نگه دارد.', legalHeadingThree:'تماس و به‌روزرسانی', legalTextThree:'با معرفی خدمات پروژه، سیاست‌ها به‌روزرسانی می‌شوند. اطلاعات حساس را از طریق این وب‌سایت اطلاع‌رسانی ارسال نکنید.', legalTermsOne:'استفاده از وب‌سایت', legalTermsTextOne:'این وب‌سایت اطلاع‌رسانی است. هر نرم‌افزار یا دسترسی شبکه‌ای آینده تابع شرایط، مستندات و قوانین مربوط خواهد بود.', legalTermsTwo:'نبود تعهد ارائهٔ خدمات', legalTermsTextTwo:'دریافت فایل، پرداخت، حساب کاربری و روند مشارکت سرور هنوز فعال نیستند. به پیوندهای نمونه اعتماد نکنید و به نشانی‌های نمونه پول ارسال نکنید.', legalTermsThree:'مشارکت مسئولانه', legalTermsTextThree:'مشارکت جامعه باید داوطلبانه و قانونی باشد و از راهنمای ایمنی منتشرشده پیروی کند. این وب‌سایت مجوز دسترسی به سامانه‌هایی که مالک یا مدیرشان نیستید صادر نمی‌کند.', backHome:'بازگشت به هاردوی‌پی‌ان', copied:'در حافظه رونوشت شد.', copyFailed:'رونوشت خودکار ممکن نشد؛ لطفاً نشانی را انتخاب و رونوشت کنید.', toastUnavailable:'این مقصد هنوز تنظیم نشده است.',
      mobileType:'موبایل', desktopType:'رایانه', mapCaption:'جامعه / در همه‌جا', platforms: { android:'اندروید', windows:'ویندوز', ios:'آی‌اواس', macos:'مک‌اواس' }
    }
  };
  const getLang = () => localStorage.getItem('hardvpn-language') === 'fa' ? 'fa' : 'en';
  let lang = getLang();
  const tr = key => translations[lang][key] || translations.en[key] || key;
  const translateMarkup = (markup) => markup.replace(/\{platform\}/g, '');
  function setRouteLinks() {
    $$('[data-route]').forEach(link => {
      const route = link.dataset.route;
      const routes = { home:'', download:'#downloads', support:'#support', community:'#community', android:'download/android/', windows:'download/windows/', ios:'download/ios/', macos:'download/macos/', privacy:'privacy/', terms:'terms/' };
      if (route in routes) link.href = route.startsWith('#') ? `${base}${route}` : `${base}${routes[route]}`;
    });
    $$('[data-config-link]').forEach(link => {
      const url = link.dataset.configLink === 'paypal' ? config.paypal : config.docs;
      if (url) { link.href = url; link.classList.remove('is-placeholder'); }
      else { link.href = '#'; link.classList.add('is-placeholder'); }
    });
  }
  function createFloatingNavigation() {
    const original = $('.site-header');
    if (!original) return null;
    const floating = original.cloneNode(true);
    floating.classList.add('floating-header');
    floating.setAttribute('role', 'region');
    floating.setAttribute('aria-label', 'Floating navigation');
    floating.setAttribute('aria-hidden', 'true');
    floating.inert = true;
    const language = floating.querySelector('#language-select');
    const languageOptions = floating.querySelector('#language-options');
    if (language) {
      language.id = 'floating-language-select';
      language.setAttribute('aria-controls', 'floating-language-options');
    }
    if (languageOptions) languageOptions.id = 'floating-language-options';
    floating.querySelector('.button-outline')?.classList.add('floating-cta');
    document.body.appendChild(floating);
    return { original, floating };
  }
  const floatingNavigation = createFloatingNavigation();

  function renderSubpage() {
    const page = document.body.dataset.page;
    const main = $('#main-content');
    if (!main || page === 'home') return;
    if (['android','windows','ios','macos'].includes(page)) {
      const platform = translations[lang].platforms[page];
      main.innerHTML = `<section class="subpage-hero"><div class="section-kicker"><span>H / 0${['android','windows','ios','macos'].indexOf(page)+1}</span><span data-i18n="detailEyebrow">${tr('detailEyebrow')}</span></div><div class="detail-icon"><img class="detail-platform-icon" src="${base}assets/images/${platformArtwork[page][0]}" alt="${platformArtwork[page][1]}" width="80" height="80" loading="eager" decoding="async"></div><p class="detail-status">${tr('detailStatus')}</p><h1>${tr('detailTitle').replace('{platform}', platform)}</h1><p class="detail-description">${tr('detailCopy').replaceAll('{platform}', platform)}</p><a class="button button-primary detail-download" href="#"><span>${tr('detailButton').replace('{platform}', platform)}</span><span class="arrow">↗</span></a><p class="detail-safe">${tr('detailSafe')}</p><a class="inline-link" data-route="download" href="#"><span>${tr('detailBack')}</span><span>←</span></a></section>`;
      const url = config.downloads && config.downloads[page];
      const button = $('.detail-download');
      if (url) { button.href = url; button.target = '_blank'; button.rel = 'noopener'; }
      else button.addEventListener('click', e => { e.preventDefault(); showToast(tr('toastUnavailable')); });
    } else {
      const isPrivacy = page === 'privacy';
      const title = isPrivacy ? tr('pagePrivacy') : tr('pageTerms');
      const keys = isPrivacy ? [['legalHeadingOne','legalTextOne'],['legalHeadingTwo','legalTextTwo'],['legalHeadingThree','legalTextThree']] : [['legalTermsOne','legalTermsTextOne'],['legalTermsTwo','legalTermsTextTwo'],['legalTermsThree','legalTermsTextThree']];
      main.innerHTML = `<section class="legal-page"><div class="section-kicker"><span>H / INFO</span><span>${tr('footerInfo')}</span></div><h1>${title}</h1><p class="legal-intro">${tr('legalIntro')}</p>${keys.map(([heading,copy])=>`<article><h2>${tr(heading)}</h2><p>${tr(copy)}</p></article>`).join('')}<a class="inline-link" data-route="home" href="#"><span>${tr('backHome')}</span><span>↗</span></a></section>`;
    }
  }
  function applyLanguage(next) {
    lang = next === 'fa' ? 'fa' : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    localStorage.setItem('hardvpn-language', lang);
    const heroLogoFa = $('.hero-logo-mobile-fa');
    const heroLogoEn = $('.hero-logo-mobile-en');
    if (heroLogoFa) {
      heroLogoFa.hidden = lang !== 'fa';
      if (lang === 'fa' && !heroLogoFa.hasAttribute('src')) heroLogoFa.src = `${base}${heroLogoFa.dataset.src}`;
    }
    if (heroLogoEn) {
      heroLogoEn.hidden = lang !== 'en';
      if (lang === 'en' && !heroLogoEn.hasAttribute('src')) heroLogoEn.src = `${base}${heroLogoEn.dataset.src}`;
    }
    $$('.language-control').forEach(control => {
      const trigger = $('.language-trigger', control);
      const selectedName = $('.language-name', control);
      const selectedFlag = $('.language-current .language-flag', control);
      const options = $$('.language-option', control);
      if (!trigger) return;
      const label = lang === 'fa' ? 'زبان' : 'Language';
      trigger.setAttribute('aria-label', label);
      const current = options.find(option => option.dataset.language === lang);
      if (current) {
        if (selectedName) selectedName.textContent = lang === 'fa' ? 'فارسی' : 'English';
        if (selectedFlag) selectedFlag.innerHTML = languageFlags[lang];
      }
      options.forEach(option => {
        const selected = option.dataset.language === lang;
        option.setAttribute('aria-selected', String(selected));
        option.tabIndex = selected ? 0 : -1;
      });
      $('.language-menu', control)?.setAttribute('aria-label', label);
    });
    renderSubpage();
    $$('[data-i18n]').forEach(el => {
      const value = tr(el.dataset.i18n);
      if (value.includes('<')) el.innerHTML = value; else el.textContent = value;
    });
    setRouteLinks();
    $$('[data-wallet]').forEach(el => {
      const wallet = config.wallets && config.wallets[el.dataset.wallet];
      if (wallet) el.textContent = wallet;
    });
    const page = document.body.dataset.page;
    const titleByPage = lang === 'fa'
      ? { android:'اندروید', windows:'ویندوز', ios:'آی‌اواس', macos:'مک‌اواس', privacy:'حریم خصوصی', terms:'شرایط استفاده' }
      : { android:'Android', windows:'Windows', ios:'iOS', macos:'macOS', privacy:'Privacy', terms:'Terms' };
    document.title = page === 'home'
      ? (lang === 'fa' ? 'هاردوی‌پی‌ان — آزادی برای اتصال' : 'HardVpn — Freedom to Connect')
      : `${titleByPage[page] || page} — HardVpn`;
    $$('.menu-toggle').forEach(button => button.setAttribute('aria-label', lang === 'fa' ? 'باز کردن پیمایش' : 'Open navigation'));
    $$('.main-nav').forEach(nav => nav.setAttribute('aria-label', lang === 'fa' ? 'پیمایش اصلی' : 'Main navigation'));
    floatingNavigation?.floating.setAttribute('aria-label', lang === 'fa' ? 'پیمایش شناور' : 'Floating navigation');
    $$('.dialog-close').forEach(button => button.setAttribute('aria-label', lang === 'fa' ? 'بستن' : 'Close'));
    document.documentElement.classList.remove('language-pending');
  }
  let toastTimer;
  function showToast(message) { const toast = $('#toast'); if (!toast) return; toast.textContent = message; toast.classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600); }
  function setMenuState(header, open) {
    const button = $('.menu-toggle', header);
    const nav = $('.main-nav', header);
    if (!button || !nav) return;
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('nav-open', open);
    document.body.classList.toggle('menu-open', open);
  }
  function setFloatingVisibility(visible) {
    const floating = floatingNavigation?.floating;
    if (!floating || floating.classList.contains('is-visible') === visible) return;
    if (!visible) {
      const active = document.activeElement;
      setMenuState(floating, false);
      $$('.language-control', floating).forEach(control => closeLanguageControl(control));
      if (floating.contains(active)) {
        let originalControl;
        if (active.matches('.menu-toggle')) originalControl = $('.menu-toggle', floatingNavigation.original);
        else if (active.closest('.language-control')) originalControl = $('.language-trigger', floatingNavigation.original);
        else if (active.classList.contains('auth-trigger')) originalControl = $('.auth-trigger', floatingNavigation.original);
        else {
          const route = active.closest('[data-route]')?.dataset.route;
          if (route) originalControl = $$('[data-route]', floatingNavigation.original).find(link => link.dataset.route === route);
        }
        try { originalControl?.focus({ preventScroll: true }); } catch { originalControl?.focus(); }
      }
    }
    floating.classList.toggle('is-visible', visible);
    floating.setAttribute('aria-hidden', String(!visible));
    floating.inert = !visible;
  }
  function initFloatingNavigation() {
    if (!floatingNavigation) return;
    let framePending = false;
    const update = () => {
      if (framePending) return;
      framePending = true;
      window.requestAnimationFrame(() => {
        framePending = false;
        setFloatingVisibility(window.scrollY > 120);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }
  function closeLanguageControl(control, restoreFocus = false) {
    if (!control) return;
    const trigger = $('.language-trigger', control);
    const menu = $('.language-menu', control);
    if (!trigger || !menu) return;
    control.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    if (restoreFocus) trigger.focus({ preventScroll: true });
  }
  function openLanguageControl(control, focusSelected = false) {
    if (!control) return;
    const trigger = $('.language-trigger', control);
    const menu = $('.language-menu', control);
    if (!trigger || !menu) return;
    control.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-hidden', 'false');
    const deferredIranFlag = $('.language-option[data-language="fa"] img[data-src]', control);
    if (deferredIranFlag) {
      deferredIranFlag.src = deferredIranFlag.dataset.src;
      deferredIranFlag.removeAttribute('data-src');
    }
    if (focusSelected) ($('.language-option[aria-selected="true"]', control) || $('.language-option', control))?.focus();
  }
  function wireInteractions() {
    $$('.language-control').forEach(control => {
      const trigger = $('.language-trigger', control);
      const menu = $('.language-menu', control);
      let closeTimer;
      const options = $$('.language-option', control);
      const desktopHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      trigger?.addEventListener('click', () => {
        clearTimeout(closeTimer);
        if (trigger.getAttribute('aria-expanded') === 'true') closeLanguageControl(control);
        else openLanguageControl(control);
      });
      control.addEventListener('pointerenter', event => {
        if (desktopHover && event.pointerType === 'mouse') {
          clearTimeout(closeTimer);
          openLanguageControl(control);
        }
      });
      control.addEventListener('pointerleave', event => {
        if (desktopHover && event.pointerType === 'mouse') {
          closeTimer = setTimeout(() => {
            if (!control.contains(document.activeElement)) closeLanguageControl(control);
          }, 160);
        }
      });
      options.forEach(option => {
        option.addEventListener('click', () => {
          applyLanguage(option.dataset.language);
          closeLanguageControl(control);
          trigger?.focus({ preventScroll: true });
        });
        option.addEventListener('keydown', event => {
          const index = options.indexOf(option);
          let nextIndex = null;
          if (event.key === 'ArrowDown') nextIndex = (index + 1) % options.length;
          if (event.key === 'ArrowUp') nextIndex = (index - 1 + options.length) % options.length;
          if (event.key === 'Home') nextIndex = 0;
          if (event.key === 'End') nextIndex = options.length - 1;
          if (nextIndex !== null) {
            event.preventDefault();
            options[nextIndex].focus();
          } else if (event.key === 'Escape') {
            event.preventDefault();
            closeLanguageControl(control, true);
          } else if (event.key === 'Tab') {
            setTimeout(() => {
              if (!control.contains(document.activeElement)) closeLanguageControl(control);
            }, 0);
          }
        });
      });
      trigger?.addEventListener('keydown', event => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          openLanguageControl(control, true);
        } else if (event.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') {
          event.preventDefault();
          closeLanguageControl(control, true);
        }
      });
      menu?.addEventListener('pointerenter', () => clearTimeout(closeTimer));
    });
    document.addEventListener('click', event => {
      $$('.language-control.is-open').forEach(control => {
        if (!control.contains(event.target)) closeLanguageControl(control);
      });
    });
    $$('.site-header').forEach(header => {
      $('.menu-toggle', header)?.addEventListener('click', () => {
        const open = $('.menu-toggle', header).getAttribute('aria-expanded') !== 'true';
        setMenuState(header, open);
      });
      $$('.main-nav a', header).forEach(link => link.addEventListener('click', () => setMenuState(header, false)));
    });
    const dialog = $('#coming-dialog');
    $$('.auth-trigger').forEach(button => button.addEventListener('click', () => dialog?.showModal()));
    $('.dialog-close')?.addEventListener('click', () => dialog?.close()); $('.dialog-ok')?.addEventListener('click', () => dialog?.close());
    dialog?.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    $$('[data-copy]').forEach(button => button.addEventListener('click', async () => {
      const value = config.wallets?.[button.dataset.copy] || $('[data-wallet="'+button.dataset.copy+'"]')?.textContent || '';
      try { await navigator.clipboard.writeText(value); showToast(tr('copied')); } catch { showToast(tr('copyFailed')); }
    }));
    document.addEventListener('click', e => {
      const placeholder = e.target.closest('.is-placeholder');
      if (placeholder) { e.preventDefault(); showToast(tr('toastUnavailable')); }
    });
    const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
    initFloatingNavigation();
  }
  wireInteractions();
  applyLanguage(lang);
})();
