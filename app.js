'use strict';

// Compose locally. Only the final, user-initiated link opens WhatsApp.
function prepareLink(config, service, tasks, description) {
  const parts = [config.priceMessage];
  if (service) parts.push(config.service + ' — ' + service);
  if (tasks.length) parts.push(tasks.map(t => '• ' + t).join('\n'));
  if (description.trim()) parts.push(config.comment + ' — ' + description.trim());
  return 'https://wa.me/' + config.number + '?text=' + encodeURIComponent(parts.join('\n'));
}

function init() {
  const one = (selector, root=document) => root.querySelector(selector);
  const many = (selector, root=document) => Array.from(root.querySelectorAll(selector));
  const config = JSON.parse(one('#config').textContent);
  const lang = one('.language');
  const menuButton = one('.burger');
  const menu = one('.mobile-nav');
  const dialog = one('#service-dialog');
  const detailForm = one('#service-form');
  const topic = one('#topic');
  const brief = one('#brief');
  const extra = one('#extra');
  const hint = brief.placeholder;
  const drafts = new Map();
  let current = null;

  function showMenu(isOpen) {
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? config.close : config.menu);
    menu.hidden = !isOpen;
    if (isOpen) lang.open = false;
  }
  menuButton.addEventListener('click', () => showMenu(menu.hidden));
  document.addEventListener('click', event => {
    if (!lang.contains(event.target)) lang.open = false;
    if (!menuButton.contains(event.target) && !menu.hidden) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (lang.open) {
      lang.open = false;
      one('summary',lang).focus();
    } else if (!menu.hidden) {
      showMenu(false);
      menuButton.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!lang.contains(event.target)) lang.open = false;
    if (!menu.hidden && !menu.contains(event.target) && !menuButton.contains(event.target)) showMenu(false);
  });
  matchMedia('(min-width:931px)').addEventListener('change', () => showMenu(false));
  lang.addEventListener('toggle', () => {
    if (!lang.open) return;
    const sections = many('main section[id]').filter(s => s.getBoundingClientRect().top <= innerHeight * .42);
    const target = many('main section[id]').find(s => location.hash === '#' + s.id && s.getBoundingClientRect().top < innerHeight * .75 && s.getBoundingClientRect().bottom > innerHeight * .45);
    const section = target || sections.at(-1);
    many('a',lang).forEach(link => link.hash = section?.id || '');
  });

  const filterButtons = many('[data-category-filter]');
  const cards = many('.service');
  for (const button of filterButtons) {
    button.addEventListener('click', () => {
      const category = button.dataset.categoryFilter;
      filterButtons.forEach(item => item.setAttribute('aria-pressed',String(button === item)));
      cards.forEach(item => {
        const type = item.dataset.category;
        const show = category === 'all' || type === 'both' || type === category;
        item.hidden = !show;
      });
    });
  }

  const checks = one('.checks');
  const selected = () => many('input:checked', checks).map(i=>i.value);
  function viewService(key) {
    const item = config.items[key];
    if (!item) return;
    current = key;
    const draft = drafts.get(key) || {text:'', selected:[]};
    one('#dialog-title').textContent = item.name;
    one('#dialog-info').textContent = item.detail;
    one('#dialog-art').src = (document.documentElement.lang === 'ru' ? './assets/' : '../assets/') + key + '.webp';
    extra.placeholder = item.hint;
    extra.value = draft.text;
    checks.replaceChildren(...item.options.map(option => {
      const label = document.createElement('label');
      const box = document.createElement('input');
      const title = document.createElement('span');
      box.type = 'checkbox';
      box.value = option;
      box.checked = draft.selected.includes(option);
      title.textContent = option;
      label.append(box,title);
      return label;
    }));
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  many('[data-service]').forEach(item => item.addEventListener('click', () => viewService(item.dataset.service)));
  one('.close',dialog).addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (current) drafts.set(current, {text:extra.value, selected:selected()});
    current = null;
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const b = dialog.getBoundingClientRect();
    if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) dialog.close();
  });

  topic.addEventListener('change', () => {
    brief.placeholder = config.items[topic.value]?.hint || hint;
  });
  for (const form of [one('#request'),detailForm]) {
    const error = one('.error', form);
    const field = one('textarea',form);
    const clear = () => {
      error.hidden = true;
      field.removeAttribute('aria-invalid');
    };
    form.addEventListener('input', clear);
    form.addEventListener('change', clear);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const popup = form === detailForm;
      const key = popup ? current : topic.value;
      const item = config.items[key];
      if (!item && !field.value.trim()) {
        error.hidden = false;
        field.setAttribute('aria-invalid','true');
        field.focus();
        return;
      }
      clear();
      const url = prepareLink(config,item?.name || '',popup ? selected() : [],field.value);
      window.open('https://allrise.cheerythrush5.chatgpt.site/' + (document.documentElement.lang === 'kk' ? 'kk/' : '') + '#contacts','_blank','noopener,noreferrer');
    });
  }

  const model = one('.model');
  const stage = one('.stage');
  const pause = one('.motion');
  const movable = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)');
  const reset = () => {
    stage.style.removeProperty('--rx');
    stage.style.removeProperty('--ry');
  };
  pause.addEventListener('click',() => {
    const stopped = document.body.classList.toggle('paused');
    pause.title = config.motion[Number(stopped)];
    pause.setAttribute('aria-label',pause.title);
    reset();
  });
  model.addEventListener('pointermove',event=>{
    if (!movable.matches || document.body.classList.contains('paused') || dialog.open) return;
    const box = model.getBoundingClientRect();
    stage.style.setProperty('--ry', ((event.clientX - box.left) / box.width - .5) * 5 + 'deg');
    stage.style.setProperty('--rx', -((event.clientY - box.top) / box.height - .5) * 4 + 'deg');
  }, {passive:true});
  model.addEventListener('pointerleave',reset);
  movable.addEventListener('change',reset);
  one('#year').textContent = new Date().getFullYear();
}
if (typeof document !== 'undefined') init();
if (typeof module !== 'undefined') module.exports = { prepareLink };

function initExample() {
  const example = document.querySelector('#demo');
  const part = s => example.querySelector(s);
  const fieldset = part('#demo-fields');
  const product = part('#demo-product');
  const empty = part('.empty');
  const booking = part('.book-result');
  const deal = part('.deal');
  const repeat = part('.repeat');
  const approve = part('#approve-booking');

  function changeView(phase) {
    example.dataset.phase = phase;
    const ready = phase === 'start';
    fieldset.hidden = empty.hidden = !ready;
    deal.hidden = booking.hidden = ready;
  }

  part('#make-booking').addEventListener('click', () => {
    const time = part('input[name="slot"]:checked').value;
    part('.receipt').textContent = product.value + ' · ' + time;
    part('.deal h4').textContent = product.value;
    part('.when span').textContent = time;
    changeView('sent');
    approve.focus({ preventScroll:true });
    if (approve.getBoundingClientRect().bottom > innerHeight) {
      approve.scrollIntoView({block:'center'});
    }
  });
  approve.addEventListener('click', () => {
    changeView('confirmed');
    repeat.focus({preventScroll:true});
  });
  repeat.addEventListener('click', () => {
    changeView('start');
    product.focus({preventScroll:true});
    if (product.getBoundingClientRect().top < 95) {
      example.querySelector('.sim').scrollIntoView({block:'start'});
    }
  });
}
if (typeof document !== 'undefined') initExample();
