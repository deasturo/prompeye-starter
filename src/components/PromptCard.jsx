// Satu kartu = satu prompt. Props masuk dari App, komponen tidak mengambil data sendiri.
export default function PromptCard({
  judul,
  deskripsi,
  label_tugas,
  alat_ai,
  waktu_dibuat,
  onClick,
}) {
  return (
    <article
      onClick={onClick}
      className="flex cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-teal"
    >
      <h2 className="line-clamp-2 text-base font-semibold text-brand-navy">
        {judul}
      </h2>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
        {deskripsi}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {label_tugas && (
          <span className="rounded-full bg-brand-teal/10 px-2.5 py-1 text-xs font-medium text-brand-teal">
            {label_tugas}
          </span>
        )}
        {alat_ai && (
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700">
            {alat_ai}
          </span>
        )}
      </div>

      <div className="mt-3 text-xs text-slate-500">{waktu_dibuat}</div>
    </article>
  );
}
