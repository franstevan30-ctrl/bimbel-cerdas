// ===== 1. Data dan variabel =====
const KUNCI = "pesertaBimbel";
let programs = [];                                   // array, diisi lewat AJAX
let peserta = JSON.parse(localStorage.getItem(KUNCI) || "[]"); // array peserta

const form = document.getElementById("formDaftar");
const isiTabel = document.getElementById("isiTabel");
const notifikasi = document.getElementById("notifikasi");

// ===== 2. AJAX jQuery: mengambil data JSON =====
function muatProgram() {
  $.ajax({ url: "data/programs.json", dataType: "json" })
    .done(function (data) {
      programs = data;
      for (let i = 0; i < programs.length; i++) {
        const p = programs[i];
        $("#daftarProgram").append(`
          <article class="kartu">
            <h3>${p.nama}</h3>
            <p><strong>Rp${p.biaya.toLocaleString("id-ID")}</strong> per bulan</p>
            <button type="button" class="btnDetail">Lihat detail</button>
            <div class="detail">
              <p>Mata pelajaran: ${p.mapel.join(", ")}<br>Jadwal: ${p.jadwal}<br>Mentor: ${p.mentor}</p>
            </div>
          </article>`);
        $("#pilihan").append(`<option value="${p.nama}">${p.nama}</option>`);
      }
      $("#statusAjax").text("Data program berhasil dimuat.").attr("class", "sukses");
    })
    .fail(function () {
      $("#statusAjax").text("Data program gagal dimuat. Jalankan website lewat Live Server atau GitHub Pages.").attr("class", "gagal");
    });
}

// ===== 3. jQuery: event dan efek =====
// .on() dipakai karena tombol dan kartu dibuat secara dinamis
$("#daftarProgram")
  .on("click", ".btnDetail", function () {
    const detail = $(this).next(".detail");
    const akanTampil = !detail.is(":visible");
    detail.slideToggle();
    $(this).text(akanTampil ? "Tutup detail" : "Lihat detail");
  })
  .on("mouseenter", ".kartu", function () { $(this).addClass("sorot"); })
  .on("mouseleave", ".kartu", function () { $(this).removeClass("sorot"); });

$("#cari").keyup(function () {
  const kata = $(this).val().toLowerCase();
  $("#daftarProgram .kartu").each(function (i) {
    const teks = (programs[i].nama + " " + programs[i].mapel.join(" ")).toLowerCase();
    $(this).toggle(teks.includes(kata));
  });
});

$("#formDaftar input, #formDaftar select").focus(function () {
  $(this).parent().addClass("fokus");
}).blur(function () {
  $(this).parent().removeClass("fokus");
});

// ===== 4. Validasi =====
function tanggalHariIni() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function cekKolom(id) {
  const input = document.getElementById(id);
  const nilai = input.value.trim();
  let pesan = "";
  if (nilai === "") {
    pesan = "Kolom ini wajib diisi.";
  } else if (id === "nama" && !/^[A-Za-z .']{3,}$/.test(nilai)) {
    pesan = "Nama minimal 3 huruf, tanpa angka.";
  } else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(nilai)) {
    pesan = "Format email salah. Contoh: nama@email.com";
  } else if (id === "telepon" && !/^08\d{8,11}$/.test(nilai)) {
    pesan = "Nomor harus diawali 08 dan terdiri dari 10-13 angka.";
  } else if (id === "tanggal" && nilai < tanggalHariIni()) {
    pesan = "Tanggal mulai tidak boleh sebelum hari ini.";
  }
  input.parentElement.querySelector(".error").textContent = pesan; // DOM: ubah teks
  input.classList.toggle("salah", pesan !== "");                  // DOM: ubah gaya
  input.setAttribute("aria-invalid", pesan !== "");               // DOM: ubah atribut
  return pesan === "";
}

function tampilNotifikasi(pesan, jenis) {
  notifikasi.textContent = pesan;
  notifikasi.className = jenis;
  $(notifikasi).hide().fadeIn();
}

// ===== 5. Tampilkan data (DOM: createElement) =====
function tampilPeserta() {
  isiTabel.innerHTML = "";
  if (peserta.length === 0) {
    isiTabel.innerHTML = '<tr><td colspan="7">Belum ada peserta. Isi formulir di atas untuk menambahkan.</td></tr>';
  }
  for (let i = 0; i < peserta.length; i++) {
    const p = peserta[i];
    const baris = document.createElement("tr");
    const kolom = [i + 1, p.nama, p.email + " / " + p.telepon, p.program, p.tanggal, p.catatan || "-"];
    for (const isi of kolom) {
      const td = document.createElement("td");
      td.textContent = isi; // textContent mencegah input dibaca sebagai HTML
      baris.appendChild(td);
    }
    const aksi = document.createElement("td");
    aksi.innerHTML = `<button type="button" class="btnHapus" data-id="${p.id}">Hapus</button>`;
    baris.appendChild(aksi);
    isiTabel.appendChild(baris);
  }
  document.getElementById("total").textContent = peserta.length;
  localStorage.setItem(KUNCI, JSON.stringify(peserta));
}

// ===== 6. Submit =====
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const wajib = ["nama", "email", "telepon", "pilihan", "tanggal"];
  let valid = true;
  for (const id of wajib) {
    if (!cekKolom(id)) valid = false;
  }
  if (!valid) {
    tampilNotifikasi("Pendaftaran belum terkirim. Perbaiki kolom yang ditandai.", "gagal");
    return;
  }

  const email = $("#email").val().trim().toLowerCase();
  const program = $("#pilihan").val();
  let ganda = false;
  for (let i = 0; i < peserta.length; i++) {
    if (peserta[i].program !== program) continue; // lewati program lain
    if (peserta[i].email === email) {
      ganda = true;
      break;                                      // sudah ketemu, hentikan
    }
  }
  if (ganda) {
    tampilNotifikasi("Email ini sudah terdaftar di program tersebut.", "gagal");
    return;
  }

  peserta.push({
    id: Date.now(),
    nama: $("#nama").val().trim(),
    email: email,
    telepon: $("#telepon").val().trim(),
    program: program,
    tanggal: $("#tanggal").val(),
    catatan: $("#catatan").val().trim()
  });
  tampilPeserta();
  form.reset();
  $("#hitung").text("0/150 karakter");
  $("#infoProgram").text("");
  tampilNotifikasi("Pendaftaran berhasil. Data sudah masuk ke daftar peserta.", "sukses");
});

// ===== 7. Event lainnya =====
for (const id of ["nama", "email", "telepon"]) {
  document.getElementById(id).addEventListener("input", function () { cekKolom(id); });
}
document.getElementById("pilihan").addEventListener("change", function () {
  const dipilih = programs.find((p) => p.nama === this.value);
  $("#infoProgram").text(dipilih ? "Jadwal: " + dipilih.jadwal : "");
  cekKolom("pilihan");
});
document.getElementById("catatan").addEventListener("input", function () {
  $("#hitung").text(this.value.length + "/150 karakter");
});

// Hapus data (event delegation untuk tombol dinamis)
$("#isiTabel").on("click", ".btnHapus", function () {
  const id = Number($(this).data("id"));
  $(this).closest("tr").fadeOut(function () {
    $(this).remove();
    peserta = peserta.filter((p) => p.id !== id);
    tampilPeserta();
    tampilNotifikasi("Data peserta sudah dihapus.", "sukses");
  });
});

const tombolMenu = document.getElementById("tombolMenu");
const menu = document.getElementById("menu");
function aturMenu(buka) {
  menu.classList.toggle("buka", buka);
  tombolMenu.setAttribute("aria-expanded", buka);
}
tombolMenu.addEventListener("click", () => aturMenu(!menu.classList.contains("buka")));
menu.addEventListener("click", () => aturMenu(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") aturMenu(false); });

// ===== 8. Jalankan saat halaman dibuka =====
document.getElementById("tanggal").min = tanggalHariIni();
tampilPeserta();
muatProgram();
