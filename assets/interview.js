import {uiIcon} from './icons.js';

const poster = 'assets/lecture/before-the-interview.png';
const platforms = {
  GitHub: ['https://github.com/', 'github'],
  Kaggle: ['https://www.kaggle.com/', 'kaggle'],
  LinkedIn: ['https://www.linkedin.com/', 'linkedin'],
  Medium: ['https://medium.com/', 'medium'],
  Portfolio: ['#chapter-3', 'briefcase'],
  'Personal social media': ['#example', 'shield']
};

const examples = [
  ['code', 'Technical skills', 'Share a working project with sample data, clear setup steps and tests others can run.', ['GitHub','Kaggle']],
  ['network', 'Communication &amp; teamwork', 'Join LinkedIn discussions, respond to feedback and credit teammates for their work.', ['LinkedIn','GitHub']],
  ['check', 'Planning &amp; documentation', 'Explain a design decision in your README. Link the original issue to the change and its tests.', ['GitHub']],
  ['book', 'Continuous learning', 'Keep a dated learning log. Show what you tried, what changed and what you learned.', ['LinkedIn','Portfolio']],
  ['pen', 'Knowledge sharing', 'Teach a concept through a short post or article using an example from your work.', ['LinkedIn','Medium']],
  ['user', 'Skills &amp; experience', 'Complete your profile with relevant projects. Describe your own contribution and results accurately.', ['LinkedIn']],
  ['shield', 'Professional conduct', 'Be respectful in public conversations. Choose what to keep private on personal accounts.', ['Personal social media']]
];

function platformLink(name) {
  const [url, icon] = platforms[name];
  const local = url.startsWith('#');
  const mark = local ? uiIcon(icon) : `<img src="assets/provider-logos/${icon}.svg" width="20" height="20" alt="">`;
  return `<a href="${url}" ${local ? '' : 'target="_blank" rel="noopener noreferrer"'}>${mark}${name}</a>`;
}

const download = `<a class="btn" href="${poster}" download="Before-the-Interview.png">Download PNG</a>`;
export const interviewGuide = `
<section class="story-block interview" id="before-the-interview" aria-labelledby="interview-title">
  <div class="interview-head">
    <div><h2 id="interview-title">Before the Interview</h2>
    <p>What can recruiters learn from your online presence?</p></div>
    <div class="row no-print"><a class="btn primary" target="_blank" rel="noopener" href="${poster}">View poster ↗</a>${download}</div>
  </div>
  <div class="interview-board">
    <div class="interview-line interview-labels" aria-hidden="true"><span>What recruiters look for</span><span>How to show it</span><span>Where</span></div>
    ${examples.map(([icon,title,copy,links]) => `
      <div class="interview-line interview-item">
        <h3>${uiIcon(icon)}${title}</h3>
        <div>${copy}</div>
        <div class="interview-links">${links.map(platformLink).join('')}</div>
      </div>`).join('')}
    <aside class="interview-note">${uiIcon('target')}<div><strong>Could you explain it in an interview?</strong>
    If you used AI, verify the work and be ready to explain your decisions.</div></aside>
  </div>
</section>`;

export const posterCard = `
<article class="classroom-resource">
  <a class="classroom-resource-media" href="${poster}" target="_blank" rel="noopener" aria-label="View the full Before the Interview poster">
    <img src="${poster}" width="1122" height="1402" alt="Illustrated guide matching seven recruiter expectations to examples of online work" loading="lazy">
  </a>
  <div class="classroom-resource-body">
    <h3>Before the Interview</h3>
    <p>The illustrated guide turns the whiteboard discussion into seven ways to show recruiters what you can do.</p>
    <div class="row classroom-actions"><a class="btn primary" href="#before-the-interview">Explore the guide</a>${download}</div>
  </div>
</article>`;
