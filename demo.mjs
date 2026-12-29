import { icon } from './icons.mjs';
const words = {
  ru:{
    nav:'Демо', heading:'Сайт и CRM <span class="ink">в действии</span>',
    text:'Выберите услугу и время в демоверсии барбершопа. В CRM появится карточка записи, и вы сможете подтвердить её от лица администратора.',
    note:'Это пример. Запись никуда не отправляется.',
    ask:'Обсудить интеграцию',shop:'Сайт барбершопа',crm:'CRM администратора',
    work:'Услуга',time:'Время', options:['Стрижка','Оформление бороды','Стрижка и борода'],
    send:'Создать запись',pending:'Ждём подтверждения',confirmed:'Запись подтверждена',
    empty:'Пока нет заявок',help:'Создайте запись на сайте барбершопа, чтобы увидеть её здесь.',
    created:'Новая заявка',ok:'Подтвердить запись',again:'Повторить демо',success:'Подтверждено',source:'Источник — сайт'
  },
  kk:{
    nav:'Демо',heading:'Сайт пен CRM <span class="ink">қалай жұмыс істейді?</span>',
    text:'Барбершоптың демо нұсқасында қызмет пен уақытты таңдаңыз. Жазба CRM жүйесінде пайда болады. Оны әкімші ретінде растап көріңіз.',
    note:'Бұл мысал. Жазба ешқайда жіберілмейді.',
    ask:'Интеграцияны талқылау',shop:'Барбершоп сайты',crm:'Әкімшінің CRM жүйесі',
    work:'Қызмет',time:'Уақыт',options:['Шаш қию','Сақалды сәндеу','Шаш пен сақал қию'],
    send:'Жазылу',pending:'Растауды күтеміз',confirmed:'Жазылу расталды',
    empty:'Әзірге өтінім жоқ',help:'Жазбаны осында көру үшін барбершоп сайты арқылы жазылыңыз.',
    created:'Жаңа өтінім',ok:'Жазбаны растау',again:'Демоны қайталау',success:'Расталды',source:'Өтінім көзі — сайт'
  }
};
export const demoNav=lang=>words[lang].nav;
export const demo=lang=>{
  const t=words[lang];
  return `<section class="section demo" id="demo" aria-labelledby="demo-heading" data-phase="start">
    <div class="wrap demo-layout">
      <div class="demo-copy">
        <h2 id="demo-heading">${t.heading}</h2>
        <p>${t.text}</p>
        <small>${t.note}</small>
        <button class="btn secondary" type="button" data-service="crm" aria-haspopup="dialog">${icon('workflow')}${t.ask}</button>
      </div>
      <div class="sim">
        <div class="source-app">
          <h3>${icon('globe')}${t.shop}</h3>
          <div id="demo-fields">
            <label for="demo-product">${t.work}</label>
            <div class="select-wrap">
              <select id="demo-product">${t.options.map(v=>`<option>${v}</option>`).join('')}</select>${icon('down')}
            </div>
            <fieldset><legend>${t.time}</legend><div class="times">${['12:00','15:00','18:00'].map((v,i)=>`<label><input type="radio" name="slot" value="${v}" ${i===0?'checked':''}><span>${v}</span></label>`).join('')}</div></fieldset>
            <button class="test-btn" id="make-booking" type="button">${t.send}</button>
          </div>
          <div class="book-result" hidden>
            ${icon('clock')}${icon('done')}
            <strong class="wait">${t.pending}</strong>
            <strong class="accepted">${t.confirmed}</strong>
            <span class="receipt"></span>
            <button class="repeat" type="button">${t.again}</button>
          </div>
        </div>
        <div class="transfer" aria-hidden="true">${icon('workflow')}</div>
        <div class="crm-app" aria-live="polite" aria-atomic="true">
          <h3>${icon('grid')}${t.crm}</h3>
          <div class="empty">
            <svg width="56" height="56" viewBox="0 0 56 56" role="presentation" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">
              <rect x="12" y="8" width="32" height="28" rx="5" fill="#141f45"/><path d="M20 16h16M20 22h9"/>
              <path d="M12 20 5 32v10a5 5 0 0 0 5 5h36a5 5 0 0 0 5-5V32l-7-12"/><path d="M5 32h15l4 6h8l4-6h15"/>
            </svg>
            <strong>${t.empty}</strong><p>${t.help}</p>
          </div>
          <div class="deal" hidden>
            <p class="deal-status"><span class="wait">${t.created}</span><span class="accepted">${t.success}</span></p>
            <h4></h4><p class="when">${icon('clock')}<span></span></p>
            <small>${t.source}</small>
            <button class="test-btn wait" id="approve-booking" type="button">${t.ok}</button>
            <div class="accepted check-ok">${icon('done')}${t.confirmed}</div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
};
