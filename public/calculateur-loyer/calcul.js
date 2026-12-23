/* Loyer plafonné au renouvellement d'un bail commercial (C. com., art. L. 145-34).
   Fonctions pures : aucune lecture de la page. Dates au format AAAA-MM-JJ. */
const Plafond = (() => {
  const qi = p => { const [y, q] = p.split('-Q'); return +y * 4 + (+q - 1); };
  const qp = i => Math.floor(i / 4) + '-Q' + (i % 4 + 1);
  const jour = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? { y: +m[1], m: +m[2] - 1, d: +m[3] } : null; };
  const mois = a => a.y * 12 + a.m;
  const cmp = (a, b) => mois(a) - mois(b) || a.d - b.d;
  const plus = (a, n) => ({ y: a.y + n, m: a.m, d: a.d });
  const moisEntiers = (a, b) => mois(b) - mois(a) - (b.d < a.d ? 1 : 0);
  const utc = a => Date.UTC(a.y, a.m, a.d);
  const ecart = (a, b) => Math.round((utc(b) - utc(a)) / 864e5);

  /* Montant saisi : null si vide, NaN si illisible ou hors limites. « 30.000 » vaut trente mille, jamais trente. */
  function montant(s) {
    s = String(s == null ? '' : s).trim().replace(/[\u00a0\u202f\u2009\t]/g, ' ');
    if (!s) return null;
    s = s.replace(/\s*(€|euros?|eur)?\s*(ht|h\.t\.)?\s*([\/-]?\s*(hc|h\.c\.))?\s*(€|euros?)?\s*$/i, '');
    const m = /^(\d+|\d{1,3}(?:([ .,'’])\d{3})(?:\2\d{3})*)(?:([.,])(\d{1,2}))?$/.exec(s);
    if (!m || (m[2] && m[2] === m[3])) return NaN;
    const v = +(m[1].replace(/\D/g, '') + '.' + (m[4] || '0'));
    return v >= 1 && v <= 1e8 ? v : NaN;
  }
  // Centimes entiers : arrondi exact au centime le plus proche.
  const indexer = (loyer, vf, vb) => {
    const c = BigInt(Math.round(loyer * 100)), f = BigInt(Math.round(vf * 100)), b = BigInt(Math.round(vb * 100));
    return Number((2n * c * f + b) / (2n * b)) / 100;
  };

  /* e : loyer, debut, renouvellement, long (bail conclu pour plus de neuf ans), indice, valeur, regime, clause, modification */
  function calculer(e, IDX) {
    const r = { etat: 'incomplet', motifs: [] };
    const d0 = jour(e.debut), d1 = jour(e.renouvellement), s = IDX[e.indice], L = e.loyer;
    if (!(L > 0) || !d0 || !d1) return r;
    const err = (code, x) => ({ ...r, etat: 'erreur', code, ...x });
    if (cmp(d1, d0) <= 0) return err('ordre');
    if (cmp(d1, { y: 2014, m: 8, d: 1 }) < 0) return err('loi2014');
    r.mois = moisEntiers(d0, d1);
    const terme = plus(d0, 9), douze = plus(d0, 12);
    if (e.long) r.motifs.push('duree');
    else if (cmp(d1, douze) > 0) r.motifs.push('prolongation');
    for (const k of ['regime', 'clause', 'modification']) if (e[k]) r.motifs.push(k);
    const ecarte = r.motifs.length > 0;
    if (!e.long && cmp(d1, terme) < 0) {
      const t = new Date(utc(terme)), dt = { terme: t.toISOString().slice(0, 10) };
      return err(ecart(d1, terme) === 1 ? 'veille' : 'anticipe', dt);
    }
    r.etat = ecarte ? 'ecarte' : 'plafonne';
    if (e.valeur > 0) r.valeur = e.valeur;

    // Dernier indice publié par l'INSEE au jour du renouvellement
    const i0 = qi(s.s), dernier = i0 + s.v.length - 1, val = i => s.v[i - i0];
    const JO = i => jour(IDX.JO[e.indice][qp(i)]), PUB = i => jour(IDX.INSEE_AVANT[qp(i)] || IDX.JO[e.indice][qp(i)]);
    let fin = dernier;
    while (cmp(PUB(fin), d1) > 0) fin--;
    // Parution attendue de l'indice suivant le dernier connu : à partir du 10 du 3e mois
    const attendu = Math.floor((mois(d1) - 5 - (d1.d < 10 ? 1 : 0)) / 3);
    if (attendu - dernier > 4) return ecarte ? r : err('lointain');
    r.provisoire = attendu > dernier;
    const n = Math.floor(r.mois / 3), base = fin - n;
    if (base < i0) return ecarte ? r : err('serie');
    const calc = f => ({ fin: qp(f), base: qp(f - n), vFin: val(f), vBase: val(f - n), plafond: indexer(L, val(f), val(f - n)) });
    Object.assign(r, calc(fin)); r.coef = r.vFin / r.vBase;
    // Jours voisins d'une parution : l'autre indice est donné en variante
    if (cmp(JO(fin), d1) > 0) r.variante = calc(fin - 1);
    else if (fin < dernier && ecart(d1, PUB(fin + 1)) <= 12) r.variante = calc(fin + 1);
    r.prolonge = cmp(d1, terme) > 0;
    r.pme = e.indice === 'ILC' && base < qi('2024-Q1') && fin >= qi('2022-Q2');
    if (!ecarte && r.valeur) { r.retenu = Math.min(r.valeur, r.plafond); r.sousPlafond = r.valeur < r.plafond; }
    return r;
  }
  return { calculer, montant };
})();
if (typeof module !== 'undefined') module.exports = Plafond;
