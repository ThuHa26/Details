
function bindFilter(selectId, gridId){
  const sel = document.getElementById(selectId);
  const grid = document.getElementById(gridId);
  if(!sel || !grid) return;
  sel.addEventListener('change', () => {
    const val = sel.value;
    grid.querySelectorAll('.card').forEach(card => {
      const tags = (card.getAttribute('data-tags') || '').split(/\s+/);
    card.style.display = (val === 'all' || tags.includes(val)) ? '' : 'none';
    });
  });
}
bindFilter('filterTop','topGrid');
bindFilter('filterOther','otherGrid');

const track = document.getElementById('storyTrack');
document.querySelector('.carousel-btn.next')?.addEventListener('click', () => track.scrollBy({left: track.clientWidth, behavior:'smooth'}));
document.querySelector('.carousel-btn.prev')?.addEventListener('click', () => track.scrollBy({left: -track.clientWidth, behavior:'smooth'}));
