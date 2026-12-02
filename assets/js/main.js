/* =========================================================
   光影拾遗 · 交互脚本
   ========================================================= */
(function () {
  'use strict';

  const PHOTOS = [
    { id: 1, file: 'photo-01', title: '肉摊前的片刻', cat: '人文纪实', note: '清晨的市场里，刀起刀落之间，是生活最真实的重量。' },
    { id: 2, file: 'photo-02', title: '街头一隅的专注', cat: '人文纪实', note: '方寸摊位前，专注是最动人的表情。' },
    { id: 3, file: 'photo-03', title: '推着时光同行', cat: '人文纪实', note: '一辆旧单车，推着两代人的慢时光。' },
    { id: 4, file: 'photo-04', title: '被蓝染“藏”住的笑意', cat: '人文纪实', note: '蓝白之间，笑意被染成了温柔的颜色。' },
    { id: 5, file: 'photo-05', title: '金辉漫过书页', cat: '人文纪实', note: '落日把书页镀成金色，阅读也有了温度。' },
    { id: 6, file: 'photo-06', title: '草坪上的“修剪师”', cat: '人文纪实', note: '草木有灵，劳作的人让校园四季常青。' },
    { id: 17, file: 'photo-17', title: '乐园里的小欢喜', cat: '人文纪实', note: '阳光、草地和转动的车轮，快乐原来很简单。' },
    { id: 18, file: 'photo-18', title: '互动', cat: '人文纪实', note: '展台前的交谈，让静止的展品有了温度。' },
    { id: 21, file: 'photo-21', title: '在球的海洋撒欢', cat: '人文纪实', note: '成百上千种橙色，把童年装得满满当当。' },
    { id: 23, file: 'photo-23', title: '忙碌', cat: '人文纪实', note: '案头花开，忙碌的人把日子过成了春天。' },
    { id: 24, file: 'photo-24', title: '快乐存档', cat: '人文纪实', note: '按下快门的瞬间，也替他们存下了一份快乐。' },
    { id: 25, file: 'photo-25', title: '推着时光同行②', cat: '人文纪实', note: '车轮慢下来，陪伴就有了可以丈量的长度。' },
    { id: 30, file: 'photo-30', title: '涂色时光', cat: '人文纪实', note: '一支笔、一张纸，孩子把世界涂成喜欢的颜色。' },
    { id: 38, file: 'photo-38', title: '镜头后的她', cat: '人文纪实', note: '把镜头对准世界的人，也成了别人镜头里的风景。' },
    { id: 44, file: 'photo-44', title: '驻足', cat: '人文纪实', note: '他停下来张望，我停下来按下快门。' },

    { id: 7, file: 'photo-07', title: '光的折纸术', cat: '建筑几何', note: '光在墙面折叠，建筑有了纸的轻盈。' },
    { id: 8, file: 'photo-08', title: '桥・几何秩序', cat: '建筑几何', note: '桥是凝固的几何，也是城市的韵脚。' },
    { id: 9, file: 'photo-09', title: '窗裁半抹橙', cat: '建筑几何', note: '一扇窗，裁下黄昏最温柔的一抹橙。' },
    { id: 10, file: 'photo-10', title: '张謇纪念馆', cat: '建筑几何', note: '青砖灰瓦之间，读懂一座城的精神底色。' },
    { id: 11, file: 'photo-11', title: '青瓦映辉', cat: '建筑几何', note: '青瓦承光，飞檐把天空分成诗行。' },
    { id: 20, file: 'photo-20', title: '唐闸印记', cat: '建筑几何', note: '一抹中国红，是老街留给时间的印章。' },
    { id: 22, file: 'photo-22', title: '建筑的积木诗', cat: '建筑几何', note: '直线与色块搭起的房子，像一首立体的诗。' },
    { id: 26, file: 'photo-26', title: '明暗之间', cat: '建筑几何', note: '一束光切开黑暗，空间有了呼吸。' },
    { id: 27, file: 'photo-27', title: '桥亭印水', cat: '建筑几何', note: '亭子落在水里，风一吹就碎成波纹。' },
    { id: 29, file: 'photo-29', title: '海隅静防', cat: '建筑几何', note: '海边的旧防务，安静地守着一段往事。' },
    { id: 31, file: 'photo-31', title: '玻璃上的光雾', cat: '建筑几何', note: '光穿过玻璃，把空气照成了雾。' },
    { id: 32, file: 'photo-32', title: '石径旧韵', cat: '建筑几何', note: '石阶向上，旧时光在缝隙里生长。' },
    { id: 35, file: 'photo-35', title: '线与空的对话', cat: '建筑几何', note: '结构与天空互相留白，线条便有了旋律。' },
    { id: 39, file: 'photo-39', title: '镜湖观亭', cat: '建筑几何', note: '湖面像镜子，把亭子收进更安静的世界。' },
    { id: 42, file: 'photo-42', title: '零碳轨迹', cat: '建筑几何', note: '白色的曲面延伸，像城市写给未来的弧线。' },
    { id: 43, file: 'photo-43', title: '预设（阴影）', cat: '建筑几何', note: '把色彩收进阴影里，城市露出剪影的骨架。' },

    { id: 12, file: 'photo-12', title: '海天的蓝调', cat: '自然风物', note: '海与天共用一种蓝，风把云写进浪里。' },
    { id: 13, file: 'photo-13', title: '橘色归途', cat: '自然风物', note: '落日归山海，橘色是回家的方向。' },
    { id: 14, file: 'photo-14', title: '窥秋', cat: '自然风物', note: '从叶隙窥见秋天，季节有了具体的形状。' },
    { id: 15, file: 'photo-15', title: '苇间听韵', cat: '自然风物', note: '芦苇低语，风替它们翻动乐章。' },
    { id: 16, file: 'photo-16', title: '落叶栖沙', cat: '自然风物', note: '落叶停在沙上，像一句未说完的秋天。' },
    { id: 19, file: 'photo-19', title: '双生的天空', cat: '自然风物', note: '水面把天空复制了一遍，云有了两个故乡。' },
    { id: 28, file: 'photo-28', title: '汽隙间的光语', cat: '自然风物', note: '蒸汽升起的地方，光有了形状。' },
    { id: 33, file: 'photo-33', title: '月落枝头', cat: '自然风物', note: '月亮经过枝桠，像一句轻轻落下的注脚。' },
    { id: 34, file: 'photo-34', title: '枝上晴空', cat: '自然风物', note: '蓝天为纸，枝条写下一行瘦金体。' },
    { id: 36, file: 'photo-36', title: '苇影轻缠', cat: '自然风物', note: '风把芦苇吹成水面的笔触。' },
    { id: 37, file: 'photo-37', title: '蛛戏貔貅岩', cat: '自然风物', note: '岩石的纹理里，藏着一场微小的相遇。' },
    { id: 40, file: 'photo-40', title: '长焦大景深', cat: '自然风物', note: '长焦压缩了距离，让花枝与天空靠得更近。' },
    { id: 41, file: 'photo-41', title: '长焦小景深', cat: '自然风物', note: '焦外虚化成色块，焦点只留下一朵花。' }
  ];

  const state = {
    filter: '全部',
    pages: [],
    sheets: [],
    sheetIndex: 0,
    pageIndex: 0,
    busy: false,
    mode: '',
    lbList: [],
    lbIndex: 0
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const book = $('#book');
  const sheetsEl = $('#sheets');
  const mobileBook = $('#mobileBook');
  const bookStage = $('.book-stage');
  const bookCounter = $('#bookCounter');
  const bookBar = $('#bookBar');
  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');
  const filters = $('#bookFilters');
  const lightbox = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbTitle = $('#lbTitle');
  const lbNote = $('#lbNote');

  let flipTimer = null;
  let lbTouchStart = null;

  /* ---------------- Page markup ---------------- */
  function photoPage(photo, index) {
    return `
      <div class="page page-photo">
        <div class="p-top">
          <span class="p-cat">${photo.cat}</span>
          <span class="p-plate">PLATE ${String(photo.id).padStart(2, '0')}</span>
        </div>
        <figure class="p-frame" data-photo="${photo.id}" role="button" tabindex="0" aria-label="查看大图：${photo.title}">
          <img src="assets/photos/${photo.file}.jpg" alt="${photo.title}" loading="lazy" decoding="async">
          <span class="p-tape" aria-hidden="true"></span>
        </figure>
        <div class="p-caption">
          <h3>${photo.title}</h3>
          <p>${photo.note}</p>
          <div class="p-meta">
            <span>姚同学 / 摄</span>
            <button class="p-view" type="button" data-photo="${photo.id}">查看大图 ↗</button>
          </div>
        </div>
        <span class="p-folio">${String(index + 1).padStart(2, '0')}</span>
      </div>`;
  }

  function coverPage() {
    return `
      <div class="page page-cover">
        <div class="cover-circle" aria-hidden="true"></div>
        <div class="cover-circle-2" aria-hidden="true"></div>
        <div class="cover-label"><span>PHOTOGRAPHY PORTFOLIO</span><span>VOL. 01</span></div>
        <h2 class="cover-title">光影<br>拾遗</h2>
        <div class="cover-sub">A COLLECTION OF LIGHT &amp; MOMENTS<br>用镜头，收藏日常的光。</div>
        <figure class="cover-photo">
          <span class="tape" aria-hidden="true"></span>
          <img src="assets/photos/photo-11.jpg" alt="摄影作品：青瓦映辉">
        </figure>
        <div class="cover-bottom"><span>姚同学 · 摄影作品集</span><span>2024 — 2026</span></div>
      </div>`;
  }

  function introPage(count) {
    return `
      <div class="page page-intro">
        <div class="intro-kicker">PREFACE / 序</div>
        <h2 class="intro-title">镜头，是我与世界<br>打招呼的方式。</h2>
        <div class="intro-text">
          <p>从菜市场的清晨到海边的落日，从青瓦飞檐到芦苇深处，我把遇见的光影收进这本小小的画册。</p>
          <p>如果某一张照片让你停下脚步，那就是我们隔着画面，完成了一次安静的对话。</p>
        </div>
        <div class="intro-sign">—— 姚同学</div>
        <div class="intro-list">
          <div><b>01</b>市井与人群</div>
          <div><b>02</b>建筑与几何</div>
          <div><b>03</b>自然与风物</div>
          <div><b>04</b>${count} 组精选影像</div>
        </div>
      </div>`;
  }

  function quotePage() {
    return `
      <div class="page page-quote">
        <div class="quote-mark" aria-hidden="true">“</div>
        <p>光影会散，<br>但记录让瞬间有了归处。</p>
        <span>NOTES ON LIGHT</span>
      </div>`;
  }

  function endPage() {
    return `
      <div class="page page-end">
        <div class="end-mark">完</div>
        <h3>谢谢翻阅</h3>
        <p>光影会散场，但记录让瞬间有了归处。<br>下一次快门，希望与你一起按下。</p>
        <div class="end-contact">
          <span>156 9659 7808（微信同号）</span>
          <span>2039924556@qq.com</span>
        </div>
      </div>`;
  }

  function backPage() {
    return `
      <div class="page page-back">
        <div class="back-top"><span>光影拾遗 / PHOTO COLLECTION</span><span>VOL. 01</span></div>
        <div class="back-circle" aria-hidden="true"></div>
        <div class="back-circle-2" aria-hidden="true"></div>
        <div class="back-title"><small>THANK YOU FOR WATCHING</small>用镜头<br>收藏光。</div>
        <div class="back-note">姚同学 · 广播电视学<br>2026 · 南通</div>
      </div>`;
  }

  function pageHTML(page, index) {
    switch (page.type) {
      case 'cover': return coverPage();
      case 'intro': return introPage(page.count);
      case 'photo': return photoPage(page.photo, index);
      case 'quote': return quotePage();
      case 'end': return endPage();
      case 'back': return backPage();
      default: return '';
    }
  }

  function buildPages(photos) {
    const pages = [{ type: 'cover' }, { type: 'intro', count: photos.length }];
    photos.forEach((photo) => pages.push({ type: 'photo', photo }));
    pages.push({ type: 'end' }, { type: 'back' });
    if (pages.length % 2 !== 0) {
      pages.splice(pages.length - 1, 0, { type: 'quote' });
    }
    return pages;
  }

  function currentPhotos() {
    return state.filter === '全部'
      ? PHOTOS.slice()
      : PHOTOS.filter((p) => p.cat === state.filter);
  }

  /* ---------------- Book rendering ---------------- */
  function setBookFont() {
    if (state.mode === 'desktop') {
      const w = book.clientWidth;
      if (w) book.style.fontSize = Math.max(11, Math.min(17, w / 66)) + 'px';
    } else {
      const w = mobileBook.clientWidth;
      if (w) mobileBook.style.fontSize = Math.max(11, Math.min(17.5, w / 27)) + 'px';
    }
  }

  function renderDesktop() {
    clearTimeout(flipTimer);
    state.busy = false;
    sheetsEl.innerHTML = '';
    state.sheets = [];
    state.sheetIndex = 0;
    const total = state.pages.length / 2;

    for (let i = 0; i < total; i += 1) {
      const sheet = document.createElement('div');
      sheet.className = 'sheet';
      sheet.style.zIndex = String(total - i);
      const front = pageHTML(state.pages[i * 2], i * 2);
      const back = pageHTML(state.pages[i * 2 + 1], i * 2 + 1);
      sheet.innerHTML = `<div class="face face-front">${front}</div><div class="face face-back">${back}</div>`;
      sheetsEl.appendChild(sheet);
      state.sheets.push(sheet);
    }

    setBookFont();
    updateUI();
  }

  function renderMobile() {
    clearTimeout(flipTimer);
    state.busy = false;
    mobileBook.innerHTML = '';
    state.pageIndex = 0;

    state.pages.forEach((page, i) => {
      const el = document.createElement('div');
      el.className = 'm-page ' + (i === 0 ? 'current' : 'future');
      el.innerHTML = pageHTML(page, i);
      mobileBook.appendChild(el);
    });

    setBookFont();
    updateUI();
  }

  function renderBook() {
    if (state.mode === 'mobile') renderMobile();
    else renderDesktop();
  }

  function applyMode(force) {
    const mode = window.matchMedia('(max-width: 820px)').matches ? 'mobile' : 'desktop';
    if (!force && mode === state.mode) {
      setBookFont();
      return;
    }
    state.mode = mode;
    renderBook();
  }

  /* ---------------- Book navigation ---------------- */
  function updateUI() {
    if (!state.pages.length) return;

    let prevDisabled = false;
    let nextDisabled = false;

    if (state.mode === 'desktop') {
      const total = state.sheets.length;
      const step = state.sheetIndex;
      prevDisabled = step <= 0;
      nextDisabled = step >= total;
      if (step === 0) bookCounter.textContent = '封面';
      else if (step === total) bookCounter.textContent = '封底';
      else bookCounter.textContent = `跨页 ${String(step).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      bookBar.style.width = (total ? (step / total) * 100 : 0) + '%';
    } else {
      const total = state.pages.length;
      const step = state.pageIndex;
      prevDisabled = step <= 0;
      nextDisabled = step >= total - 1;
      bookCounter.textContent = `${String(step + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      bookBar.style.width = (total > 1 ? (step / (total - 1)) * 100 : 0) + '%';
    }

    prevBtn.disabled = prevDisabled;
    nextBtn.disabled = nextDisabled;
  }

  function flipNext() {
    if (state.busy || !state.pages.length) return;

    if (state.mode === 'mobile') {
      const next = state.pageIndex + 1;
      if (next >= state.pages.length) return;
      state.busy = true;
      const cur = mobileBook.children[state.pageIndex];
      const nxt = mobileBook.children[next];
      cur.style.zIndex = '4';
      cur.classList.remove('current');
      cur.classList.add('past');
      nxt.classList.remove('future');
      nxt.classList.add('current');
      state.pageIndex = next;
      updateUI();
      flipTimer = setTimeout(() => {
        cur.style.zIndex = '';
        state.busy = false;
      }, 860);
      return;
    }

    if (state.sheetIndex >= state.sheets.length) return;
    state.busy = true;
    const i = state.sheetIndex;
    const sheet = state.sheets[i];
    sheet.style.zIndex = String(state.sheets.length + 8);
    sheet.classList.add('flipped');
    state.sheetIndex += 1;
    updateUI();
    flipTimer = setTimeout(() => {
      sheet.style.zIndex = String(i + 1);
      state.busy = false;
      updateUI();
    }, 900);
  }

  function flipPrev() {
    if (state.busy || !state.pages.length) return;

    if (state.mode === 'mobile') {
      const prev = state.pageIndex - 1;
      if (prev < 0) return;
      state.busy = true;
      const cur = mobileBook.children[state.pageIndex];
      const pr = mobileBook.children[prev];
      pr.style.zIndex = '4';
      pr.classList.remove('past');
      pr.classList.add('current');
      cur.classList.remove('current');
      cur.classList.add('future');
      state.pageIndex = prev;
      updateUI();
      flipTimer = setTimeout(() => {
        pr.style.zIndex = '';
        state.busy = false;
      }, 860);
      return;
    }

    if (state.sheetIndex <= 0) return;
    state.busy = true;
    const i = state.sheetIndex - 1;
    const sheet = state.sheets[i];
    sheet.style.zIndex = String(state.sheets.length + 8);
    sheet.classList.remove('flipped');
    state.sheetIndex -= 1;
    updateUI();
    flipTimer = setTimeout(() => {
      sheet.style.zIndex = String(state.sheets.length - i);
      state.busy = false;
      updateUI();
    }, 900);
  }

  filterButtonsSetup();
  function filterButtonsSetup() {
    filters.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter');
      if (!btn) return;
      const filter = btn.dataset.filter;
      if (filter === state.filter) return;

      state.filter = filter;
      $$('.filter').forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      const photos = currentPhotos();
      state.pages = buildPages(photos);
      renderBook();
    });
  }

  prevBtn.addEventListener('click', flipPrev);
  nextBtn.addEventListener('click', flipNext);

  /* Swipe */
  function bindSwipe(el) {
    if (!el) return;
    el.addEventListener('touchstart', (event) => {
      if (event.touches.length === 1) lbTouchStart = event.touches[0].clientX;
    }, { passive: true });

    el.addEventListener('touchend', (event) => {
      if (lbTouchStart === null) return;
      const dx = event.changedTouches[0].clientX - lbTouchStart;
      lbTouchStart = null;
      if (Math.abs(dx) > 46) {
        if (dx < 0) flipNext();
        else flipPrev();
      }
    }, { passive: true });
  }
  bindSwipe(bookStage);

  /* ---------------- Lightbox ---------------- */
  function syncLightbox() {
    const photo = state.lbList[state.lbIndex];
    if (!photo) return;
    lbImg.src = `assets/photos/${photo.file}.jpg`;
    lbImg.alt = photo.title;
    lbTitle.textContent = photo.title;
    lbNote.textContent = `${photo.cat} · ${photo.note}`;
  }

  function openLightbox(id) {
    const list = currentPhotos();
    const index = list.findIndex((p) => p.id === id);
    if (index < 0) return;
    state.lbList = list;
    state.lbIndex = index;
    syncLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    $('#lbClose').focus({ preventScroll: true });
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function stepLightbox(dir) {
    if (!state.lbList.length) return;
    state.lbIndex = (state.lbIndex + dir + state.lbList.length) % state.lbList.length;
    syncLightbox();
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('.p-view, .p-frame');
    if (trigger) {
      const id = Number(trigger.dataset.photo);
      if (id) openLightbox(id);
      return;
    }
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    const lightboxOpen = lightbox.classList.contains('open');

    if (lightboxOpen) {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') stepLightbox(-1);
      if (event.key === 'ArrowRight') stepLightbox(1);
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      const frame = event.target.closest('.p-frame');
      if (frame) {
        event.preventDefault();
        openLightbox(Number(frame.dataset.photo));
      }
      return;
    }

    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (!bookInView()) return;
    event.preventDefault();
    if (event.key === 'ArrowRight') flipNext();
    else flipPrev();
  });

  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', () => stepLightbox(-1));
  $('#lbNext').addEventListener('click', () => stepLightbox(1));

  function bookInView() {
    const el = state.mode === 'desktop' ? book : mobileBook;
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    const mid = window.innerHeight / 2;
    return rect.top < mid && rect.bottom > mid;
  }

  /* ---------------- Header / nav ---------------- */
  function onScroll() {
    spySections();
  }

  const spySections = (function () {
    const links = $$('.icon-nav a');
    const sections = links
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);
    let ticking = false;

    function update() {
      ticking = false;
      const pos = window.scrollY + 170;
      let current = '';
      sections.forEach((section) => {
        if (section.offsetTop <= pos) current = section.id;
      });
      links.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    }

    return function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
  })();

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Reveal ---------------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---------------- Resize ---------------- */
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      applyMode(false);
      setBookFont();
    }, 140);
  });

  /* ---------------- Init ---------------- */
  state.pages = buildPages(PHOTOS);
  applyMode(true);
  setTimeout(setBookFont, 250);
})();
