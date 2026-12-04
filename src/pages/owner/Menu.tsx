import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, UtensilsCrossed, Timer, Flame } from "lucide-react";
import { PageHeader, Toggle, Modal, VegDot, HUE_BG, SearchField, EmptyState } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { rupee } from "@/utils/format";
import type { MenuItem } from "@/types";

const CATEGORIES = ["All dishes", "Starters", "Main course", "Breads", "Drinks", "Desserts"];
const HUES = ["green", "amber", "blue", "red", "purple", "orange"] as const;

const emptyDraft: Omit<MenuItem, "id"> = {
  name: "",
  description: "",
  category: "Starters",
  price: 0,
  diet: "VEG",
  available: true,
  spice: 0,
  prepMinutes: 15,
  allergens: [],
  variants: [],
  addOns: [],
  hue: "green",
  imageCaption: "Freshly prepared",
};

export default function Menu() {
  const s = useStore();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All dishes");
  const [editing, setEditing] = useState<MenuItem | "new" | null>(null);
  const [deleting, setDeleting] = useState<MenuItem | null>(null);

  const filtered = useMemo(
    () =>
      s.menu.filter(
        (m) =>
          (cat === "All dishes" || m.category === cat) &&
          m.name.toLowerCase().includes(query.toLowerCase())
      ),
    [s.menu, query, cat]
  );

  const soldOut = s.menu.filter((m) => !m.available).length;

  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHeader
        eyebrow="Menu management"
        title="Your menu"
        subtitle="Add dishes, update prices, and control what's available today."
        action={
          <button className="btn-primary" onClick={() => setEditing("new")}>
            <Plus className="h-4 w-4" /> Add a dish
          </button>
        }
      />

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder="Search dishes"
          className="w-full lg:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`rounded-full px-3.5 py-2 text-[13px] font-bold transition ${
                cat === c
                  ? "bg-ink-900 text-white shadow-card"
                  : "border border-line bg-white text-ink-700 hover:bg-cream-50"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="card mt-5 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 px-5 py-4 md:px-6">
          <div>
            <h2 className="section-title">Menu items</h2>
            <p className="mt-0.5 text-xs text-ink-500">
              {filtered.length} shown · {s.menu.length} total · {soldOut} sold out
            </p>
          </div>
          <span className="chip-green">Live guest menu</span>
        </div>

        <div className="hidden grid-cols-12 gap-4 border-b border-line/70 px-5 py-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-400 md:grid md:px-6">
          <div className="col-span-6">Dish</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-1">Price</div>
          <div className="col-span-2">Available</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-5 md:p-6">
            <EmptyState
              icon={<UtensilsCrossed className="h-5 w-5" />}
              title="No dishes match"
              note="Try a different category or search term."
            />
          </div>
        ) : (
          <div className="divide-y divide-line/60">
            {filtered.map((m) => (
              <div key={m.id} className="grid grid-cols-1 items-center gap-3 px-5 py-4 md:grid-cols-12 md:gap-4 md:px-6">
                <div className="flex items-center gap-3.5 md:col-span-6">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold ${HUE_BG[m.hue]}`}>
                    {m.name.slice(0, 1)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-extrabold">
                      <VegDot diet={m.diet} /> <span className="truncate">{m.name}</span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-ink-500">
                      <span className="truncate">{m.description}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-[10px] font-semibold text-ink-400">
                      <span className="inline-flex items-center gap-1"><Timer className="h-3 w-3" /> {m.prepMinutes} min</span>
                      <span className="inline-flex items-center gap-1"><Flame className="h-3 w-3" /> {["Mild", "Medium", "Hot"][m.spice]}</span>
                      <span className="md:hidden">{rupee(m.price)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 md:contents">
                  <span className="text-xs font-semibold text-ink-700 md:col-span-2 md:text-sm">{m.category}</span>
                  <div className="hidden font-bold md:col-span-1 md:block">{rupee(m.price)}</div>
                  <div className="md:col-span-2">
                    <Toggle
                      checked={m.available}
                      onChange={(v) => s.updateMenuItem(m.id, { available: v })}
                      label={m.available ? "Available" : "Sold out"}
                    />
                  </div>
                  <div className="flex items-center gap-1 md:col-span-1 md:justify-end">
                    <button
                      className="rounded-xl p-2 text-ink-500 transition hover:bg-cream-100 hover:text-ink-900"
                      onClick={() => setEditing(m)}
                      aria-label={`Edit ${m.name}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      className="rounded-xl p-2 text-coral-500 transition hover:bg-coral-50"
                      onClick={() => setDeleting(m)}
                      aria-label={`Delete ${m.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="border-t border-line/70 bg-brand-50/60 px-5 py-3.5 text-xs font-medium text-brand-900 md:px-6">
          Guests see the latest availability the moment they open the QR menu.
        </div>
      </div>

      {/* editor */}
      <MenuEditor
        draft={editing}
        onClose={() => setEditing(null)}
        onSave={(data) => {
          if (editing === "new") s.addMenuItem(data);
          else if (editing) s.updateMenuItem(editing.id, data);
          setEditing(null);
        }}
      />

      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="Delete dish?">
        <p className="text-sm text-ink-500">
          “{deleting?.name}” will be removed from the menu. Existing orders are not affected.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button className="btn-outline" onClick={() => setDeleting(null)}>Cancel</button>
          <button
            className="btn-danger"
            onClick={() => {
              if (deleting) s.deleteMenuItem(deleting.id);
              setDeleting(null);
            }}
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}

function MenuEditor({
  draft,
  onClose,
  onSave,
}: {
  draft: MenuItem | "new" | null;
  onClose: () => void;
  onSave: (data: Omit<MenuItem, "id">) => void;
}) {
  const [form, setForm] = useState<Omit<MenuItem, "id">>(emptyDraft);
  const [key, setKey] = useState("");

  // sync form when a different draft is opened
  const draftKey = draft === "new" ? "new" : draft?.id ?? "";
  if (draft && draftKey !== key) {
    setKey(draftKey);
    setForm(draft === "new" ? { ...emptyDraft } : { ...draft });
  }
  if (!draft) return null;

  const set = (patch: Partial<Omit<MenuItem, "id">>) => setForm((f) => ({ ...f, ...patch }));

  return (
    <Modal open onClose={onClose} title={draft === "new" ? "Add a dish" : `Edit ${draft.name}`} wide>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="field-label">Name</label>
          <input className="input mt-1.5" value={form.name} onChange={(e) => set({ name: e.target.value })} />
        </div>
        <div>
          <label className="field-label">Category</label>
          <select className="input mt-1.5" value={form.category} onChange={(e) => set({ category: e.target.value })}>
            {CATEGORIES.slice(1).map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="field-label">Description</label>
          <textarea className="input mt-1.5" rows={2} value={form.description} onChange={(e) => set({ description: e.target.value })} />
        </div>
        <div>
          <label className="field-label">Price (₹)</label>
          <input type="number" className="input mt-1.5" value={form.price || ""} onChange={(e) => set({ price: Number(e.target.value) })} />
        </div>
        <div>
          <label className="field-label">Prep time (min)</label>
          <input type="number" className="input mt-1.5" value={form.prepMinutes || ""} onChange={(e) => set({ prepMinutes: Number(e.target.value) })} />
        </div>
        <div>
          <label className="field-label">Diet</label>
          <select className="input mt-1.5" value={form.diet} onChange={(e) => set({ diet: e.target.value as "VEG" | "NON_VEG" })}>
            <option value="VEG">Vegetarian</option>
            <option value="NON_VEG">Non-vegetarian</option>
          </select>
        </div>
        <div>
          <label className="field-label">Default spice</label>
          <select className="input mt-1.5" value={form.spice} onChange={(e) => set({ spice: Number(e.target.value) as 0 | 1 | 2 })}>
            <option value={0}>Mild</option>
            <option value={1}>Medium</option>
            <option value={2}>Hot</option>
          </select>
        </div>
        <div>
          <label className="field-label">Allergens (comma separated)</label>
          <input className="input mt-1.5" value={form.allergens.join(", ")} onChange={(e) => set({ allergens: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) })} />
        </div>
        <div>
          <label className="field-label">Card colour</label>
          <select className="input mt-1.5" value={form.hue} onChange={(e) => set({ hue: e.target.value as typeof form.hue })}>
            {HUES.map((h) => <option key={h}>{h}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="field-label">Image caption</label>
          <input className="input mt-1.5" value={form.imageCaption} onChange={(e) => set({ imageCaption: e.target.value })} />
        </div>
        <div className="md:col-span-2 rounded-2xl bg-cream-50 px-4 py-3">
          <Toggle checked={form.available} onChange={(v) => set({ available: v })} label={form.available ? "Available" : "Sold out"} />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button className="btn-outline" onClick={onClose}>Cancel</button>
        <button
          className="btn-primary"
          onClick={() => onSave(form)}
          disabled={!form.name || !form.price}
        >
          Save dish
        </button>
      </div>
    </Modal>
  );
}
