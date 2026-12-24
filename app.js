// ==================== SAMBUNGAN API GOOGLE APPS SCRIPT ====================
const URL_API_SMARTURUS = 'https://script.google.com/macros/s/AKfycbwbxAqYMYK9NQZrbK7WATHaBSCcPtpw0f0903WBkUk2m8_pU_7v0E2TM47sq8koQKPlWw/exec';

async function panggilAPI(aksi, data = {}) {
  const respon = await fetch(URL_API_SMARTURUS, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ aksi: aksi, data: data })
  });

  if (!respon.ok) {
    throw new Error('Gagal menghubungi pelayan (' + respon.status + ')');
  }
  return await respon.json();
}

// ==================== TAMPAL LOGIK DARI JavaScript.html DI BAWAH ====================
// Tukar setiap google.script.run... kepada panggilAPI('namaFungsi', data).then(...).catch(...)
// Contoh untuk muatTakwimHome():
/*
function muatTakwimHome(paksaSegar) {
  panggilAPI('getDataTakwim')
    .then(function(res) {
      if (!res || !res.berjaya) return;
      dataTakwimCache = res;
      paparTakwimDiHome(res);
    })
    .catch(function() {
      // papar ralat
    });
}
*/
