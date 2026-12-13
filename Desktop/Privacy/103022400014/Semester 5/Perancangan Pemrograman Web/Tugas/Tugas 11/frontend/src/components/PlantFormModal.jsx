import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const KATEGORI_OPTIONS = [
  'Tanaman Hias',
  'Kaktus & Sukulen',
  'Tanaman Outdoor',
  'Tanaman Herbal',
  'Bunga',
];

const INITIAL_FORM = {
  nama: '',
  kategori: 'Tanaman Hias',
  harga: '',
  stok: '1',
  tersedia: true,
  deskripsi: '',
  gambarUrl: '',
};

export default function PlantFormModal({
  isOpen,
  initialData,
  onClose,
  onSubmit,
  submitting,
}) {
  const [form, setForm] = useState(INITIAL_FORM);

  useEffect(() => {
    if (initialData) {
      setForm({
        nama: initialData.nama || '',
        kategori: initialData.kategori || 'Tanaman Hias',
        harga: String(initialData.harga ?? ''),
        stok: String(initialData.stok ?? 0),
        tersedia: Boolean(initialData.tersedia),
        deskripsi: initialData.deskripsi || '',
        gambarUrl: initialData.gambarUrl || '',
      });
    } else {
      setForm(INITIAL_FORM);
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      nama: form.nama.trim(),
      kategori: form.kategori,
      harga: Number(form.harga),
      stok: Number(form.stok),
      tersedia: form.tersedia,
      deskripsi: form.deskripsi.trim() || undefined,
      gambarUrl: form.gambarUrl.trim() || undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between border-b border-stone-100 pb-3">
          <h2 className="text-lg font-semibold text-stone-900">
            {initialData ? 'Edit Data Tanaman' : 'Tambah Tanaman Baru'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-600"
            aria-label="Tutup modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-stone-700">
              Nama Tanaman *
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Monstera Deliciosa"
              value={form.nama}
              onChange={(e) => setForm({ ...form, nama: e.target.value })}
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-stone-700">
                Kategori *
              </label>
              <select
                value={form.kategori}
                onChange={(e) => setForm({ ...form, kategori: e.target.value })}
                className="w-full rounded-xl border border-stone-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              >
                {KATEGORI_OPTIONS.map((kat) => (
                  <option key={kat} value={kat}>
                    {kat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-stone-700">
                Harga (Rp) *
              </label>
              <input
                type="number"
                min="0"
                required
                placeholder="150000"
                value={form.harga}
                onChange={(e) => setForm({ ...form, harga: e.target.value })}
                className="w-full rounded-xl border border-stone-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-stone-700">
                Stok (Pot) *
              </label>
              <input
                type="number"
                min="0"
                required
                value={form.stok}
                onChange={(e) => {
                  const nextStok = e.target.value;
                  setForm({
                    ...form,
                    stok: nextStok,
                    tersedia: Number(nextStok) > 0,
                  });
                }}
                className="w-full rounded-xl border border-stone-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
              />
            </div>

            <div className="flex items-end pb-2">
              <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-stone-700">
                <input
                  type="checkbox"
                  checked={form.tersedia}
                  onChange={(e) =>
                    setForm({ ...form, tersedia: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-stone-300 text-emerald-600 focus:ring-emerald-500"
                />
                Status: Tersedia untuk dijual
              </label>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-stone-700">
              URL Gambar (Opsional)
            </label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={form.gambarUrl}
              onChange={(e) => setForm({ ...form, gambarUrl: e.target.value })}
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-stone-700">
              Deskripsi Singkat (Opsional)
            </label>
            <textarea
              rows={3}
              placeholder="Contoh: Tanaman indoor dengan daun berlubang unik, cocok untuk cahaya tidak langsung."
              value={form.deskripsi}
              onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              {submitting
                ? 'Menyimpan...'
                : initialData
                  ? 'Simpan Perubahan'
                  : 'Tambah Tanaman'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
