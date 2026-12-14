/**
 * Publications Search and Filter Component
 * Supports live instant searching, filtering by type (Journal, Conference, Book),
 * and dynamic publication counts.
 */

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('pub-search');
  const filterButtons = document.querySelectorAll('.pub-filter-btn');
  const pubEntries = document.querySelectorAll('.pub-entry');
  const yearGroups = document.querySelectorAll('.pub-year-group');

  let activeType = 'all';
  let searchTerm = '';

  function applyFilters() {
    let visibleCount = 0;

    pubEntries.forEach(entry => {
      const type = entry.getAttribute('data-type') || '';
      const textContent = entry.textContent.toLowerCase();

      const matchesType = (activeType === 'all' || type === activeType);
      const matchesSearch = searchTerm === '' || textContent.includes(searchTerm);

      if (matchesType && matchesSearch) {
        entry.style.display = 'block';
        visibleCount++;
      } else {
        entry.style.display = 'none';
      }
    });

    // Check each year group to hide headers if no publications visible in that year
    yearGroups.forEach(group => {
      const visibleInGroup = group.querySelectorAll('.pub-entry[style="display: block;"], .pub-entry:not([style*="display: none"])');
      const hasAnyVisible = Array.from(group.querySelectorAll('.pub-entry')).some(el => el.style.display !== 'none');
      group.style.display = hasAnyVisible ? 'block' : 'none';
    });

    // Update count display
    const countDisplay = document.getElementById('visible-pub-count');
    if (countDisplay) {
      countDisplay.textContent = visibleCount;
    }
  }

  // Search input event
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.toLowerCase().trim();
      applyFilters();
    });
  }

  // Filter button click event
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeType = btn.getAttribute('data-filter') || 'all';
      applyFilters();
    });
  });
});
