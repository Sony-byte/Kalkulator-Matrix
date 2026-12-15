import re
import numpy as np
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


def fmt_mat(arr):
    arr = np.where(np.abs(arr) < 1e-10, 0.0, arr)
    return np.array2string(np.round(arr, 4), suppress_small=True)


def langkah_obe(matrix):
    A = np.where(np.abs(np.array(matrix, dtype=float)) < 1e-10, 0.0, np.array(matrix, dtype=float))
    rows, cols = A.shape
    lead = 0
    no = 1
    steps = [{"judul": "Matriks Awal", "penjelasan": f"Ordo {rows}×{cols}", "matriks": fmt_mat(A)}]

    for r in range(rows):
        if lead >= cols:
            break
        i = r
        while abs(A[i, lead]) < 1e-10:
            i += 1
            if i == rows:
                i = r
                lead += 1
                if cols == lead:
                    steps.append({"judul": "Hasil Akhir RREF", "penjelasan": "", "matriks": fmt_mat(A)})
                    return A, steps

        if i != r:
            A[[i, r]] = A[[r, i]]
            steps.append({
                "judul": f"Langkah {no}: Tukar Baris {r + 1} ↔ Baris {i + 1}",
                "penjelasan": "",
                "matriks": fmt_mat(A),
            })
            no += 1

        pivot = A[r, lead]
        if abs(pivot - 1.0) > 1e-10:
            A[r] = A[r] / pivot
            steps.append({
                "judul": f"Langkah {no}: Skala Baris {r + 1}",
                "penjelasan": f"R{r + 1} = R{r + 1} / ({pivot:.4f})",
                "matriks": fmt_mat(A),
            })
            no += 1

        for k in range(rows):
            if k != r and abs(A[k, lead]) > 1e-10:
                faktor = A[k, lead]
                A[k] = A[k] - faktor * A[r]
                steps.append({
                    "judul": f"Langkah {no}: Eliminasi Baris {k + 1}",
                    "penjelasan": f"R{k + 1} = R{k + 1} - ({faktor:.4f}) * R{r + 1}",
                    "matriks": fmt_mat(A),
                })
                no += 1

        lead += 1

    steps.append({"judul": "Hasil Akhir RREF", "penjelasan": "", "matriks": fmt_mat(A)})
    return A, steps


def hitung_spl(A, b):
    A = np.array(A, dtype=float)
    b = np.array(b, dtype=float).flatten()
    _, n = A.shape
    aug = np.hstack([A, b.reshape(-1, 1)])
    rref, steps = langkah_obe(aug)
    rank_A = int(np.linalg.matrix_rank(A))
    rank_aug = int(np.linalg.matrix_rank(aug))

    info = f"Rank(A) = {rank_A}, Rank([A|b]) = {rank_aug}, Jumlah variabel = {n}."
    if rank_A < rank_aug:
        steps.append({"judul": "Kesimpulan SPL", "penjelasan": f"{info} Tidak ada solusi (inkonsisten)."})
    elif rank_A < n:
        steps.append({"judul": "Kesimpulan SPL", "penjelasan": f"{info} Solusi tak hingga (derajat kebebasan = {n - rank_A})."})
    else:
        sol_text = ", ".join([f"x{i + 1} = {rref[i, n]:.4f}" for i in range(n)])
        steps.append({"judul": "Solusi Tunggal", "penjelasan": f"{info} Hasil: {sol_text}"})
    return steps


def hitung_invers(A):
    A = np.array(A, dtype=float)
    n, m = A.shape
    if n != m:
        raise ValueError(f"Matriks harus persegi untuk memiliki invers (ordo saat ini {n}×{m}).")
    det = float(np.linalg.det(A))
    if abs(det) < 1e-10:
        raise ValueError("Determinan = 0 (matriks singular), invers tidak ada.")
    aug = np.hstack([A, np.eye(n)])
    rref, steps = langkah_obe(aug)
    inv = np.where(np.abs(rref[:, n:]) < 1e-10, 0.0, rref[:, n:])
    steps.insert(0, {"judul": "Cek Determinan", "penjelasan": f"det = {det:.4f} ≠ 0 (memiliki invers)."})
    steps.append({"judul": "Matriks Invers Hasil OBE", "penjelasan": "", "matriks": fmt_mat(inv)})
    return inv, steps


def hitung_cramer(A, b):
    A = np.array(A, dtype=float)
    b = np.array(b, dtype=float).flatten()
    n, m = A.shape
    if n != m or len(b) != n:
        raise ValueError("Aturan Cramer membutuhkan matriks A persegi (n × n) dan vektor b panjang n.")
    det_A = float(np.linalg.det(A))
    if abs(det_A) < 1e-10:
        raise ValueError("det(A) = 0, Aturan Cramer tidak dapat digunakan.")

    steps = [{"judul": "Langkah 1: Determinan Utama", "penjelasan": f"det(A) = {det_A:.4f}"}]
    for i in range(n):
        A_i = A.copy()
        A_i[:, i] = b
        det_i = float(np.linalg.det(A_i))
        xi = det_i / det_A
        steps.append({
            "judul": f"Variabel x{i + 1} (Kolom {i + 1} diganti b)",
            "penjelasan": f"det(A_{i + 1}) = {det_i:.4f} → x{i + 1} = {det_i:.4f} / {det_A:.4f} = {xi:.4f}",
            "matriks": fmt_mat(A_i),
        })
    return steps


def hitung_norma(v):
    v = np.array(v, dtype=float)
    l1 = float(np.sum(np.abs(v)))
    l2 = float(np.linalg.norm(v, ord=2))
    linf = float(np.max(np.abs(v)))
    return [
        {"judul": "Norma L1 (Manhattan)", "penjelasan": f"{' + '.join([f'|{x:.4f}|' for x in v])} = {l1:.4f}"},
        {"judul": "Norma L2 (Euclidean)", "penjelasan": f"sqrt({' + '.join([f'({x:.4f})²' for x in v])}) = {l2:.4f}"},
        {"judul": "Norma L-infinity", "penjelasan": f"max({', '.join([f'|{x:.4f}|' for x in v])}) = {linf:.4f}"},
    ]


def hitung_titik(pts):
    pts = np.array(pts, dtype=float)
    k, dim = pts.shape
    rentang_lines = [
        f"Sumbu {d + 1}: max ({np.max(pts[:, d]):.4f}) - min ({np.min(pts[:, d]):.4f}) = {np.max(pts[:, d]) - np.min(pts[:, d]):.4f}"
        for d in range(dim)
    ]
    steps = [{"judul": "1. Rentang per Sumbu", "penjelasan": "<br>".join(rentang_lines)}]

    jarak_lines = []
    jarak_maks = 0.0
    pasangan = None
    for i in range(k):
        for j in range(i + 1, k):
            dist = float(np.linalg.norm(pts[i] - pts[j]))
            jarak_lines.append(f"d(P{i + 1}, P{j + 1}) = {dist:.4f}")
            if dist > jarak_maks:
                jarak_maks = dist
                pasangan = (i + 1, j + 1)

    if pasangan:
        jarak_lines.append(f"<strong>Jarak maksimum: {jarak_maks:.4f} (antara P{pasangan[0]} dan P{pasangan[1]})</strong>")
    steps.append({"judul": "2. Jarak Euclidean Antar Titik", "penjelasan": "<br>".join(jarak_lines)})
    return steps


class MatWrapper:
    def __init__(self, arr, label, steps_log):
        self.arr = np.array(arr, dtype=float)
        self.label = label
        self.steps = steps_log

    @property
    def T(self):
        res = self.arr.T
        lbl = f"{self.label}^T"
        self.steps.append({
            "judul": f"Langkah {len(self.steps) + 1}: Transpose {lbl} ({self.arr.shape[0]}×{self.arr.shape[1]} → {res.shape[0]}×{res.shape[1]})",
            "penjelasan": "Menukar baris menjadi kolom.",
            "matriks": fmt_mat(res),
        })
        return MatWrapper(res, lbl, self.steps)

    def inv(self):
        inv_arr, _ = hitung_invers(self.arr)
        lbl = f"{self.label}⁻¹"
        self.steps.append({
            "judul": f"Langkah {len(self.steps) + 1}: Invers {lbl}",
            "penjelasan": "",
            "matriks": fmt_mat(inv_arr),
        })
        return MatWrapper(inv_arr, lbl, self.steps)

    def __add__(self, other):
        if self.arr.shape != other.arr.shape:
            raise ValueError(f"Ordo tidak sama: {self.arr.shape} vs {other.arr.shape}.")
        res = self.arr + other.arr
        lbl = f"({self.label} + {other.label})"
        self.steps.append({
            "judul": f"Langkah {len(self.steps) + 1}: Penjumlahan {lbl}",
            "penjelasan": f"Ordo {res.shape[0]}×{res.shape[1]}",
            "matriks": fmt_mat(res),
        })
        return MatWrapper(res, lbl, self.steps)

    def __sub__(self, other):
        if self.arr.shape != other.arr.shape:
            raise ValueError(f"Ordo tidak sama: {self.arr.shape} vs {other.arr.shape}.")
        res = self.arr - other.arr
        lbl = f"({self.label} - {other.label})"
        self.steps.append({
            "judul": f"Langkah {len(self.steps) + 1}: Pengurangan {lbl}",
            "penjelasan": f"Ordo {res.shape[0]}×{res.shape[1]}",
            "matriks": fmt_mat(res),
        })
        return MatWrapper(res, lbl, self.steps)

    def __mul__(self, other):
        if self.arr.shape[1] != other.arr.shape[0]:
            raise ValueError(f"Ordo tidak cocok untuk perkalian: kolom kiri ({self.arr.shape[1]}) ≠ baris kanan ({other.arr.shape[0]}).")
        res = self.arr @ other.arr
        lbl = f"({self.label} × {other.label})"
        rincian = []
        for i in range(self.arr.shape[0]):
            for j in range(other.arr.shape[1]):
                suku = " + ".join([f"({self.arr[i, k]:.2f}×{other.arr[k, j]:.2f})" for k in range(self.arr.shape[1])])
                rincian.append(f"C[{i + 1},{j + 1}] = {suku} = {res[i, j]:.4f}")
        self.steps.append({
            "judul": f"Langkah {len(self.steps) + 1}: Perkalian {lbl} → Ordo {res.shape[0]}×{res.shape[1]}",
            "penjelasan": "<br>".join(rincian),
            "matriks": fmt_mat(res),
        })
        return MatWrapper(res, lbl, self.steps)

    def __truediv__(self, other):
        return self * other.inv()


def evaluasi_ekspresi_multi(expression, matrices_dict):
    expr = expression.replace(" ", "")
    if not expr:
        raise ValueError("Rumus ekspresi tidak boleh kosong.")
    if not re.fullmatch(r"[A-F0-9+\-*/()^Tt.]+|det\([A-F0-9+\-*/()^Tt.]+\)", expr):
        # Cek karakter dasar aman
        if re.search(r"[^A-Fdet0-9+\-*/()^Tt]", expr):
            raise ValueError("Ekspresi mengandung karakter yang tidak diizinkan.")

    # Sisipkan perkalian implisit: CA -> C*A, A^T(A+B) -> A^T*(A+B)
    expr = re.sub(r"([A-F\)]|\^T|\^t|\^-1)(?=[A-F\(]|det\()", r"\1*", expr)
    expr = expr.replace("^T", ".T").replace("^t", ".T").replace("^-1", ".inv()")

    steps = []
    env = {k: MatWrapper(v, k, steps) for k, v in matrices_dict.items()}

    def det_fn(m):
        if m.arr.shape[0] != m.arr.shape[1]:
            raise ValueError("Determinan hanya untuk matriks persegi.")
        d = float(np.linalg.det(m.arr))
        steps.append({"judul": f"Langkah {len(steps) + 1}: Determinan det({m.label})", "penjelasan": f"det = {d:.4f}"})
        return d

    env["det"] = det_fn
    hasil = eval(expr, {"__builtins__": {}}, env)

    if isinstance(hasil, MatWrapper):
        steps.append({
            "judul": f"Hasil Akhir ({hasil.arr.shape[0]}×{hasil.arr.shape[1]})",
            "penjelasan": "",
            "matriks": fmt_mat(hasil.arr),
        })
    else:
        steps.append({"judul": "Hasil Akhir", "penjelasan": f"Nilai = {float(hasil):.4f}"})
    return steps


@app.route("/api/hitung", methods=["POST"])
def api_hitung():
    try:
        data = request.get_json(force=True)
        mode = data.get("mode")
        if mode == "ekspresi":
            steps = evaluasi_ekspresi_multi(data["expression"], data["matrices"])
        elif mode == "obe":
            _, steps = langkah_obe(data["A"])
        elif mode == "spl":
            steps = hitung_spl(data["A"], data["b"])
        elif mode == "invers":
            _, steps = hitung_invers(data["A"])
        elif mode == "cramer":
            steps = hitung_cramer(data["A"], data["b"])
        elif mode == "norma":
            steps = hitung_norma(data["v"])
        elif mode == "titik":
            steps = hitung_titik(data["points"])
        else:
            return jsonify({"error": "Mode tidak dikenali."}), 400
        return jsonify({"steps": steps})
    except Exception as exc:
        return jsonify({"error": str(exc)}), 400


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)