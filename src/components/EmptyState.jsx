// Kondisi kosong saat belum ada prompt tersimpan (sesuai docs/screen/daftar_kosong.html).
export default function EmptyState({ onAdd }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <p className="text-base font-semibold text-brand-navy">
        Belum ada prompt
      </p>
      <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600">
        Simpan prompt pertamamu agar mudah dibuka dan disalin kembali.
      </p>
      <button
        type="button"
        onClick={onAdd}
        className="mt-5 min-h-[44px] rounded-full bg-brand-teal px-5 py-2 text-sm font-semibold text-white"
      >
        Tambah Prompt
      </button>
    </div>
  );
}
