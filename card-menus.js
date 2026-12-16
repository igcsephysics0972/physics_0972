/* Contextual card menus for course opening. Keeps existing click handlers. */
(() => {
  const eligible = 'button[data-open-course],button[data-course]';
  const enhance = () => {
    document.querySelectorAll('#view .card:not([data-menu-enhanced])').forEach(card => {
      const actions = [...card.querySelectorAll(eligible)].filter(b => !b.disabled);
      if (actions.length !== 1) return;
      const action = actions[0];
      card.dataset.menuEnhanced = '1'; card.classList.add('has-menu');
      const wrap = document.createElement('div');wrap.className = 'card-menu-wrap';
      const trigger = document.createElement('button');trigger.type='button';trigger.className='card-menu-trigger';trigger.textContent='⋯';trigger.setAttribute('aria-label','Course options');trigger.setAttribute('aria-expanded','false');
      const popover=document.createElement('div');popover.className='card-menu-popover';popover.hidden=true;
      const option=document.createElement('button');option.type='button';option.textContent='Open course';
      option.addEventListener('click', () => {popover.hidden=true;trigger.setAttribute('aria-expanded','false');action.click();});
      popover.appendChild(option);wrap.append(trigger,popover);card.appendChild(wrap);
      trigger.addEventListener('click',e=>{e.stopPropagation();document.querySelectorAll('.card-menu-popover').forEach(p=>{if(p!==popover)p.hidden=true});popover.hidden=!popover.hidden;trigger.setAttribute('aria-expanded',String(!popover.hidden));});
    });
  };
  document.addEventListener('click',e=>{if(e.target.closest('.card-menu-wrap'))return;document.querySelectorAll('.card-menu-popover').forEach(p=>p.hidden=true);document.querySelectorAll('.card-menu-trigger').forEach(b=>b.setAttribute('aria-expanded','false'));});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.card-menu-popover').forEach(p=>p.hidden=true);});
  document.addEventListener('DOMContentLoaded',()=>{enhance();new MutationObserver(enhance).observe(document.getElementById('view'),{childList:true,subtree:true});});
})();
