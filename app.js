'use strict';

let currentQuestion = 0;
const questionTitle = document.querySelector('#question-title');
const questionContent = document.querySelector('#question-content');
const answerContent = document.querySelector('#answer-content');
const answerPanel = document.querySelector('#answer-panel');
const answerToggle = document.querySelector('#answer-toggle');
const questionList = document.querySelector('#question-list');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const responseContent = document.querySelector('#response-content');
const responses = {};
const feedback = document.querySelector('#feedback');
const checkAnswer = document.querySelector('#check-answer');


function renderSlices(container, slices) {
  container.replaceChildren();
  slices.forEach((slice) => {
    const frame = document.createElement('div');
    frame.className = 'page-slice';
    frame.style.aspectRatio = `${slice.ratio} / ${slice.end - slice.start}`;
    const image = document.createElement('img');
    image.src = `java-pages/${slice.source}/page-${String(slice.page).padStart(2, '0')}.jpg`;
    image.alt = `Reviewer ${slice.source}, page ${slice.page}`;
    image.style.top = `${-slice.start / (slice.end - slice.start) * 100}%`;
    frame.append(image);
    container.append(frame);
  });
}

function renderResponse(questionNumber) {
  const config = reviewerControls[questionNumber];
  const answers = responses[questionNumber] || (responses[questionNumber] = []);
  responseContent.replaceChildren();
  feedback.replaceChildren();
  checkAnswer.hidden = config.type === 'manual';
  if (config.type === 'manual') {
    const message = document.createElement('p');
    message.textContent = 'Compare your response with the original answer using Show Answer.';
    responseContent.append(message);
    return;
  }
  if (config.type === 'drag') {
    const instruction = document.createElement('p');
    instruction.textContent = 'Drag a choice into each position, or use the menus.';
    responseContent.append(instruction);
    const bank = document.createElement('div');
    bank.className = 'choice-bank';
    config.choices.forEach((choice) => {
      const item = document.createElement('span');
      item.className = 'drag-choice';
      item.textContent = choice;
      item.draggable = true;
      item.addEventListener('dragstart', (event) => event.dataTransfer.setData('text/plain', choice));
      bank.append(item);
    });
    responseContent.append(bank);
    for (let index = 0; index < config.slots; index += 1) {
      const select = createSelect(`Position ${index + 1}`, config.choices, answers[index], (value) => {
        if (config.unique && value && answers.some((answer, other) => other !== index && answer === value)) {
          answers[answers.indexOf(value)] = '';
        }
        answers[index] = value;
        renderResponse(questionNumber);
      });
      select.dataset.answerIndex = index;
      select.addEventListener('dragover', (event) => event.preventDefault());
      select.addEventListener('drop', (event) => {
        event.preventDefault();
        const value = event.dataTransfer.getData('text/plain');
        if (config.choices.includes(value)) { select.querySelector('select').value = value; select.querySelector('select').dispatchEvent(new Event('change')); }
      });
      responseContent.append(select);
    }
    return;
  }
  if (config.type === 'select') {
    config.fields.forEach(([label, ...choices], index) => {
      const field = createSelect(label, choices, answers[index], (value) => { answers[index] = value; clearFeedback(); });
      field.dataset.answerIndex = index;
      responseContent.append(field);
    });
    return;
  }
  const rows = config.type === 'radio' ? [['Answer', config.choices]] : config.labels.map((label) => [label, config.choices]);
  rows.forEach(([label, choices], index) => {
    const fieldset = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = label;
    fieldset.append(legend);
    fieldset.dataset.answerIndex = index;
    choices.forEach((choice) => {
      const option = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = `question-${questionNumber}-${index}`;
      input.value = choice;
      input.checked = answers[index] === choice;
      input.addEventListener('change', () => { answers[index] = choice; clearFeedback(); });
      option.append(input, document.createTextNode(` ${choice}`));
      fieldset.append(option);
    });
    responseContent.append(fieldset);
  });
}

function createSelect(label, choices, selected, onChange) {
  const wrapper = document.createElement('label');
  wrapper.className = 'response-field';
  const text = document.createElement('span');
  text.textContent = label;
  const select = document.createElement('select');
  const empty = document.createElement('option');
  empty.value = '';
  empty.textContent = 'Select an answer';
  select.append(empty);
  choices.forEach((choice) => {
    const option = document.createElement('option');
    option.value = choice;
    option.textContent = choice;
    select.append(option);
  });
  select.value = selected || '';
  select.addEventListener('change', () => onChange(select.value));
  wrapper.append(text, select);
  return wrapper;
}

function clearFeedback() {
  responseContent.querySelectorAll('.answer-feedback').forEach((item) => item.remove());
  feedback.replaceChildren();
}

function checkResponse() {
  const number = questions[currentQuestion].number;
  const expected = answerKey[number];
  const answers = responses[number] || [];
  clearFeedback();
  expected.forEach((answer, index) => {
    const field = responseContent.querySelector(`[data-answer-index="${index}"]`);
    const status = document.createElement('span');
    status.className = 'answer-feedback';
    if (answer === null) {
      status.textContent = 'Cannot check: answer clipped in PDF';
      status.classList.add('feedback-unknown');
    } else if (!answers[index]) {
      status.textContent = 'Unanswered';
      status.classList.add('feedback-unknown');
    } else if (answers[index] === answer) {
      status.textContent = 'Correct';
      status.classList.add('feedback-correct');
    } else {
      status.textContent = 'Incorrect';
      status.classList.add('feedback-incorrect');
    }
    field.append(status);
  });
  feedback.textContent = 'Answer feedback shown beside each response.';
}

function renderQuestion() {
  const question = questions[currentQuestion];
  questionTitle.textContent = `Reviewer ${question.source} · Question ${question.sourceNumber} (${question.number} of ${questions.length})`;
  renderSlices(questionContent, question.question);
  renderResponse(question.number);
  renderSlices(answerContent, question.answer);
  answerPanel.hidden = true;
  answerToggle.textContent = 'Show Answer';
  previous.disabled = currentQuestion === 0;
  next.disabled = currentQuestion === questions.length - 1;
  questionList.replaceChildren();
  questions.forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = `${item.source}.${item.sourceNumber}`;
    button.setAttribute('aria-label', `Reviewer ${item.source}, question ${item.sourceNumber}`);
    if (index === currentQuestion) button.setAttribute('aria-current', 'step');
    button.addEventListener('click', () => { currentQuestion = index; renderQuestion(); questionList.hidden = true; });
    questionList.append(button);
  });
  window.scrollTo(0, 0);
}

checkAnswer.addEventListener('click', checkResponse);
previous.addEventListener('click', () => { currentQuestion -= 1; renderQuestion(); });
next.addEventListener('click', () => { currentQuestion += 1; renderQuestion(); });
answerToggle.addEventListener('click', () => {
  answerPanel.hidden = !answerPanel.hidden;
  answerToggle.textContent = answerPanel.hidden ? 'Show Answer' : 'Hide Answer';
  if (!answerPanel.hidden) answerPanel.scrollIntoView({ behavior: 'smooth' });
});
document.querySelector('#review-toggle').addEventListener('click', () => { questionList.hidden = !questionList.hidden; });
renderQuestion();
