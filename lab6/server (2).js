const http = require('http');
const fs = require('fs');
const url = require('url');
const path = require('path');

function escXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function greskaXml(res, status, poruka) {
  res.writeHead(status, { 'Content-Type': 'application/xml; charset=utf-8' });
  res.end('<?xml version="1.0" encoding="UTF-8"?>\n<greska>' + escXml(poruka) + '</greska>');
}

http.createServer(function (req, res) {
  const adresa = new url.URL(req.url, 'http://localhost');

  if (adresa.pathname !== '/provjera') {
    return greskaXml(res, 404, 'Ruta nije pronađena.');
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return greskaXml(res, 405, 'Dozvoljena je samo POST metoda.');
  }

  let tijelo = '';
  req.setEncoding('utf8');
  req.on('data', function (dio) { tijelo += dio; });
  req.on('end', function () {
    const parametri = new url.URLSearchParams(tijelo);
    const sifra = (parametri.get('sifra') || '').trim();
    const kolicinaTekst = (parametri.get('kolicina') || '').trim();

    if (sifra === '') {
      return greskaXml(res, 400, 'Polje sifra je obavezno.');
    }
    if (!/^[0-9]+$/.test(kolicinaTekst) || Number(kolicinaTekst) < 1) {
      return greskaXml(res, 400, 'Količina mora biti pozitivan cijeli broj.');
    }
    const kolicina = Number(kolicinaTekst);

    fs.readFile(path.join(__dirname, 'katalog.csv'), 'utf-8', function (err, tekst) {
      if (err) {
        return greskaXml(res, 500, 'Čitanje kataloga nije uspjelo.');
      }
      const redovi = tekst.split(/\r?\n/).filter(function (l) { return l.trim() !== ''; }).slice(1);
      let artikl = null;
      redovi.forEach(function (red) {
        const polja = red.split(',');
        if (polja[0].trim() === sifra) {
          artikl = { sifra: polja[0].trim(), naziv: polja[1], dostupno: Number(polja[2]) };
        }
      });

      if (!artikl) {
        return greskaXml(res, 404, 'Nepoznata šifra artikla: ' + sifra);
      }

      const moguce = kolicina <= artikl.dostupno;
      res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
      res.end('<?xml version="1.0" encoding="UTF-8"?>\n<provjera>\n' +
        '  <sifra>' + escXml(artikl.sifra) + '</sifra>\n' +
        '  <trazena_kolicina>' + kolicina + '</trazena_kolicina>\n' +
        '  <dostupna_kolicina>' + artikl.dostupno + '</dostupna_kolicina>\n' +
        '  <moze_se_izdati>' + (moguce ? 'da' : 'ne') + '</moze_se_izdati>\n' +
        '</provjera>');
    });
  });
}).listen(8080, function () {
  console.log('Server radi na http://localhost:8080');
});
