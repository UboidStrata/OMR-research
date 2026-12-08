'use strict';

// Optional: add the full HTTPS GitHub URL if you want to list the code repository.
const codeRepository = 'https://github.com/UboidStrata/OMR.git';

const banks = [
  {
    goals: [48, 44, 35],
    note: 'On the seen bank, OMR-B averaged 56.2 s with failures capped at 160 s, compared with 77.5 s for independent Nav2. Nav2 used less shaft work per violation-free goal (8.88 vs. 9.37 kJ).',
  },
  {
    goals: [48, 47, 40],
    note: 'On the withheld bank, OMR-B averaged 55.9 s with failures capped at 160 s, compared with 66.1 s for independent Nav2. Nav2 used less shaft work per violation-free goal (7.94 vs. 9.23 kJ).',
  },
];

const bankButtons = [...document.querySelectorAll('[data-bank]')];
const chart = document.querySelector('.chart');
const bankNote = document.getElementById('bank-note');
bankButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const bank = banks[Number(button.dataset.bank)];
    [...chart.children].forEach((row, index) => {
      const goals = bank.goals[index];
      row.querySelector('.bar').style.width = `${100 * goals / 51}%`;
      row.querySelector('strong').textContent = `${goals} / 51`;
    });
    bankButtons.forEach((option) => option.setAttribute('aria-pressed', option === button));
    bankNote.textContent = bank.note;
  });
});

const documents = {
  paper: { title: 'IEEE-format course paper', name: 'Course paper', pages: 8, width: 1300, height: 1683 },
  slides: { title: 'Research presentation', name: 'Presentation', pages: 15, width: 1440, height: 810 },
};
const slideTitles = [
  'Firm-looking ground can stop a robot', 'A clear route can still lose traction',
  'From contact evidence to a revised route', 'The monitor tests committed predictions',
  'Strategic return needs a feasible route to the goal', 'Cumulative repairs improved goal completion',
  'What the simulated rover sees and does', 'Earlier benchmark: OMR gained 19 qualifying missions',
  'Withheld gains depend on the comparator', 'Local retreats resolved the late-slip case',
  'Test whether strategic return adds value', 'Contact memory changed the next route',
  'Scout trajectories map where slip was observed', 'UAE impact: 4,000 sensors and one retrieval rover',
  'References',
];
const positions = { paper: 1, slides: 1 };
let activeDocument = 'paper';
const documentButtons = [...document.querySelectorAll('[data-document]')];
const docImage = document.getElementById('doc-image');
const docStage = document.getElementById('document-stage');
const readerTitle = document.getElementById('reader-title');
const readerFiles = document.getElementById('reader-files');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const zoom = document.getElementById('zoom');
const status = document.getElementById('page-status');

function documentLink(text, path, download = false) {
  const link = document.createElement('a');
  link.textContent = text;
  link.href = path;
  if (download) {
    link.download = '';
  } else {
    link.target = '_blank';
    link.rel = 'noopener';
  }
  return link;
}

function renderPage() {
  const doc = documents[activeDocument];
  const current = positions[activeDocument];
  const imagePath = `assets/${activeDocument}/${String(current).padStart(2, '0')}.webp`;
  docImage.width = doc.width;
  docImage.height = doc.height;
  const suffix = activeDocument === 'slides' ? `. ${slideTitles[current - 1]}` : '';
  docImage.alt = `${doc.name}, page ${current} of ${doc.pages}${suffix}`;
  if (docImage.getAttribute('src') !== imagePath) docImage.src = imagePath;
  status.textContent = `${current} / ${doc.pages}`;
  prev.disabled = current === 1;
  next.disabled = current === doc.pages;
  docStage.scrollTop = 0;
  docStage.scrollLeft = 0;
}

function selectDocument(key) {
  activeDocument = key;
  const paper = key === 'paper';
  const pdf = paper ? 'assets/omr-paper.pdf' : 'assets/omr-slides.pdf';
  readerTitle.textContent = documents[key].title;
  const links = [documentLink('Open PDF', pdf), documentLink('Download PDF', pdf, true)];
  if (!paper) links.push(documentLink('PowerPoint', 'assets/omr-slides.pptx', true));
  readerFiles.textContent = '';
  for (const link of links) readerFiles.appendChild(link);
  documentButtons.forEach((button) => button.setAttribute('aria-pressed', button.dataset.document === key));
  docStage.classList.toggle('slides', !paper);
  renderPage();
}

function movePage(delta) {
  const last = documents[activeDocument].pages;
  positions[activeDocument] = Math.max(1, Math.min(last, positions[activeDocument] + delta));
  renderPage();
}

documentButtons.forEach((button) => button.addEventListener('click', () => selectDocument(button.dataset.document)));
prev.addEventListener('click', () => movePage(-1));
next.addEventListener('click', () => movePage(1));
zoom.addEventListener('click', () => {
  const expanded = docStage.classList.toggle('zoomed');
  zoom.setAttribute('aria-pressed', expanded);
  zoom.textContent = expanded ? 'Fit' : 'Zoom';
});
docStage.addEventListener('keydown', (event) => {
  if (docStage.classList.contains('zoomed')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    movePage(event.key === 'ArrowLeft' ? -1 : 1);
  }
});

if (codeRepository && /^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(codeRepository)) {
  const link = document.getElementById('code-link');
  link.href = codeRepository;
  link.target = '_blank';
  link.rel = 'noopener';
  link.hidden = false;
}
