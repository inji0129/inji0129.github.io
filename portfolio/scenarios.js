(() => {
  const root = document.querySelector('[data-scenario]');
  const ko = document.documentElement.lang === 'ko';
  const t = (k, e) => ko ? k : e;
  const buttons = [...root.querySelectorAll('.controls button')];
  const panel = root.querySelector('.panel');
  const count = n => ko ? n + '건' : String(n);
  let state = 'start';
  function display(values, note) {
    panel.classList.remove('update');
    values.forEach(([status, detail, tone], i) => {
      const card = panel.children[i];
      card.querySelector('b').textContent = status;
      card.querySelector('span').textContent = detail;
      card.dataset.tone = tone || 'ok';
    });
    root.querySelector('#note').textContent = note;
    void panel.offsetWidth;
    panel.classList.add('update');
  }
  function mcp(action) {
    const done = ['confirm','repeat'].includes(action);
    const denied = action === 'deny';
    const preview = action === 'preview' || done;
    state = action;
    buttons[1].hidden = !preview;
    buttons[1].textContent = done ? t('같은 확인 요청 반복','Repeat confirmation') : t('취소 확정','Confirm cancellation');
    buttons[1].dataset.action = done ? 'repeat' : 'confirm';
    const notes = {
      start:t('운영자가 토요일 복식 매치를 취소하려 합니다. 미리보기 단계에서는 매치 정보가 바뀌지 않습니다.','An operator wants to cancel Saturday doubles. Opening a preview does not change match data.'),
      preview:t('결제한 3명과 미결제 1명을 확인했습니다. 운영자가 확정하기 전까지 취소 작업은 등록되지 않습니다.','Three paid applicants and one unpaid applicant. The system waits for confirmation before it queues any work.'),
      confirm:t('확인한 매치에 대해 취소 작업을 한 번 등록했습니다. 결제사 환불은 이후에 처리됩니다.','One cancellation was queued for the reviewed match. Payment refunds are processed separately.'),
      repeat:t('확인 요청이 다시 도착해도 이 예시의 취소 작업 수는 1건입니다.','The repeated confirmation has not added another job. The count stays at one.'),
      deny:t('조회 전용 계정은 취소를 실행할 수 없습니다. 별도 요청을 가정한 예시입니다.','This independent scenario uses a read-only account. It cannot submit a cancellation.')
    };
    display([
      [denied?t('조회 전용','Read only'):t('수정 권한','Write access'),t('토요일 복식','Saturday doubles'),denied?'stop':'ok'],
      [preview?t('신청자 4명','4 applicants'):denied?t('실행 차단','Blocked'):t('확인 전','Not reviewed'),preview?t('결제 3명 · 미결제 1명','3 paid · 1 unpaid'):t('변경 없음','No changes'),preview?'ok':'muted'],
      [count(done?1:0),done?t('취소 작업 등록','Cancellation queued'):t('등록된 작업 없음','No job queued'),done?'ok':'muted']
    ],notes[action]);
  }
  function auth(action) {
    const closed = action === 'withdraw';
    const signout = action === 'logout';
    const blocked = t('갱신 거부','Refresh denied'), active = t('로그인 유지','Signed in');
    display(['App','Browser A','Browser B'].map((name,i) => [closed?blocked:signout&&i===1?t('로그아웃','Signed out'):active,
      i===2?t('호주 · 연결 계정','AU · Linked account'):t('미국 · 기존 계정','US · Original account'),closed||signout&&i===1?'stop':'ok']),
      closed?t('미국에서 탈퇴한 뒤 각 세션이 다음 토큰 갱신을 요청한 상황입니다. 호주에서도 공통 계정 상태를 확인합니다.','On the next refresh after account closure in the US, both regions check the shared account status and reject renewal.'):
      signout?t('브라우저 A의 세션만 종료됩니다. 앱과 브라우저 B에서는 계속 사용할 수 있습니다.','Only browser A signs out. The app and browser B keep their sessions.'):
      t('앱과 브라우저 두 곳에서 같은 계정을 사용합니다. 각 로그인 세션은 독립적입니다.','One account is signed in on the app and two browsers. Each session is independent.'));
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.action===action)));
  }
  const run = root.dataset.scenario === 'mcp' ? mcp : auth;
  buttons.forEach(b=>b.addEventListener('click',()=>run(b.dataset.action)));
  root.querySelector('.reset').addEventListener('click',()=>run('start'));
  run('start');
})();
