let selectedLevel = 0;
console.log("working")
document.querySelectorAll('#emojiRow span').forEach(span => {
  span.addEventListener('click', () => {
    document.querySelectorAll('#emojiRow span').forEach(s => s.classList.remove('selected'));
    span.classList.add('selected');
    selectedLevel = span.getAttribute('data-level');
  });
});
function logSymptom() {
  const diary = document.getElementById('diary').value.trim();
  const log = document.getElementById('log');
  const timestamp = new Date().toLocaleString();
  const emoji = document.querySelector('span.selected')?.textContent || '❓';
  if (!diary || !selectedLevel) {
    alert("Please select an emotion and write your daily note.");
    return;
  }
  const id = Date.now();
  const entryHTML = `<div class='log-entry' data-id='${id}'><div class='log-text'>🕒 ${timestamp}<br>Severity: ${emoji} (Level ${selectedLevel})<br>Note: ${diary}</div><button class='delete-btn' data-id='${id}'>Delete</button></div>`;
  let history = localStorage.getItem('symptomFlowLog') || '';
  const tempContainer = document.createElement('div');
  tempContainer.innerHTML = history;
  tempContainer.insertAdjacentHTML('afterbegin', entryHTML);
  localStorage.setItem('symptomFlowLog', tempContainer.innerHTML);
  log.innerHTML = tempContainer.innerHTML;
  document.getElementById('diary').value = '';
  document.querySelectorAll('#emojiRow span').forEach(s => s.classList.remove('selected'));
  selectedLevel = 0;
  attachDeleteHandlers();
}

function attachDeleteHandlers() {
  document.querySelectorAll('.delete-btn').forEach(button => {
    button.onclick = function() {
      const parent = this.parentElement;
      parent.remove();
      const remainingEntries = Array.from(document.querySelectorAll('.log-entry')).map(entry => entry.outerHTML).join('');
      if (remainingEntries === '') {
        document.getElementById('log').innerHTML = '📝 No entries yet.';
      }
      localStorage.setItem('symptomFlowLog', remainingEntries);
    };
  });
}

function clearAllEntries() {
  if (confirm("Are you sure you want to delete all entries?")) {
    localStorage.removeItem('symptomFlowLog');
    document.getElementById('log').innerHTML = '📝 No entries yet.';
  }
}
document.getElementById('log').innerHTML = localStorage.getItem('symptomFlowLog') || '📝 No entries yet.';
attachDeleteHandlers();