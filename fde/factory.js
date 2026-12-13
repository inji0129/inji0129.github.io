// Local illustration only. No factory files, credentials or network requests.
(() => {
  const ko = document.documentElement.lang === 'ko';
  const flow = document.querySelector('.flow');
  const net = document.querySelector('.net');
  const fields = [...flow.querySelectorAll('[data-field]')];
  const baseline = Object.fromEntries(fields.map(el => [el.dataset.field, el.textContent]));
  const cases = {
    normal: {},
    conflict: ko ? {
      job: '공사 미지정', rev: 'B', rule: '번호 불일치', action: '자동 연결 보류',
      reason: '같은 폴더에 다른 공사 번호', view: '직원 확인 필요', result: '기존 카드 유지',
      access: '새 도면 연결 대기', note: '같은 폴더에 서로 다른 공사 번호가 있습니다. 임의로 연결하지 않고 담당자가 공사를 확인할 때까지 새 도면의 공사 칸을 비워 둡니다.'
    } : {
      job: 'Unassigned', rev: 'B', rule: 'Conflict', action: 'Auto-link paused',
      reason: 'Multiple jobs in one folder', view: 'Review needed', result: 'Card unchanged',
      access: 'Drawing awaiting review', note: 'The folder points to multiple jobs. The new drawing stays unassigned until someone confirms which job it belongs to.'
    },
    offline: ko ? {
      rev: 'A', rule: '전송 대기', action: '서버 연결 끊김', reason: '마지막 저장 위치 유지',
      view: '이전 버전 A', result: '마지막 동기화 기준', access: '새 버전과 원본 열람 대기',
      note: '공장 PC와 서버의 연결이 끊겼습니다. 직원은 서버에 남은 카드만 조회할 수 있습니다. 다시 연결해 보세요.'
    } : {
      rev: 'A', rule: 'Pending', action: 'PC offline', reason: 'Checkpoint retained',
      view: 'Revision A only', result: 'Last synced card', access: 'New data and originals offline',
      note: 'The factory PC is disconnected. Staff can still search the last synced card. Reconnect to resume the transfer.'
    },
    denied: ko ? {
      view: '열람 차단', result: '검색 결과 없음', access: '직접 링크와 미리보기도 차단',
      note: '서버가 카드를 갱신해도 이 직원에게는 공사 권한이 없습니다. 검색 목록에서 제외하고 직접 주소로 접근해도 문서 내용을 보여 주지 않습니다.'
    } : {
      view: 'Access denied', result: 'No search result', access: 'Direct links and previews blocked',
      note: 'The card updates on the server. An employee without access sees no result, and cannot open a preview or follow a direct link.'
    },
    resumed: ko ? {
      action: '기존 카드에 반영', reason: '마지막 저장 위치에서 재개',
      note: '다시 연결했습니다. 저장된 위치부터 이어서 처리해 새 카드를 추가하지 않고 기존 카드의 도면만 B로 갱신합니다.'
    } : {
      action: 'Update existing card', reason: 'Resumed from checkpoint',
      note: 'Reconnected. Sync resumes from the saved checkpoint and updates the drawing to revision B without creating another card.'
    }
  };

  // Replaying a sequence never changes the selected case.
  function play(panel) {
    panel.classList.remove('is-running');
    void panel.offsetWidth;
    panel.classList.add('is-running');
  }
  function choose(panel, options, set) {
    const group = panel.querySelector('.fx-switch');
    const buttons = [...group.children];
    group.hidden = false;
    buttons.forEach((button, i) => button.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(button === b)));
      set(options[i]);
      play(panel);
    }));
    const replay = panel.querySelector('.fx-replay');
    replay.hidden = false;
    replay.addEventListener('click', () => play(panel));
  }
  const recover = flow.querySelector('.recover');
  function showCase(key) {
    flow.dataset.case = key;
    recover.hidden = key !== 'offline';
    const values = {...baseline, ...cases[key]};
    fields.forEach(el => { el.textContent = values[el.dataset.field]; });
  }
  choose(flow, ['normal', 'conflict', 'offline', 'denied'], showCase);
  recover.addEventListener('click', () => {
    showCase('resumed');
    const normal = flow.querySelector('.fx-switch button');
    flow.querySelector('.fx-switch [aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    normal.setAttribute('aria-pressed', 'true');
    normal.focus({preventScroll:true});
    play(flow);
  });
  choose(net, ['sync', 'draft'], mode => { net.dataset.mode = mode; });

  // One mark per query, grouped by outcome. No individual query order is implied.
  const plot = document.querySelector('.dotplot');
  for (let i = 0; i < 109; i++) {
    const dot = document.createElement('i');
    dot.style.setProperty('--delay', (i * 7) + 'ms');
    plot.append(dot);
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        target.classList.add('is-running');
        observer.unobserve(target);
      }
    }, {threshold:.16});
    document.querySelectorAll('.fx-play').forEach(panel => observer.observe(panel));
  }
  const nav = document.querySelector('.case-index');
  const links = [...nav.children];
  const sections = links.map(a => document.querySelector(a.hash));
  let current = -1;
  function highlight() {
    const top = nav.offsetHeight + 65;
    let index = sections.reduce((active, el, i) => el.getBoundingClientRect().top < top ? i : active, 0);
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) index = links.length - 1;
    if (current === index) return;
    current = index;
    links.forEach((a, i) => i === index ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
  }
  window.addEventListener('scroll', highlight, {passive:true});
  window.addEventListener('resize', highlight);
  highlight();
})();
