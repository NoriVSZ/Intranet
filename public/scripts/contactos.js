const searchInput = document.getElementById('search-input');
const clearButton = document.getElementById('clear-search');
const allRows = document.querySelectorAll('.contact-row');
const allSections = document.querySelectorAll('.header-group');
const noResultsMessage = document.getElementById('no-results-message');

function normalizarJS(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

searchInput.addEventListener('input', function(e) {
    const query = normalizarJS(e.target.value.trim());
    
    clearButton.style.display = query ? 'block' : 'none';
    
    if (!query) {
      allRows.forEach(row => row.style.display = '');
      allSections.forEach(section => section.style.display = '');
      noResultsMessage.style.display = 'none';
      return;
    }

    let visibleSections = 0;
    let totalVisibleRows = 0;

    allSections.forEach(section => {
      const rows = section.querySelectorAll('.contact-row');
      let visibleRows = 0;

      rows.forEach(row => {
        const searchText = row.getAttribute('data-search') || '';
        if (searchText.includes(query)) {
          row.style.display = '';
          visibleRows++;
          totalVisibleRows++;
        } else {
          row.style.display = 'none';
        }
      });

      if (visibleRows === 0) {
        section.style.display = 'none';
      } else {
        section.style.display = '';
        visibleSections++;
      }
    });

    if (totalVisibleRows === 0) {
      noResultsMessage.style.display = 'block';
    } else {
      noResultsMessage.style.display = 'none';
    }
});

clearButton.addEventListener('click', function() {
    searchInput.value = '';
    searchInput.dispatchEvent(new Event('input'));
    searchInput.focus();
});