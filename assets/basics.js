const startingCard = freeCards.findIndex(card => card.id === query.get('card'));
let cardIndex = Math.max(0, startingCard);
let readingArticle = query.get('mode') === 'article';
let answerOpen = false;

function cardText(card, field) {
  return card[field + ({ar:'Ar', en:'', fr:'Fr', de:'De'}[language])];
}

function showCard(focusQuestion = false) {
  const t = schoolText[language];
  const card = freeCards[cardIndex];
  id('card-count').textContent = number(cardIndex + 1) + ' / ' + number(freeCards.length);
  id('card-question').textContent = cardText(card, 'prompt');
  id('card-answer').textContent = cardText(card, 'answer');
  id('card-example').textContent = t.examples[cardIndex];
  id('reveal').setAttribute('aria-expanded', String(answerOpen));
  id('reveal').textContent = answerOpen ? t.hide : t.reveal;
  id('answer-panel').hidden = !answerOpen;
  id('advance').textContent = cardIndex === freeCards.length - 1 ? t.restart : t.next;
  id('topic-list').querySelectorAll('button').forEach((button, index) => {
    button.setAttribute('aria-current', index === cardIndex ? 'step' : 'false');
  });
  if (focusQuestion) id('card-question').focus();
}

function selectCard(index) {
  cardIndex = index;
  answerOpen = false;
  setAddress('card', freeCards[index].id);
  showCard(true);
}

function showMode() {
  id('card-room').hidden = readingArticle;
  id('basics-article').hidden = !readingArticle;
  id('flash-mode').setAttribute('aria-pressed', String(!readingArticle));
  id('read-mode').setAttribute('aria-pressed', String(readingArticle));
}

function selectMode(article) {
  readingArticle = article;
  setAddress('mode', article ? 'article' : 'cards');
  showMode();
}

id('flash-mode').onclick = () => selectMode(false);
id('read-mode').onclick = () => selectMode(true);
id('advance').onclick = () => selectCard((cardIndex + 1) % freeCards.length);
id('reveal').onclick = () => { answerOpen = !answerOpen; showCard(); };

mount(() => {
  const t = schoolText[language];
  document.title = t.title + ' · Cashy';
  document.querySelectorAll('[data-school]').forEach(el => { el.textContent = t[el.dataset.school]; });
  id('home').href = siteLink('index.html');
  id('school-shorts').href = siteLink('index.html', 'shorts');
  id('directory').href = id('return-school').href = siteLink('index.html', 'toolkit');
  id('topic-list').replaceChildren();
  id('basics-article').replaceChildren();
  freeCards.forEach((card, index) => {
    const item = make('li');
    const jump = make('button');
    jump.append(make('span', number(index + 1)), document.createTextNode(t.names[index]));
    jump.onclick = () => selectCard(index);
    item.append(jump);
    id('topic-list').append(item);
    const section = make('section');
    section.append(make('h2', cardText(card, 'prompt')), make('p', cardText(card, 'answer')), make('p', t.examples[index], 'school-example'));
    id('basics-article').append(section);
  });
  showMode();
  showCard();
});
