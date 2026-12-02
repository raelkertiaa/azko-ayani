(function () {
  var S = window.SITE, T = S.toko;
  var $ = function (q, el) { return (el || document).querySelector(q); };
  var $$ = function (q, el) { return Array.prototype.slice.call((el || document).querySelectorAll(q)); };
  var esc = function (s) { return String(s || "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var wa = function (no, text) { return "https://wa.me/" + no + (text ? "?text=" + encodeURIComponent(text) : ""); };

  // ---- isi teks toko ----
  $$("[data-bind]").forEach(function (el) { el.textContent = T[el.getAttribute("data-bind")] || ""; });
  $$("[data-href]").forEach(function (el) { el.href = T[el.getAttribute("data-href")] || "#"; });
  $$("[data-src]").forEach(function (el) { el.src = T[el.getAttribute("data-src")] || ""; });

  var salamToko = "Halo AZKO Living Plaza Ahmad Yani Bekasi, saya ingin bertanya tentang produk.";
  $("#fab-wa").href = wa(T.waToko, salamToko);
  $("#foot-wa").href = wa(T.waToko, salamToko);
  $("#foot-wa").textContent = "WhatsApp toko " + T.waTokoTampil;
  if (T.email) { $("#foot-mail").href = "mailto:" + T.email; $("#foot-mail").textContent = T.email; }
  else { $("#foot-mail").remove(); }

  // ---- menu HP ----
  var btn = $(".menu-btn"), nav = $("#nav");
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); btn.setAttribute("aria-expanded", false); }); });

  // ---- etalase ----
  var track = $("#track"), tabs = $("#etalase-tabs");
  function showGroup(g) {
    var items = S.etalase[g].items;
    track.innerHTML = items.map(function (e, i) {
      return '<figure class="slide"><button class="slide__img" data-full="assets/img/etalase/' + esc(e.img) + '" aria-label="Perbesar ' + esc(e.nama) + '">' +
        '<img src="assets/img/etalase/' + esc(e.img) + '" alt="Kolase produk ' + esc(e.nama) + '" loading="lazy" width="900" height="1272"></button>' +
        '<figcaption><b><span class="no">' + pad(i + 1) + '</span>' + esc(e.nama) + '</b><small>' + esc(e.ket) + '</small></figcaption></figure>';
    }).join("");
    track.scrollLeft = 0;
    $$(".tab", tabs).forEach(function (t, k) { t.setAttribute("aria-selected", k === g); });
  }
  tabs.innerHTML = S.etalase.map(function (g, k) {
    return '<button class="tab" role="tab" data-g="' + k + '">' + esc(g.grup) + ' <span>' + g.items.length + '</span></button>';
  }).join("");
  $$(".tab", tabs).forEach(function (t) { t.addEventListener("click", function () { showGroup(Number(t.getAttribute("data-g"))); }); });
  showGroup(0);

  // ---- perbesar gambar ----
  var lb = $("#lightbox");
  track.addEventListener("click", function (e) {
    var b = e.target.closest(".slide__img");
    if (!b || !lb.showModal) return;
    $("img", lb).src = b.getAttribute("data-full");
    $("img", lb).alt = b.getAttribute("aria-label").replace("Perbesar ", "Kolase produk ");
    lb.showModal();
  });
  $(".lightbox__close").addEventListener("click", function () { lb.close(); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
  $$(".slider-nav .circle").forEach(function (b) {
    b.addEventListener("click", function () {
      track.scrollBy({ left: Number(b.getAttribute("data-dir")) * 320, behavior: "smooth" });
    });
  });

  // ---- katalog ----
  var list = $("#katalog-list");
  list.innerHTML = S.katalog.map(function (k, i) {
    var n = k.files.length;
    var last = null;
    var files = k.files.map(function (f) {
      var head = "";
      if (f.grup && f.grup !== last) { head = '<p class="acc__group">' + esc(f.grup) + '</p>'; last = f.grup; }
      return head + '<a class="file" href="' + esc(f.link) + '" target="_blank" rel="noopener"><span>' + esc(f.nama) + '</span><span>PDF · ' + esc(f.ukuran) + ' &nbsp;Buka →</span></a>';
    }).join("");
    var tanya = wa(T.waToko, "Halo, saya ingin bertanya produk kategori " + k.nama + ".");
    var foot = n
      ? '<div class="acc__foot"><a href="' + tanya + '" target="_blank" rel="noopener">Tidak menemukan produk yang dicari? Tanyakan via WhatsApp →</a></div>'
      : '<p class="acc__foot">Katalog segera hadir. <a href="' + tanya + '" target="_blank" rel="noopener">Tanyakan produk kategori ini via WhatsApp →</a></p>';
    return '<div class="acc__item"><button class="acc__btn" aria-expanded="false" aria-controls="p' + i + '">' +
      '<span class="acc__no">' + pad(i + 1) + '</span><span class="acc__name">' + esc(k.nama) + '</span>' +
      '<span class="acc__meta">' + (n ? n + " katalog" : "Segera hadir") + '</span><span class="acc__sign" aria-hidden="true">+</span></button>' +
      '<div class="acc__panel" id="p' + i + '">' + files + foot + '</div></div>';
  }).join("");
  $$(".acc__btn", list).forEach(function (b) {
    b.addEventListener("click", function () {
      var item = b.parentNode, open = !item.classList.contains("open");
      $$(".acc__item.open", list).forEach(function (o) { o.classList.remove("open"); $(".acc__btn", o).setAttribute("aria-expanded", false); });
      if (open) { item.classList.add("open"); b.setAttribute("aria-expanded", true); }
    });
  });

  // ---- sales ----
  var vcard = function (p) {
    var v = ["BEGIN:VCARD", "VERSION:3.0", "N:;" + p.nama + ";;;", "FN:" + p.nama, "ORG:AZKO;" + T.nama,
      "TITLE:" + p.jabatan, "TEL;TYPE=CELL:+" + p.wa, "EMAIL;TYPE=WORK:" + p.email,
      "ADR;TYPE=WORK:;;" + T.alamat.replace(/,/g, "\\,") + ";;;;", p.linkedin ? "URL:" + p.linkedin : "", "END:VCARD"];
    return "data:text/vcard;charset=utf-8," + encodeURIComponent(v.filter(Boolean).join("\r\n"));
  };
  $("#sales-list").innerHTML = S.sales.map(function (p) {
    var pesan = "Halo " + p.nama.split(" ")[0] + ", saya ingin konsultasi kebutuhan proyek di AZKO Living Plaza Ahmad Yani Bekasi.";
    var file = p.nama.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".vcf";
    return '<article class="namecard">' +
      '<img class="namecard__img" src="' + esc(p.kartu) + '" alt="Kartu nama ' + esc(p.nama) + ', ' + esc(p.jabatan) + ', ' + esc(p.waTampil) + ', ' + esc(p.email) + '" width="1254" height="634" loading="lazy">' +
      '<div class="namecard__btns">' +
      '<a class="btn btn--light" href="' + wa(p.wa, pesan) + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<a class="btn btn--ghost" href="mailto:' + esc(p.email) + '">Email</a>' +
      (p.linkedin ? '<a class="btn btn--ghost" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>' : "") +
      '<a class="btn btn--ghost" href="' + vcard(p) + '" download="' + file + '">Simpan Kontak</a>' +
      '</div></article>';
  }).join("");
})();
