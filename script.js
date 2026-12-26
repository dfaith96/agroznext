const form = document.querySelector('#analyze-form');
const result = document.querySelector('#analysis-result');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const location = document.querySelector('#location').value || 'your field';
  const goal = document.querySelector('#goal').value;
  const profiles = { profit: ['Maize', '92', 'Strong market momentum and reliable water outlook.'], resilience: ['Sorghum', '90', 'High heat tolerance with a resilient rainfall profile.'], water: ['Groundnut', '88', 'Lower water demand with favorable local suitability.'] };
  const [crop, score, reason] = profiles[goal];
  result.innerHTML = `<p class="result-status">ANALYSIS COMPLETE · ${location.toUpperCase()}</p><div class="result-icon">✦</div><h3>${crop}<br/>is your lead match.</h3><p><strong>${score}/100 suitability.</strong> ${reason}</p><div class="result-bar"><i style="width:${score}%"></i></div>`;
});
