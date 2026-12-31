const language = document.querySelector('#language');
const copy = document.querySelector('#copy');
const wechat = document.querySelector('#wechat');
const feedback = document.querySelector('#feedback');
const translations = [...document.querySelectorAll('[data-en]')].map(element => ({
  element,
  zh: element.textContent,
  en: element.dataset.en
}));

let english = navigator.language.toLowerCase().startsWith('en');
function renderLanguage() {
  document.documentElement.lang = english ? 'en' : 'zh-CN';
  language.textContent = english ? '中文' : 'EN';
  language.setAttribute('aria-label', english ? '切换到中文' : 'Switch to English');
  for (const { element, zh, en } of translations) element.textContent = english ? en : zh;
  copy.textContent = english ? 'Copy' : '复制';
  feedback.textContent = '';
}

language.addEventListener('click', () => {
  english = !english;
  renderLanguage();
});

copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(wechat.textContent);
    feedback.textContent = english ? 'WeChat ID copied.' : '微信号已复制';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(wechat);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = english ? 'Select and copy the WeChat ID.' : '请手动复制选中的微信号';
  }
});

renderLanguage();
copy.hidden = language.hidden = false;
