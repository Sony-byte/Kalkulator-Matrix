const API_URL = "http://127.0.0.1:5000/api/hitung";
const HURUF_MATRIKS = ["A", "B", "C", "D", "E", "F"];

const ANGGOTA_KELOMPOK_3 = [
  { nama: "Faozan Akbar A", nim: "552010125004", peran: "Ketua / Kalkulator & Logika" },
  { nama: "Indira Suci F", nim: "552010125006", peran: "Frontend & Tampilan UI" },
  { nama: "Sony Iman K", nim: "552010125017", peran: "Materi Learning & Catatan Latihan" },
  { nama: "Yesa Ikbal M", nim: "552010125019", peran: "Dokumentasi & Presentasi" }
];

const MATERI_LEARNING = [
  {
    judul: "1. Perkalian, Penjumlahan & Pengurangan Matriks (b₁, b₂, b₃)",
    pengertian: "Untuk penjumlahan atau pengurangan matriks, ukuran kedua matriks harus sama dan elemen yang seletak langsung dihitung. Untuk perkalian C × A, setiap baris matriks kiri dikalikan dengan setiap kolom matriks kanan lalu dijumlahkan per baris (b₁, b₂, b₃).",
    rumus: "Syarat perkalian : (m × n) × (n × p) → hasil berordo (m × p)\nBaris ke-i (bᵢ)  : jumlah hasil kali elemen baris ke-i kiri × kolom ke-j kanan\nTambah / Kurang  : elemen pada posisi (i, j) yang sama dijumlahkan atau dikurangkan",
    contoh: "Diketahui:\n    [ 4   7 ]           [ 2  -3 ]\nC = [ 5  -2 ]   dan A = [ 4   2 ]\n    [-1   1 ]\n\nHitunglah C × A !",
    penyelesaian: "Ordo C (3×2) × A (2×2) → hasil (3×2):\n\nb₁ = [ (4×2)+(7×4)    (4×-3)+(7×2) ]\n   = [ 8 + 28        -12 + 14      ] = [ 36    2 ]\n\nb₂ = [ (5×2)+(-2×4)   (5×-3)+(-2×2)]\n   = [ 10 - 8        -15 - 4       ] = [  2  -19 ]\n\nb₃ = [ (-1×2)+(1×4)   (-1×-3)+(1×2)]\n   = [ -2 + 4          3 + 2       ] = [  2    5 ]\n\n          [ 36    2 ]\nHasil C×A = [  2  -19 ]\n          [  2    5 ]"
  },
  {
    judul: "2. Transpose Matriks (Aᵀ)",
    pengertian: "Transpose matriks diperoleh dengan menukar posisi baris menjadi kolom dan kolom menjadi baris. Akibatnya, ordo matriks ikut berbalik dari m × n menjadi n × m (baris ke-1 menjadi kolom ke-1, baris ke-2 menjadi kolom ke-2, dan seterusnya).",
    rumus: "Jika A berordo (m × n), maka Aᵀ berordo (n × m)\nElemen baris ke-i kolom ke-j pada A pindah ke baris ke-j kolom ke-i pada Aᵀ",
    contoh: "Diketahui matriks C berordo 3 × 2:\n    [  4   7 ]\nC = [  5  -2 ]\n    [ -1   1 ]\n\nTentukan transpose dari C (Cᵀ) !",
    penyelesaian: "Ubah setiap baris pada C menjadi kolom pada Cᵀ:\n• Baris 1 C : [  4   7 ]  →  Kolom 1 Cᵀ\n• Baris 2 C : [  5  -2 ]  →  Kolom 2 Cᵀ\n• Baris 3 C : [ -1   1 ]  →  Kolom 3 Cᵀ\n\nHasil Cᵀ (ordo 2 × 3):\n     [  4   5  -1 ]\nCᵀ = [  7  -2   1 ]"
  },
  {
    judul: "3. Determinan Matriks (det|A|)",
    pengertian: "Determinan dihitung pada matriks persegi (jumlah baris sama dengan jumlah kolom). Untuk matriks berordo 2 × 2, determinan diperoleh dari selisih hasil kali diagonal utama dan diagonal samping.",
    rumus: "     [ a   b ]\nA =  [ c   d ]   ⇒   det|A| = (a · d) - (b · c)",
    contoh: "Diketahui matriks 2 × 2:\n    [ 2   3 ]\nA = [ 4   6 ]\n\nHitunglah det|A| !",
    penyelesaian: "Diketahui: a = 2, b = 3, c = 4, d = 6\n\ndet|A| = (a · d) - (b · c)\n       = (2 · 6) - (3 · 4)\n       = 12 - 12\n       = 0"
  },
  {
    judul: "4. Operasi Baris Elementer (OBE) & Penyelesaian SPL",
    pengertian: "OBE menyederhanakan matriks baris demi baris (seperti B₂ - 3B₁) hingga sisi kiri membentuk matriks identitas sehingga nilai setiap variabel pada Sistem Persamaan Linear (SPL) langsung terbaca.",
    rumus: "Operasi baris : tukar baris, kali skalar tak nol, atau tambah/kurang kelipatan baris lain\nPenyelesaian SPL: susun [A | b] → reduksi sisi kiri menjadi I → baca nilai variabel",
    contoh: "Selesaikan SPL berikut dengan OBE:\nx + 2y = 5\n3x + y = 10",
    penyelesaian: "Susun matriks gabungan [A | b]:\n[ 1   2 |  5 ]\n[ 3   1 | 10 ]\n\n1) B₂ - 3B₁:\n   [ 1   2 |  5 ]\n   [ 0  -5 | -5 ]\n\n2) B₂ / (-5):\n   [ 1   2 |  5 ]\n   [ 0   1 |  1 ]  →  y = 1\n\n3) B₁ - 2B₂:\n   [ 1   0 |  3 ]  →  x = 3\n   [ 0   1 |  1 ]\n\nHimpunan penyelesaian: x = 3 dan y = 1."
  },
  {
    judul: "5. Invers Matriks dengan OBE ([A | I] → [I | A⁻¹])",
    pengertian: "Untuk mencari invers matriks persegi A dengan metode OBE, gabungkan matriks identitas I di sisi kanan A menjadi [A | I]. Lakukan operasi baris hingga sisi kiri berubah menjadi I, maka sisi kanan otomatis menjadi matriks invers A⁻¹.",
    rumus: "[ A | I ]  ──(Operasi Baris Elementer)──▶  [ I | A⁻¹ ]",
    contoh: "Tentukan invers dari matriks A:\n    [  3   2  -1 ]\nA = [  1   1   0 ]\n    [ -2  -2   1 ]",
    penyelesaian: "Susun [A | I]:\n[  3   2  -1 | 1  0  0 ]\n[  1   1   0 | 0  1  0 ]\n[ -2  -2   1 | 0  0  1 ]\n\n1) B₁ + B₃:\n   [  1   0   0 | 1  0  1 ]\n   [  1   1   0 | 0  1  0 ]\n   [ -2  -2   1 | 0  0  1 ]\n\n2) B₂ - B₁  dan  B₃ + 2B₁:\n   [ 1  0  0 |  1   0  1 ]\n   [ 0  1  0 | -1   1 -1 ]\n   [ 0 -2  1 |  2   0  3 ]\n\n3) B₃ + 2B₂:\n   [ 1  0  0 |  1   0  1 ]\n   [ 0  1  0 | -1   1 -1 ]\n   [ 0  0  1 |  0   2  1 ]\n\n      [  1   0   1 ]\nA⁻¹ = [ -1   1  -1 ]\n      [  0   2   1 ]"
  },
  {
    judul: "6. Aturan Cramer",
    pengertian: "Aturan Cramer menyelesaikan SPL persegi dengan perbandingan determinan. Hitung determinan utama det|A|, lalu ganti kolom ke-i dengan vektor konstanta (B) untuk menghitung det|Aᵢ|.",
    rumus: "x₁ = det|A₁| / det|A|\nx₂ = det|A₂| / det|A|\nx₃ = det|A₃| / det|A|   (dengan syarat det|A| ≠ 0)",
    contoh: "Selesaikan SPL berikut dengan Aturan Cramer:\n2x + 3y = 8\n x + 2y = 5",
    penyelesaian: "    [ 2  3 ]          [ 8 ]\nA = [ 1  2 ] ,    B = [ 5 ]\n\n1) det|A|  = (2·2) - (3·1) = 4 - 3 = 1\n\n2) det|A₁| = | 8  3 | = (8·2) - (3·5) = 16 - 15 = 1\n             | 5  2 |\n\n3) det|A₂| = | 2  8 | = (2·5) - (8·1) = 10 - 8 = 2\n             | 1  5 |\n\nx = det|A₁| / det|A| = 1 / 1 = 1\ny = det|A₂| / det|A| = 2 / 1 = 2"
  },
  {
    judul: "7. Norma Vektor (||v||)",
    pengertian: "Norma vektor menyatakan panjang atau besar suatu vektor. Cara menghitungnya adalah mengkuadratkan setiap komponen vektor, menjumlahkan semuanya, lalu menarik akar kuadratnya.",
    rumus: "Untuk vektor v = (x, y, z):\n||v|| = √(x² + y² + z²)",
    contoh: "Diketahui vektor A = (6, 5, 8).\nHitunglah norma vektor ||A|| !",
    penyelesaian: "||A|| = √(6² + 5² + 8²)\n      = √(36 + 25 + 64)\n      = √125  (atau ≈ 11,18)"
  },
  {
    judul: "8. Jangkauan Titik (Jarak Antar Titik)",
    pengertian: "Jarak antara dua titik dihitung dengan mencari selisih setiap koordinat yang seletak, mengkuadratkan masing-masing selisih, menjumlahkannya, lalu menarik akar kuadratnya.",
    rumus: "Untuk titik A(x₁, y₁, z₁) dan B(x₂, y₂, z₂):\nd = √((x₂ - x₁)² + (y₂ - y₁)² + (z₂ - z₁)²)",
    contoh: "Diketahui titik A(6, 5, 8) dan B(8, -7, -3).\nHitunglah jarak d(A, B) !",
    penyelesaian: "d = √((8 - 6)² + (-7 - 5)² + (-3 - 8)²)\n  = √((2)² + (-12)² + (-11)²)\n  = √(4 + 144 + 121)\n  = √269  (atau ≈ 16,40)"
  }
];

const state = {
  mode: "ekspresi",
  matrices: [
    { name: "A", rows: 2, cols: 2, data: [[2, -3], [4, 2]] },
    { name: "B", rows: 2, cols: 2, data: [[-2, 4], [1, 7]] },
    { name: "C", rows: 3, cols: 2, data: [[4, 7], [5, -2], [-1, 1]] }
  ],
  expression: "C * A",
  rows: 3,
  cols: 3,
  numPoints: 2,
  dimPoints: 3
};

const MODE_INFO = {
  ekspresi: {
    title: "1. Operasi & Ekspresi Multi-Matriks",
    desc: "Atur ordo tiap matriks (A, B, C, ...) secara bebas dan hitung ekspresi seperti CA, (B^T × A^T) - (A^T × B), atau (CB)^T."
  },
  transpose: {
    title: "2. Transpose Matriks (Aᵀ)",
    desc: "Ubah baris matriks menjadi kolom dengan ordo yang dapat ditentukan bebas oleh pengguna."
  },
  obe: {
    title: "3. Aturan OBE (RREF)",
    desc: "Reduksi matriks langkah demi langkah dengan operasi baris elementer."
  },
  spl: {
    title: "4. Resolusi SPL (Ax = b)",
    desc: "Selesaikan sistem persamaan linear dengan eliminasi baris dan penyelesaian nilai variabel."
  },
  invers: {
    title: "5. Matriks Invers (Metode OBE)",
    desc: "Gabungkan [A | I] dan lakukan operasi baris hingga menjadi [I | A⁻¹]."
  },
  cramer: {
    title: "6. Aturan Cramer (SPL)",
    desc: "Hitung det|A|, det|A₁|, det|A₂|, det|A₃|, lalu tentukan nilai variabel xᵢ = det|Aᵢ| / det|A|."
  },
  norma: {
    title: "7. Norma Vektor",
    desc: "Hitung panjang vektor ||v|| = √(x² + y² + z² + ...) beserta rincian kuadrat dan penjumlahannya."
  },
  titik: {
    title: "8. Jangkauan Titik",
    desc: "Hitung jarak antar titik d = √((x₂-x₁)² + (y₂-y₁)² + ...) serta rentang tiap koordinat."
  }
};

function renderAboutUs() {
  const container = document.getElementById("memberList");
  if (!container) return;
  container.innerHTML = ANGGOTA_KELOMPOK_3.map(
    (m) => `
      <div class="member-card">
        <div class="nim">NIM: ${m.nim}</div>
        <div class="nama">${m.nama}</div>
        <div class="role">${m.peran}</div>
      </div>
    `
  ).join("");
}

function renderLearning() {
  const container = document.getElementById("learningContent");
  if (!container) return;
  container.innerHTML = MATERI_LEARNING.map(
    (item) => `
      <article class="learning-card">
        <h4>${item.judul}</h4>
        <p class="learning-desc">${item.pengertian}</p>

        <div class="learning-sub-label">Rumus</div>
        <div class="formula-box">${item.rumus}</div>

        <div class="example-solution-grid">
          <div class="es-col">
            <div class="learning-sub-label">Contoh Soal</div>
            <div class="example-box">${item.contoh}</div>
          </div>
          <div class="es-col">
            <div class="learning-sub-label">Penyelesaian</div>
            <div class="solution-box">${item.penyelesaian}</div>
          </div>
        </div>
      </article>
    `
  ).join("");
}

function parseAngka(str) {
  const s = String(str ?? "0").trim().replace(",", ".");
  if (!s) return 0;
  if (s.includes("/")) {
    const parts = s.split("/");
    if (parts.length === 2) {
      const a = parseFloat(parts[0]);
      const b = parseFloat(parts[1]);
      if (!Number.isNaN(a) && !Number.isNaN(b) && b !== 0) return a / b;
    }
  }
  const val = parseFloat(s);
  if (Number.isNaN(val)) throw new Error(`Nilai "${str}" bukan angka yang valid.`);
  return val;
}

function resizeData(oldData, newRows, newCols) {
  const res = [];
  for (let i = 0; i < newRows; i++) {
    const row = [];
    for (let j = 0; j < newCols; j++) {
      row.push(oldData?.[i]?.[j] ?? 0);
    }
    res.push(row);
  }
  return res;
}

function syncDynamicMatricesFromDOM() {
  state.matrices.forEach((m) => {
    for (let i = 0; i < m.rows; i++) {
      for (let j = 0; j < m.cols; j++) {
        const el = document.querySelector(`.cell-input[data-group="dyn_${m.name}"][data-row="${i}"][data-col="${j}"]`);
        if (el) {
          const parsed = parseFloat(el.value.replace(",", "."));
          m.data[i][j] = Number.isNaN(parsed) ? 0 : parsed;
        }
      }
    }
  });
}

function tambahMatriksDinamis() {
  syncDynamicMatricesFromDOM();
  const used = new Set(state.matrices.map((m) => m.name));
  const nextName = HURUF_MATRIKS.find((h) => !used.has(h));
  if (!nextName) {
    alert("Maksimal 6 matriks (A sampai F).");
    return;
  }
  state.matrices.push({ name: nextName, rows: 2, cols: 2, data: [[0, 0], [0, 0]] });
  renderWorkspace();
}

function hapusMatriksDinamis(name) {
  if (state.matrices.length <= 1) return;
  syncDynamicMatricesFromDOM();
  state.matrices = state.matrices.filter((m) => m.name !== name);
  renderWorkspace();
}

function renderWorkspace() {
  const controls = document.getElementById("dynamicControls");
  const workspace = document.getElementById("inputWorkspace");
  if (!controls || !workspace) return;
  controls.innerHTML = "";
  workspace.innerHTML = "";

  if (state.mode === "ekspresi") {
    workspace.classList.add("multi-matrix-grid");

    const toolbar = document.createElement("div");
    toolbar.className = "expr-toolbar";

    const topRow = document.createElement("div");
    topRow.className = "expr-top-row";

    const exprWrap = document.createElement("div");
    exprWrap.className = "expr-input-wrap";
    exprWrap.innerHTML = `
      <label for="exprInput"><strong>Rumus / Ekspresi:</strong></label>
      <input type="text" id="exprInput" class="expr-input" value="${state.expression}" placeholder="Contoh: C * A atau (B^T * A^T) - (A^T * B)" />
    `;

    const btnAdd = document.createElement("button");
    btnAdd.type = "button";
    btnAdd.className = "btn btn-secondary";
    btnAdd.textContent = "+ Tambah Matriks";
    btnAdd.addEventListener("click", tambahMatriksDinamis);

    topRow.append(exprWrap, btnAdd);
    toolbar.appendChild(topRow);

    const exprInput = exprWrap.querySelector("#exprInput");
    exprInput.addEventListener("input", (e) => {
      state.expression = e.target.value;
    });

    const subRow = document.createElement("div");
    subRow.className = "expr-sub-row";

    const presets = document.createElement("div");
    presets.className = "preset-chips";
    presets.innerHTML = `<span class="preset-label">Contoh Rumus:</span>`;

    ["C * A", "A^T * (A + B)", "(C * B)^T", "(B^T * A^T) - (A^T * B)", "A^T", "det(A)"].forEach((rumus) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip-btn";
      chip.textContent = rumus;
      chip.addEventListener("click", () => {
        state.expression = rumus;
        exprInput.value = rumus;
      });
      presets.appendChild(chip);
    });

    const hint = document.createElement("div");
    hint.className = "expr-hint";
    hint.innerHTML = `Gunakan <code>^T</code> transpose, <code>^-1</code> invers, <code>det(...)</code> determinan.`;

    subRow.append(presets, hint);
    toolbar.appendChild(subRow);
    controls.appendChild(toolbar);

    state.matrices.forEach((mat) => {
      const card = document.createElement("div");
      card.className = "matrix-card-box";

      const header = document.createElement("div");
      header.className = "matrix-card-header";

      const titleGroup = document.createElement("div");
      titleGroup.className = "matrix-title-group";
      titleGroup.innerHTML = `
        <span class="matrix-badge">${mat.name}</span>
        <div>
          <h4>Matriks ${mat.name}</h4>
          <span class="ordo-pill">Ordo ${mat.rows} × ${mat.cols}</span>
        </div>
      `;

      const ordoBox = document.createElement("div");
      ordoBox.className = "ordo-controls";

      const inpR = document.createElement("input");
      inpR.type = "number";
      inpR.min = 1;
      inpR.max = 6;
      inpR.value = mat.rows;
      inpR.title = "Jumlah baris";

      const inpC = document.createElement("input");
      inpC.type = "number";
      inpC.min = 1;
      inpC.max = 6;
      inpC.value = mat.cols;
      inpC.title = "Jumlah kolom";

      const updateOrdo = () => {
        syncDynamicMatricesFromDOM();
        const r = Math.max(1, Math.min(6, parseInt(inpR.value || "1", 10)));
        const c = Math.max(1, Math.min(6, parseInt(inpC.value || "1", 10)));
        mat.rows = r;
        mat.cols = c;
        mat.data = resizeData(mat.data, r, c);
        renderWorkspace();
      };
      inpR.addEventListener("change", updateOrdo);
      inpC.addEventListener("change", updateOrdo);

      ordoBox.append(inpR, "×", inpC);

      if (state.matrices.length > 1) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn-remove-mat";
        delBtn.textContent = "✕";
        delBtn.title = `Hapus Matriks ${mat.name}`;
        delBtn.addEventListener("click", () => hapusMatriksDinamis(mat.name));
        ordoBox.appendChild(delBtn);
      }

      header.append(titleGroup, ordoBox);
      card.appendChild(header);

      const gridWrap = document.createElement("div");
      gridWrap.className = "matrix-grid-wrap";

      const grid = document.createElement("div");
      grid.className = "matrix-grid";
      grid.style.gridTemplateColumns = `repeat(${mat.cols}, auto)`;

      for (let i = 0; i < mat.rows; i++) {
        for (let j = 0; j < mat.cols; j++) {
          const cell = document.createElement("input");
          cell.type = "text";
          cell.className = "cell-input";
          cell.dataset.group = `dyn_${mat.name}`;
          cell.dataset.row = i;
          cell.dataset.col = j;
          cell.value = String(mat.data?.[i]?.[j] ?? 0);
          grid.appendChild(cell);
        }
      }

      gridWrap.appendChild(grid);
      card.appendChild(gridWrap);
      workspace.appendChild(card);
    });
  } else {
    workspace.classList.remove("multi-matrix-grid");

    if (state.mode === "transpose" || state.mode === "obe") {
      addDimControl(controls, "Baris", state.rows, (v) => { state.rows = v; renderWorkspace(); });
      addDimControl(controls, "Kolom", state.cols, (v) => { state.cols = v; renderWorkspace(); });
      workspace.appendChild(buildMatrixBlock(`Matriks A (${state.rows}×${state.cols})`, "matA", state.rows, state.cols));
    } else if (state.mode === "spl" || state.mode === "cramer") {
      addDimControl(controls, "Persamaan / Baris", state.rows, (v) => {
        state.rows = v;
        if (state.mode === "cramer") state.cols = v;
        renderWorkspace();
      });
      if (state.mode === "spl") {
        addDimControl(controls, "Variabel / Kolom", state.cols, (v) => { state.cols = v; renderWorkspace(); });
      } else {
        state.cols = state.rows;
      }
      workspace.appendChild(buildMatrixBlock(`Matriks Koefisien A (${state.rows}×${state.cols})`, "matA", state.rows, state.cols));
      workspace.appendChild(buildMatrixBlock(`Vektor Konstanta b (${state.rows}×1)`, "vecB", state.rows, 1));
    } else if (state.mode === "invers") {
      addDimControl(controls, "Ordo Persegi (n × n)", state.rows, (v) => {
        state.rows = v;
        state.cols = v;
        renderWorkspace();
      });
      workspace.appendChild(buildMatrixBlock(`Matriks Persegi A (${state.rows}×${state.rows})`, "matA", state.rows, state.rows));
    } else if (state.mode === "norma") {
      addDimControl(controls, "Jumlah Komponen Vektor", state.cols, (v) => { state.cols = v; renderWorkspace(); });
      workspace.appendChild(buildMatrixBlock(`Vektor v (1×${state.cols})`, "vecV", 1, state.cols));
    } else if (state.mode === "titik") {
      addDimControl(controls, "Jumlah Titik", state.numPoints, (v) => { state.numPoints = v; renderWorkspace(); });
      addDimControl(controls, "Dimensi (misal 2 atau 3)", state.dimPoints, (v) => { state.dimPoints = v; renderWorkspace(); });
      workspace.appendChild(buildMatrixBlock("Daftar Titik (tiap baris = 1 titik)", "pts", state.numPoints, state.dimPoints));
    }
  }
}

function addDimControl(parent, label, value, onChange) {
  const wrap = document.createElement("div");
  wrap.className = "control-group";
  const input = document.createElement("input");
  input.type = "number";
  input.min = 1;
  input.max = 6;
  input.value = value;
  input.addEventListener("change", () => {
    const parsed = Math.max(1, Math.min(6, parseInt(input.value || "1", 10)));
    input.value = parsed;
    onChange(parsed);
  });
  const lbl = document.createElement("label");
  lbl.textContent = label + ":";
  wrap.append(lbl, input);
  parent.appendChild(wrap);
}

function buildMatrixBlock(title, idPrefix, r, c) {
  const block = document.createElement("div");
  block.className = "matrix-block";
  const heading = document.createElement("h4");
  heading.textContent = title;
  const grid = document.createElement("div");
  grid.className = "matrix-grid";
  grid.style.gridTemplateColumns = `repeat(${c}, auto)`;

  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      const inp = document.createElement("input");
      inp.type = "text";
      inp.className = "cell-input";
      inp.dataset.group = idPrefix;
      inp.dataset.row = i;
      inp.dataset.col = j;
      inp.value = "0";
      grid.appendChild(inp);
    }
  }

  block.append(heading, grid);
  return block;
}

function readMatrix(idPrefix, r, c) {
  const mat = [];
  for (let i = 0; i < r; i++) {
    const row = [];
    for (let j = 0; j < c; j++) {
      const el = document.querySelector(`.cell-input[data-group="${idPrefix}"][data-row="${i}"][data-col="${j}"]`);
      row.push(parseAngka(el?.value ?? "0"));
    }
    mat.push(row);
  }
  return mat;
}

function fillValues(idPrefix, data) {
  data.forEach((row, i) => {
    row.forEach((val, j) => {
      const el = document.querySelector(`.cell-input[data-group="${idPrefix}"][data-row="${i}"][data-col="${j}"]`);
      if (el) el.value = String(val);
    });
  });
}

const EPS = 1e-10;
const clean = (v) => (Math.abs(v) < EPS ? 0 : Number(v.toFixed(6)));
const fmtNum = (v) => (Math.abs(v) < EPS ? "0" : Number(v.toFixed(4)).toString());
const fmtMat = (M) => M.map((r) => "[ " + r.map((v) => fmtNum(v).padStart(7)).join(" ") + " ]").join("\n");

function matAdd(A, B, sign = 1) {
  if (A.length !== B.length || A[0].length !== B[0].length) {
    throw new Error(`Ordo tidak sama: (${A.length}×${A[0].length}) tidak bisa ${sign > 0 ? "dijumlahkan" : "dikurangkan"} dengan (${B.length}×${B[0].length}).`);
  }
  return A.map((row, i) => row.map((v, j) => clean(v + sign * B[i][j])));
}

function matMul(A, B) {
  if (A[0].length !== B.length) {
    throw new Error(`Ordo tidak cocok untuk perkalian: kolom matriks kiri (${A[0].length}) ≠ baris matriks kanan (${B.length}).`);
  }
  const m = A.length, n = A[0].length, p = B[0].length;
  const C = Array.from({ length: m }, () => Array(p).fill(0));
  const rincian = [];
  for (let i = 0; i < m; i++) {
    const barisItems = [];
    for (let j = 0; j < p; j++) {
      let sum = 0;
      const suku = [];
      for (let k = 0; k < n; k++) {
        sum += A[i][k] * B[k][j];
        suku.push(`(${fmtNum(A[i][k])}×${fmtNum(B[k][j])})`);
      }
      C[i][j] = clean(sum);
      barisItems.push(`${suku.join(" + ")} = ${fmtNum(C[i][j])}`);
    }
    rincian.push(`<div class="step-detail-list"><strong>b${i + 1}:</strong> ${barisItems.join("   |   ")}</div>`);
  }
  return { result: C, rincian };
}

function matTranspose(A) {
  const res = A[0].map((_, j) => A.map((row) => clean(row[j])));
  const rincian = res.map((row, idx) => `Baris ${idx + 1} pada Aᵀ ← Kolom ${idx + 1} pada A: [ ${row.map(fmtNum).join(", ")} ]`);
  return { result: res, rincian };
}

function matDet(A) {
  const n = A.length;
  if (n !== A[0].length) throw new Error(`Determinan hanya untuk matriks persegi (ordo saat ini ${n}×${A[0].length}).`);
  if (n === 2) {
    const [[a, b], [c, d]] = A;
    return clean(a * d - b * c);
  }
  const M = A.map((r) => [...r]);
  let det = 1;
  for (let i = 0; i < n; i++) {
    let pivot = i;
    while (pivot < n && Math.abs(M[pivot][i]) < EPS) pivot++;
    if (pivot === n) return 0;
    if (pivot !== i) {
      [M[i], M[pivot]] = [M[pivot], M[i]];
      det *= -1;
    }
    det *= M[i][i];
    for (let r = i + 1; r < n; r++) {
      const f = M[r][i] / M[i][i];
      for (let c = i; c < n; c++) M[r][c] -= f * M[i][c];
    }
  }
  return clean(det);
}

function runOBE(matrix) {
  const A = matrix.map((r) => r.map((v) => clean(v)));
  const rows = A.length, cols = A[0].length;
  let lead = 0, no = 1;
  const steps = [{ judul: "Matriks Awal", penjelasan: `Ordo ${rows}×${cols}`, matriks: fmtMat(A) }];

  for (let r = 0; r < rows; r++) {
    if (lead >= cols) break;
    let i = r;
    while (Math.abs(A[i][lead]) < EPS) {
      i++;
      if (i === rows) {
        i = r;
        lead++;
        if (lead === cols) {
          steps.push({ judul: "Hasil Akhir RREF", penjelasan: "", matriks: fmtMat(A) });
          return { rref: A, steps };
        }
      }
    }
    if (i !== r) {
      [A[i], A[r]] = [A[r], A[i]];
      steps.push({ judul: `Langkah ${no++}: B${r + 1} ↔ B${i + 1}`, penjelasan: `Tukar baris ${r + 1} dengan baris ${i + 1}.`, matriks: fmtMat(A) });
    }
    const piv = A[r][lead];
    if (Math.abs(piv - 1) > EPS) {
      A[r] = A[r].map((v) => clean(v / piv));
      steps.push({
        judul: `Langkah ${no++}: B${r + 1} / (${fmtNum(piv)})`,
        penjelasan: `Skalakan baris ${r + 1} agar elemen utama menjadi 1.`,
        matriks: fmtMat(A)
      });
    }
    for (let k = 0; k < rows; k++) {
      if (k !== r && Math.abs(A[k][lead]) > EPS) {
        const f = A[k][lead];
        A[k] = A[k].map((v, col) => clean(v - f * A[r][col]));
        const tanda = f >= 0 ? "-" : "+";
        steps.push({
          judul: `Langkah ${no++}: B${k + 1} ${tanda} (${fmtNum(Math.abs(f))})B${r + 1}`,
          penjelasan: `Eliminasi baris ${k + 1} menggunakan baris ${r + 1}.`,
          matriks: fmtMat(A)
        });
      }
    }
    lead++;
  }
  steps.push({ judul: "Hasil Akhir RREF", penjelasan: "", matriks: fmtMat(A) });
  return { rref: A, steps };
}

function matInverse(A) {
  const n = A.length;
  if (n !== A[0].length) throw new Error(`Invers hanya untuk matriks persegi (ordo saat ini ${n}×${A[0].length}).`);
  const det = matDet(A);
  if (Math.abs(det) < EPS) throw new Error("Determinan = 0 (matriks singular), sehingga invers tidak ada.");
  const aug = A.map((row, i) => [...row, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
  const { rref, steps } = runOBE(aug);
  const inv = rref.map((row) => row.slice(n));
  steps.unshift({ judul: "Cek Determinan", penjelasan: `det|A| = ${fmtNum(det)} ≠ 0 (memiliki invers).` });
  steps.push({ judul: "Matriks Invers A⁻¹ (Sisi Kanan [I | A⁻¹])", penjelasan: "", matriks: fmtMat(inv) });
  return { inv, steps };
}

function evaluateMatrixExpression(exprRaw, env) {
  const steps = [];
  let stepNo = 1;
  const expr = exprRaw.replace(/\s+/g, "");
  if (!expr) throw new Error("Masukkan rumus/ekspresi terlebih dahulu.");

  const tokens = [];
  let idx = 0;
  while (idx < expr.length) {
    const ch = expr[idx];
    if (expr.slice(idx, idx + 4) === "det(") {
      tokens.push({ type: "DET" });
      tokens.push({ type: "LPAREN" });
      idx += 4;
    } else if (expr.slice(idx, idx + 2) === "^T" || expr.slice(idx, idx + 2) === "^t") {
      tokens.push({ type: "TRANSPOSE" });
      idx += 2;
    } else if (expr.slice(idx, idx + 3) === "^-1") {
      tokens.push({ type: "INVERSE" });
      idx += 3;
    } else if ("+-*/()".includes(ch)) {
      const map = { "+": "PLUS", "-": "MINUS", "*": "MUL", "/": "DIV", "(": "LPAREN", ")": "RPAREN" };
      tokens.push({ type: map[ch] });
      idx++;
    } else if (/[A-F]/.test(ch)) {
      tokens.push({ type: "MAT", name: ch });
      idx++;
    } else {
      throw new Error(`Karakter atau nama matriks tidak dikenal di posisi "${expr.slice(idx)}".`);
    }
  }

  const expanded = [];
  for (let i = 0; i < tokens.length; i++) {
    expanded.push(tokens[i]);
    if (i + 1 < tokens.length) {
      const cur = tokens[i].type;
      const nxt = tokens[i + 1].type;
      const leftVal = ["MAT", "RPAREN", "TRANSPOSE", "INVERSE"].includes(cur);
      const rightVal = ["MAT", "LPAREN", "DET"].includes(nxt);
      if (leftVal && rightVal) expanded.push({ type: "MUL" });
    }
  }

  let pos = 0;
  function parseExpr() {
    let left = parseTerm();
    while (pos < expanded.length && (expanded[pos].type === "PLUS" || expanded[pos].type === "MINUS")) {
      const op = expanded[pos++].type;
      const right = parseTerm();
      if (left.isScalar || right.isScalar) throw new Error("Tidak bisa menjumlahkan/mengurangkan skalar dengan matriks.");
      const res = matAdd(left.val, right.val, op === "PLUS" ? 1 : -1);
      const label = `(${left.label} ${op === "PLUS" ? "+" : "-"} ${right.label})`;
      steps.push({
        judul: `Langkah ${stepNo++}: ${op === "PLUS" ? "Penjumlahan" : "Pengurangan"} ${label}`,
        penjelasan: `Ordo ${res.length}×${res[0].length}`,
        matriks: fmtMat(res)
      });
      left = { val: res, label, isScalar: false };
    }
    return left;
  }

  function parseTerm() {
    let left = parsePostfix();
    while (pos < expanded.length && (expanded[pos].type === "MUL" || expanded[pos].type === "DIV")) {
      const op = expanded[pos++].type;
      const right = parsePostfix();
      if (left.isScalar || right.isScalar) throw new Error("Operasi perkalian/pembagian membutuhkan dua matriks.");
      if (op === "MUL") {
        const { result, rincian } = matMul(left.val, right.val);
        const label = `(${left.label} × ${right.label})`;
        steps.push({
          judul: `Langkah ${stepNo++}: Perkalian ${label} → Ordo ${result.length}×${result[0].length}`,
          penjelasan: rincian.join(""),
          matriks: fmtMat(result)
        });
        left = { val: result, label, isScalar: false };
      } else {
        const { inv } = matInverse(right.val);
        const { result, rincian } = matMul(left.val, inv);
        const label = `(${left.label} × ${right.label}⁻¹)`;
        steps.push({
          judul: `Langkah ${stepNo++}: Pembagian ${label}`,
          penjelasan: rincian.join(""),
          matriks: fmtMat(result)
        });
        left = { val: result, label, isScalar: false };
      }
    }
    return left;
  }

  function parsePostfix() {
    let base = parsePrimary();
    while (pos < expanded.length && (expanded[pos].type === "TRANSPOSE" || expanded[pos].type === "INVERSE")) {
      const op = expanded[pos++].type;
      if (base.isScalar) throw new Error("Skalar tidak memiliki transpose atau invers.");
      if (op === "TRANSPOSE") {
        const { result, rincian } = matTranspose(base.val);
        const label = `${base.label}ᵀ`;
        steps.push({
          judul: `Langkah ${stepNo++}: Transpose ${label} (${base.val.length}×${base.val[0].length} → ${result.length}×${result[0].length})`,
          penjelasan: rincian.join("<br>"),
          matriks: fmtMat(result)
        });
        base = { val: result, label, isScalar: false };
      } else {
        const { inv } = matInverse(base.val);
        const label = `${base.label}⁻¹`;
        steps.push({ judul: `Langkah ${stepNo++}: Invers ${label}`, penjelasan: "", matriks: fmtMat(inv) });
        base = { val: inv, label, isScalar: false };
      }
    }
    return base;
  }

  function parsePrimary() {
    const tok = expanded[pos];
    if (!tok) throw new Error("Ekspresi tidak lengkap.");
    if (tok.type === "MAT") {
      pos++;
      if (!env[tok.name]) throw new Error(`Matriks ${tok.name} belum dibuat.`);
      return { val: env[tok.name], label: tok.name, isScalar: false };
    }
    if (tok.type === "DET") {
      pos++;
      if (expanded[pos]?.type !== "LPAREN") throw new Error("Gunakan tanda kurung setelah det, contoh: det(A).");
      pos++;
      const inner = parseExpr();
      if (expanded[pos]?.type !== "RPAREN") throw new Error("Kurung tutup ')' pada det(...) kurang.");
      pos++;
      const d = matDet(inner.val);
      steps.push({ judul: `Langkah ${stepNo++}: Determinan det|${inner.label}|`, penjelasan: `det|${inner.label}| = ${fmtNum(d)}` });
      return { val: d, label: `det|${inner.label}|`, isScalar: true };
    }
    if (tok.type === "LPAREN") {
      pos++;
      const inner = parseExpr();
      if (expanded[pos]?.type !== "RPAREN") throw new Error("Kurung tutup ')' kurang.");
      pos++;
      return inner;
    }
    throw new Error("Token tidak terduga pada ekspresi.");
  }

  const finalRes = parseExpr();
  if (pos < expanded.length) throw new Error("Format ekspresi tidak valid.");
  if (finalRes.isScalar) {
    steps.push({ judul: "Hasil Akhir", penjelasan: `Nilai = ${fmtNum(finalRes.val)}` });
  } else {
    steps.push({
      judul: `Hasil Akhir (${finalRes.val.length}×${finalRes.val[0].length})`,
      penjelasan: "",
      matriks: fmtMat(finalRes.val)
    });
  }
  return steps;
}

function hitungLokal(payload) {
  if (payload.mode === "ekspresi") return evaluateMatrixExpression(payload.expression, payload.matrices);
  if (payload.mode === "transpose") {
    const { result, rincian } = matTranspose(payload.A);
    return [
      { judul: `Matriks Awal A (${payload.A.length}×${payload.A[0].length})`, penjelasan: "", matriks: fmtMat(payload.A) },
      { judul: `Langkah Transpose Aᵀ (${result.length}×${result[0].length})`, penjelasan: rincian.join("<br>"), matriks: fmtMat(result) }
    ];
  }
  if (payload.mode === "obe") return runOBE(payload.A).steps;
  if (payload.mode === "invers") return matInverse(payload.A).steps;
  if (payload.mode === "spl") {
    const A = payload.A, b = payload.b;
    const aug = A.map((r, i) => [...r, b[i]]);
    const { rref, steps } = runOBE(aug);
    const n = A[0].length;
    const rankA = rref.filter((r) => r.slice(0, n).some((v) => Math.abs(v) > EPS)).length;
    const rankAug = rref.filter((r) => r.some((v) => Math.abs(v) > EPS)).length;
    if (rankA < rankAug) steps.push({ judul: "Kesimpulan SPL", penjelasan: "Tidak ada solusi (SPL inkonsisten)." });
    else if (rankA < n) steps.push({ judul: "Kesimpulan SPL", penjelasan: `Solusi tak hingga (derajat kebebasan = ${n - rankA}).` });
    else {
      const sol = Array.from({ length: n }, (_, i) => `x${i + 1} = ${fmtNum(rref[i][n])}`).join(", ");
      steps.push({ judul: "Solusi Tunggal SPL", penjelasan: sol });
    }
    return steps;
  }
  if (payload.mode === "cramer") {
    const A = payload.A, b = payload.b, n = A.length;
    if (n !== A[0].length) throw new Error("Aturan Cramer hanya berlaku untuk matriks koefisien persegi.");
    const detA = matDet(A);
    if (Math.abs(detA) < EPS) throw new Error("det|A| = 0, Aturan Cramer tidak memberikan solusi tunggal.");
    const steps = [{ judul: "Langkah 1: Determinan Utama", penjelasan: `det|A| = ${fmtNum(detA)}`, matriks: fmtMat(A) }];
    for (let i = 0; i < n; i++) {
      const Ai = A.map((r, rowIdx) => r.map((v, colIdx) => (colIdx === i ? b[rowIdx] : v)));
      const detAi = matDet(Ai);
      steps.push({
        judul: `x${i + 1} = det|A${i + 1}| / det|A| (Kolom ${i + 1} diganti b)`,
        penjelasan: `det|A${i + 1}| = ${fmtNum(detAi)} → x${i + 1} = ${fmtNum(detAi)} / ${fmtNum(detA)} = ${fmtNum(detAi / detA)}`,
        matriks: fmtMat(Ai)
      });
    }
    return steps;
  }
  if (payload.mode === "norma") {
    const v = payload.v;
    const sumSq = v.reduce((s, x) => s + x * x, 0);
    const l2 = Math.sqrt(sumSq);
    const sqText = v.map((x) => `${fmtNum(x)}²`).join(" + ");
    const valText = v.map((x) => fmtNum(x * x)).join(" + ");
    return [
      { judul: "Vektor v", penjelasan: `Komponen: [ ${v.map(fmtNum).join(", ")} ]` },
      {
        judul: "Perhitungan Norma Vektor ||v||",
        penjelasan: `||v|| = √(${sqText}) = √(${valText}) = √(${fmtNum(sumSq)}) ≈ ${fmtNum(l2)}`
      }
    ];
  }
  if (payload.mode === "titik") {
    const pts = payload.points, dim = pts[0].length;
    const steps = [];
    const rentang = [];
    for (let d = 0; d < dim; d++) {
      const col = pts.map((p) => p[d]);
      const mn = Math.min(...col), mx = Math.max(...col);
      rentang.push(`Sumbu ${d + 1}: max (${fmtNum(mx)}) - min (${fmtNum(mn)}) = ${fmtNum(mx - mn)}`);
    }
    steps.push({ judul: "Rentang Tiap Sumbu", penjelasan: rentang.join("<br>") });

    let maks = 0, pair = null;
    const jarak = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const selisih = pts[i].map((v, d) => clean(pts[j][d] - v));
        const kuadrat = selisih.map((s) => clean(s * s));
        const total = kuadrat.reduce((a, b) => a + b, 0);
        const dist = Math.sqrt(total);
        const rinciDiff = selisih.map((s) => `(${fmtNum(s)})²`).join(" + ");
        const rinciSq = kuadrat.map((q) => fmtNum(q)).join(" + ");
        jarak.push(`d(P${i + 1}, P${j + 1}) = √(${rinciDiff}) = √(${rinciSq}) = √(${fmtNum(total)}) ≈ ${fmtNum(dist)}`);
        if (dist > maks) { maks = dist; pair = [i + 1, j + 1]; }
      }
    }
    if (pair) jarak.push(`<strong>Jangkauan jarak maksimum: ${fmtNum(maks)} (antara P${pair[0]} dan P${pair[1]})</strong>`);
    steps.push({ judul: "Jarak Antar Titik (d)", penjelasan: jarak.join("<br>") });
    return steps;
  }
  throw new Error("Mode tidak dikenal.");
}

function isiContoh() {
  if (state.mode === "ekspresi") {
    state.matrices = [
      { name: "A", rows: 2, cols: 2, data: [[2, -3], [4, 2]] },
      { name: "B", rows: 2, cols: 2, data: [[-2, 4], [1, 7]] },
      { name: "C", rows: 3, cols: 2, data: [[4, 7], [5, -2], [-1, 1]] }
    ];
    state.expression = "C * A";
    renderWorkspace();
  } else if (state.mode === "transpose") {
    state.rows = 3; state.cols = 2; renderWorkspace();
    fillValues("matA", [[4, 7], [5, -2], [-1, 1]]);
  } else if (state.mode === "obe") {
    state.rows = 3; state.cols = 3; renderWorkspace();
    fillValues("matA", [[3, 2, -1], [1, 1, 0], [-2, -2, 1]]);
  } else if (state.mode === "spl" || state.mode === "cramer") {
    state.rows = 3; state.cols = 3; renderWorkspace();
    fillValues("matA", [[3, 4, -5], [2, 5, 1], [6, -2, 3]]);
    fillValues("vecB", [[12], [17], [17]]);
  } else if (state.mode === "invers") {
    state.rows = 3; state.cols = 3; renderWorkspace();
    fillValues("matA", [[3, 2, -1], [1, 1, 0], [-2, -2, 1]]);
  } else if (state.mode === "norma") {
    state.cols = 3; renderWorkspace();
    fillValues("vecV", [[6, 5, 8]]);
  } else if (state.mode === "titik") {
    state.numPoints = 2; state.dimPoints = 3; renderWorkspace();
    fillValues("pts", [[6, 5, 8], [8, -7, -3]]);
  }
}

function renderOutput(payload) {
  const out = document.getElementById("outputContainer");
  if (!out) return;
  out.innerHTML = "";
  if (payload.error) {
    out.innerHTML = `<div class="error-box">${payload.error}</div>`;
    return;
  }
  (payload.steps || []).forEach((step) => {
    const box = document.createElement("div");
    box.className = "step-box";
    box.innerHTML = `<strong>${step.judul}</strong><div>${step.penjelasan || ""}</div>`;
    if (step.matriks) {
      const pre = document.createElement("pre");
      pre.className = "matrix-view";
      pre.textContent = step.matriks;
      box.appendChild(pre);
    }
    out.appendChild(box);
  });
}

async function hitung() {
  try {
    let bodyData = { mode: state.mode };

    if (state.mode === "ekspresi") {
      syncDynamicMatricesFromDOM();
      const env = {};
      state.matrices.forEach((m) => {
        env[m.name] = readMatrix(`dyn_${m.name}`, m.rows, m.cols);
      });
      bodyData.matrices = env;
      bodyData.expression = document.getElementById("exprInput").value;
    } else if (state.mode === "transpose" || state.mode === "obe") {
      bodyData.A = readMatrix("matA", state.rows, state.cols);
    } else if (state.mode === "spl" || state.mode === "cramer") {
      bodyData.A = readMatrix("matA", state.rows, state.cols);
      bodyData.b = readMatrix("vecB", state.rows, 1).map((r) => r[0]);
    } else if (state.mode === "invers") {
      bodyData.A = readMatrix("matA", state.rows, state.rows);
    } else if (state.mode === "norma") {
      bodyData.v = readMatrix("vecV", 1, state.cols)[0];
    } else if (state.mode === "titik") {
      bodyData.points = readMatrix("pts", state.numPoints, state.dimPoints);
    }

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData)
      });
      const data = await res.json();
      renderOutput(data);
    } catch (_) {
      const steps = hitungLokal(bodyData);
      renderOutput({ steps });
    }
  } catch (err) {
    renderOutput({ error: err.message });
  }
}

const RUMUS_DAN_SIMBOL = [
  "det|A| = ad - bc",
  "Aᵀ(A + B)",
  "(C · B)ᵀ",
  "[A | I] → [I | A⁻¹]",
  "xᵢ = det|Aᵢ| / det|A|",
  "||v|| = √(x² + y² + z²)",
  "B₁ + B₃",
  "B₃ - 4B₁",
  "d = √((x₂-x₁)² + (y₂-y₁)²)",
  "Σ",
  "A⁻¹",
  "RREF"
];

function buatItemAcak() {
  if (Math.random() < 0.45) {
    if (Math.random() < 0.5) {
      return String(Math.floor(Math.random() * 199) - 99);
    }
    const x = Math.floor(Math.random() * 19) - 9;
    const y = Math.floor(Math.random() * 19) - 9;
    return `(${x}, ${y})`;
  }
  return RUMUS_DAN_SIMBOL[Math.floor(Math.random() * RUMUS_DAN_SIMBOL.length)];
}

function initMathBackgroundAnimation() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  document.querySelectorAll(".math-bg-layer").forEach((el) => el.remove());

  const isHome = document.body.dataset.page === "home";
  const jumlahItem = isHome ? 38 : 26;

  const layer = document.createElement("div");
  layer.className = "math-bg-layer";
  layer.setAttribute("aria-hidden", "true");

  for (let i = 0; i < jumlahItem; i++) {
    const el = document.createElement("span");
    el.className = "math-float-item";
    el.textContent = buatItemAcak();

    const leftPct = Math.random() * 95;
    const duration = 11 + Math.random() * 15;
    const delay = -(Math.random() * duration);
    const fontSize = (isHome ? 0.9 : 0.8) + Math.random() * 1.05;
    const driftX = (Math.random() * 100 - 50).toFixed(1) + "px";
    const rot = (Math.random() * 30 - 15).toFixed(1) + "deg";

    el.style.left = `${leftPct}%`;
    el.style.fontSize = `${fontSize.toFixed(2)}rem`;
    el.style.animationDuration = `${duration.toFixed(1)}s`;
    el.style.animationDelay = `${delay.toFixed(1)}s`;
    el.style.setProperty("--drift-x", driftX);
    el.style.setProperty("--rot", rot);

    layer.appendChild(el);
  }

  document.body.appendChild(layer);
}

const page = document.body.dataset.page;
if (page === "about") {
  renderAboutUs();
} else if (page === "learning") {
  renderLearning();
} else if (page === "tryon") {
  document.querySelectorAll(".menu-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".menu-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.mode = btn.dataset.mode;
      document.getElementById("modeTitle").textContent = MODE_INFO[state.mode].title;
      document.getElementById("modeDesc").textContent = MODE_INFO[state.mode].desc;
      renderWorkspace();
    });
  });

  document.getElementById("btnContoh")?.addEventListener("click", isiContoh);
  document.getElementById("btnReset")?.addEventListener("click", renderWorkspace);
  document.getElementById("btnHitung")?.addEventListener("click", hitung);

  renderWorkspace();
}

initMathBackgroundAnimation();

function initSmoothNavigation() {
  // Animasi masuk saat halaman dimuat
  document.body.classList.add("page-entering");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.classList.remove("page-entering");
      document.body.classList.add("page-entered");
    });
  });

  // Reset status jika halaman dibuka kembali dari bfcache browser (tombol Back/Forward)
  window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving", "page-entering");
    document.body.classList.add("page-entered");
  });

  // Transisi smooth saat klik link ke halaman lain (termasuk Home / index.html)
  document.querySelectorAll("a[href]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        link.target === "_blank" ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      e.preventDefault();
      document.body.classList.remove("page-entered");
      document.body.classList.add("page-leaving");

      setTimeout(() => {
        window.location.href = href;
      }, 220);
    });
  });
}

function initCollapsibleSidebar() {
  const sidebar = document.querySelector(".sidebar");
  if (!sidebar) return;

  const isMobile = () => window.matchMedia("(max-width: 900px)").matches;

  let backdrop = document.querySelector(".sidebar-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.className = "sidebar-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    document.body.appendChild(backdrop);
  }

  let swipeZone = document.querySelector(".sidebar-swipe-zone");
  if (!swipeZone) {
    swipeZone = document.createElement("div");
    swipeZone.className = "sidebar-swipe-zone";
    swipeZone.setAttribute("aria-hidden", "true");
    document.body.appendChild(swipeZone);
  }

  const toggleBtn = document.getElementById("btnToggleSidebar");

  function setSidebarState(open) {
    if (isMobile()) {
      document.body.classList.toggle("sidebar-drawer-open", open);
      document.body.classList.remove("sidebar-collapsed");
    } else {
      document.body.classList.toggle("sidebar-collapsed", !open);
      document.body.classList.remove("sidebar-drawer-open");
    }
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", String(open));
    }
    // Picu reflow ringan agar grid kartu/tabel ikut menyesuaikan posisi dengan mulus
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize-layout"));
    });
  }

  function isSidebarOpen() {
    if (isMobile()) {
      return document.body.classList.contains("sidebar-drawer-open");
    }
    return !document.body.classList.contains("sidebar-collapsed");
  }

  setSidebarState(!isMobile());

  toggleBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    setSidebarState(!isSidebarOpen());
  });

  backdrop.addEventListener("click", () => {
    setSidebarState(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isSidebarOpen()) {
      setSidebarState(false);
    }
  });

  let startX = 0;
  let startY = 0;
  let tracking = false;
  let fromEdge = false;

  function onPointerDown(x, y, edge) {
    startX = x;
    startY = y;
    tracking = true;
    fromEdge = edge;
  }

  function onPointerMove(x, y) {
    if (!tracking) return;
    const dx = x - startX;
    const dy = y - startY;
    if (Math.abs(dy) > Math.abs(dx) * 1.2) return;

    if (!isSidebarOpen() && (fromEdge || startX <= 36) && dx > 55) {
      setSidebarState(true);
      tracking = false;
    } else if (isSidebarOpen() && dx < -55) {
      setSidebarState(false);
      tracking = false;
    }
  }

  function onPointerUp() {
    tracking = false;
    fromEdge = false;
  }

  swipeZone.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    if (t) onPointerDown(t.clientX, t.clientY, true);
  }, { passive: true });

  document.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    if (t) onPointerDown(t.clientX, t.clientY, t.clientX <= 36);
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    const t = e.touches[0];
    if (t) onPointerMove(t.clientX, t.clientY);
  }, { passive: true });

  document.addEventListener("touchend", onPointerUp);

  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button === 0) {
      onPointerDown(e.clientX, e.clientY, e.clientX <= 24);
    }
  });

  document.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" && tracking) {
      onPointerMove(e.clientX, e.clientY);
    }
  });

  document.addEventListener("pointerup", onPointerUp);

  window.addEventListener("resize", () => {
    setSidebarState(!isMobile());
  });
}

  function ensureSidebarToggleButton() {
    if (document.getElementById("btnToggleSidebar")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btnToggleSidebar";
    btn.className = "btn btn-ghost sidebar-toggle-btn";
    btn.setAttribute("aria-label", "Buka atau tutup navigasi");
    btn.setAttribute("aria-expanded", "true");
    btn.innerHTML = "☰ Menu";

    const topbar = document.querySelector(".topbar");
    if (topbar) {
      topbar.insertBefore(btn, topbar.firstChild);
    } else {
      btn.style.position = "fixed";
      btn.style.top = "16px";
      btn.style.left = "16px";
      btn.style.zIndex = "45";
      document.body.appendChild(btn);
    }
  }

initSmoothNavigation();
initCollapsibleSidebar();

