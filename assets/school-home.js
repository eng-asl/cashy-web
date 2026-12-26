function publishedShort(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || !['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)) return null;
    const match = url.pathname.match(/^\/shorts\/([\w-]{11})\/?$/);
    return match ? 'https://www.youtube.com/shorts/' + match[1] : null;
  } catch { return null; }
}

function renderSchoolHome() {
  const t = schoolText[language];
  document.querySelectorAll('[data-school]').forEach(el => { el.textContent = t[el.dataset.school]; });
  id('open-basics').href = siteLink('lessons/basics.html');
  id('read-basics').href = siteLink('lessons/basics.html', '', 'article');
  id('short-tracks').replaceChildren(...Object.values(cashoShorts).map((translations, i) => {
    const row = make('li');
    const url = publishedShort(translations[language]);
    row.append(make('span', number(i + 1), 'episode-no'), make('strong', t.names[i]));
    if (url) {
      const link = make('a', t.watch);
      link.href = url;
      link.setAttribute('aria-label', t.watch + ' · ' + t.names[i]);
      row.append(link);
    } else {
      row.append(make('small', t.planned));
    }
    return row;
  }));
  id('edition-ideas').replaceChildren(...t.ideas.map(([name, description]) => {
    const item = make('div');
    item.append(make('dt', name), make('dd', description));
    return item;
  }));
}

renderSchoolHome();
document.addEventListener('cashy-language', renderSchoolHome);
