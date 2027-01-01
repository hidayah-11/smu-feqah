document.addEventListener('DOMContentLoaded', () => {
  let allQuestions = [];
  let allNotes = [];
  let showTranslations = true;
  let showAnswers = false;

  const questionsContainer = document.getElementById('questions-container');
  const notesContainer = document.getElementById('notes-container');
  const filterTahun = document.getElementById('filter-tahun');
  const filterBahagian = document.getElementById('filter-bahagian');
  const searchInput = document.getElementById('search-input');
  const filterPenggal = document.getElementById('filter-penggal');
  const btnToggleTrans = document.getElementById('toggle-all-trans');
  const btnToggleAns = document.getElementById('toggle-all-ans');

  // Navigasi Tab
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const targetTab = link.dataset.tab;
      document.querySelectorAll('.tab-panel').forEach(panel => {
        panel.hidden = true;
        panel.classList.remove('active');
      });

      const activePanel = document.getElementById(
        targetTab === 'soalan' ? 'bank-soalan' :
        targetTab === 'nota' ? 'nota-ringkas' : 'panduan-kata-kunci'
      );
      if (activePanel) {
        activePanel.hidden = false;
        activePanel.classList.add('active');
      }
    });
  });

  // Muat Data JSON
  fetch('data/feqah.json')
    .then(res => {
      if (!res.ok) throw new Error('Gagal memuatkan fail data/feqah.json');
      return res.json();
    })
    .then(data => {
      allQuestions = data.soalan || [];
      allNotes = data.nota || [];
      document.getElementById('stat-soalan').textContent = allQuestions.length;
      renderQuestions();
      renderNotes();
    })
    .catch(err => {
      questionsContainer.innerHTML = `
        <div class="q-card">
          <p><strong>Ralat Pangkalan Data:</strong> Pastikan fail <code>data/feqah.json</code> telah dimuat naik ke dalam folder <code>data/</code> di repositori anda.</p>
        </div>`;
      console.error(err);
    });

  function renderQuestions() {
    const tahunVal = filterTahun.value;
    const bahagianVal = filterBahagian.value;
    const query = searchInput.value.trim().toLowerCase();

    const filtered = allQuestions.filter(item => {
      const matchTahun = tahunVal === 'semua' || String(item.tahun) === tahunVal;
      const matchBahagian = bahagianVal === 'semua' || item.bahagian === bahagianVal;
      const combinedText = `${item.tajuk_ms} ${item.tajuk_ar} ${JSON.stringify(item.pecahan)}`.toLowerCase();
      const matchQuery = !query || combinedText.includes(query);
      return matchTahun && matchBahagian && matchQuery;
    });

    if (filtered.length === 0) {
      questionsContainer.innerHTML = `<div class="q-card"><p>Tiada soalan yang sepadan dengan carian atau tapisan anda.</p></div>`;
      return;
    }

    questionsContainer.innerHTML = filtered.map(q => {
      const subHtml = q.pecahan.map(sub => `
        <div class="subq-item">
          <p class="ar-text" lang="ar" dir="rtl">${sub.soalan_ar}</p>
          <div class="ms-trans ${showTranslations ? '' : 'hidden'}">
            <strong>Terjemahan:</strong> ${sub.soalan_ms}
          </div>
          <div class="ans-box ${showAnswers ? '' : 'hidden'}">
            <span class="ans-label">Rujukan Jawapan (Buku Teks)</span>
            ${sub.jawapan_ar ? `<p class="ans-ar" lang="ar" dir="rtl">${sub.jawapan_ar}</p>` : ''}
            <p class="ans-ms">${sub.jawapan_ms}</p>
          </div>
        </div>
      `).join('');

      return `
        <article class="q-card">
          <div class="q-card-top">
            <div class="q-badges">
              <span class="badge-year">SMU ${q.tahun}</span>
              <span class="badge-sec">${q.bahagian}</span>
              <span class="badge-topic">${q.tajuk_ms}</span>
            </div>
            <h3 class="q-title-ar" lang="ar" dir="rtl">${q.nombor_ar} (٢٠ درجة)</h3>
          </div>
          ${subHtml}
          <div class="tip-box ${showAnswers ? '' : 'hidden'}">
            <strong>💡 Tip Menjawab:</strong> ${q.tip}
          </div>
          <div class="card-controls">
            <button type="button" class="btn btn-outline btn-single-trans">Togol Terjemahan</button>
            <button type="button" class="btn btn-primary btn-single-ans">Togol Jawapan & Tip</button>
          </div>
        </article>
      `;
    }).join('');

    // Butang kawalan individu pada setiap kad
    document.querySelectorAll('.q-card').forEach(card => {
      card.querySelector('.btn-single-trans').addEventListener('click', () => {
        card.querySelectorAll('.ms-trans').forEach(el => el.classList.toggle('hidden'));
      });
      card.querySelector('.btn-single-ans').addEventListener('click', () => {
        card.querySelectorAll('.ans-box, .tip-box').forEach(el => el.classList.toggle('hidden'));
      });
    });
  }

  function renderNotes() {
    const penggalVal = filterPenggal.value;
    const filteredNotes = allNotes.filter(n => penggalVal === 'semua' || n.penggal === penggalVal);

    notesContainer.innerHTML = filteredNotes.map(n => `
      <article class="note-card">
        <span class="note-term">${n.penggal} • ${n.bab}</span>
        <h3>${n.tajuk_ms}</h3>
        <p class="ar-text" lang="ar" dir="rtl">${n.isi_ar}</p>
        <p class="ans-ms">${n.isi_ms}</p>
      </article>
    `).join('');
  }

  // Event Listeners Penapis
  filterTahun.addEventListener('change', renderQuestions);
  filterBahagian.addEventListener('change', renderQuestions);
  searchInput.addEventListener('input', renderQuestions);
  filterPenggal.addEventListener('change', renderNotes);

  btnToggleTrans.addEventListener('click', () => {
    showTranslations = !showTranslations;
    btnToggleTrans.textContent = showTranslations ? 'Sembunyi Semua Terjemahan' : 'Papar Semua Terjemahan';
    btnToggleTrans.setAttribute('aria-pressed', String(showTranslations));
    renderQuestions();
  });

  btnToggleAns.addEventListener('click', () => {
    showAnswers = !showAnswers;
    btnToggleAns.textContent = showAnswers ? 'Sembunyi Semua Jawapan & Tip' : 'Papar Semua Jawapan & Tip';
    btnToggleAns.setAttribute('aria-pressed', String(showAnswers));
    renderQuestions();
  });
});
