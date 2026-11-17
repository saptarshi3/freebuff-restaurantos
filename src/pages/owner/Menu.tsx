import { useMemo, useState } from "react";
import { Plus, Pencil, Search, Trash2 } from "lucide-react";
import { PageHeader, Toggle, Modal, VegDot, HUE_BG } from "@/components/common/ui";
import { useStore } from "@/store/useStore";
import { rupee } from "@/utils/format";
import type { MenuItem } from "@/types";

const CATEGORIES = ["All dishes", "Starters", "Main course", "Breads", "Drinks", "Desserts"];
const HUES = ["green", "amber", "blue", "red", "purple", "orange"] as const;

const emptyDraft: Omit<MenuItem, "id"> = {
  name: "", description: "", category: "Starters", price: 0, diet: "VEG", available: true,
  spice: 0, prepMinutes: 15, allergens: [], variants: [], addOns: [],
  hue: "green", imageCaption: "Freshly prepared",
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

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="Your menu"
        subtitle="Add dishes, update prices, and control what's available today."
        action={
          <button className="btn-primary" onClick={() => setEditing("new")}>
            <Plus className="h-4 w-4" /> Add a dish
          </button>
        }
      />

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <div className="relative min-w-[260px] flex-1 md:max-w-md">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            className="input pl-10"
            placeholder="Search dishes"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                cat === c ? "bg-brand-100 text-brand-800" : "bg-white text-ink-700 hover:bg-gray-50 border border-gray-100"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="card mt-6 p-6">
        <h2 className="text-xl font-bold">Menu items</h2>
        <p className="text-sm text-ink-500">Prices shown in ₹ · Changes are saved to your live customer menu</p>

        <div className="mt-4 hidden grid-cols-12 gap-4 border-b border-gray-100 pb-3 text-xs font-bold uppercase tracking-wide text-ink-400 md:grid">
          <div className="col-span-6">Dish</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-1">Price</div>
          <div className="col-span-2">Available</div>
          <div className="col-span-1">Action</div>
        </div>

        <div className="divide-y divide-gray-100">
          {filtered.map((m) => (
            <div key={m.id} className="grid grid-cols-2 items-center gap-4 py-4 md:grid-cols-12">
              <div className="col-span-2 flex items-center gap-4 md:col-span-6">
                <div className={`flex h-14 w-16 shrink-0 items-center justify-center rounded-xl text-xl font-extrabold ${HUE_BG[m.hue]}`}>
                  <span className="text-xs">•</span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-bold">
                    <VegDot diet={m.diet} /> {m.name}
                  </div>
                  <div className="truncate text-sm text-ink-500">{m.description}</div>
                </div>
              </div>
              <div className="text-sm text-ink-700 md:col-span-2">{m.category}</div>
              <div className="font-bold md:col-span-1">{rupee(m.price)}</div>
              <div className="md:col-span-2">
                <Toggle
                  checked={m.available}
                  onChange={(v) => s.updateMenuItem(m.id, { available: v })}
                  label={m.available ? "Available" : "Sold out"}
                />
              </div>
              <div className="flex gap-1 md:col-span-1">
                <button className="p-2 font-bold text-brand-700 hover:underline" onClick={() => setEditing(m)}>
                  <Pencil className="h-4 w-4" /> Edit
                </button>
                <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg" onClick={() => setDeleting(m)} title="Delete">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-900">
          Guests see the latest availability when they open the QR menu. Sold-out dishes cannot be added to a new order.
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
            className="btn-primary bg-red-600 hover:bg-red-700"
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
  draft, onClose, onSave,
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
          <label className="text-sm font-semibold">Name</label>
          <input className="input mt-1.5" value={form.name} onChange={(e) => set({ name: e.target.value })} />
        </div>
        <div>
          <label className="text-sm font-semibold">Category</label>
          <select className="input mt-1.5" value={form.category} onChange={(e) => set({ category: e.target.value })}>
            {CATEGORIES.slice(1).map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-semibold">Description</label>
          <textarea className="input mt-1.5" rows={2} value={form.description} onChange={(e) => set({ description: e.target.value })} />
        </div>
        <div>
          <label className="text-sm font-semibold">Price (₹)</label>
          <input type="number" className="input mt-1.5" value={form.price || ""} onChange={(e) => set({ price: Number(e.target.value) })} />
        </div>
        <div>
          <label className="text-sm font-semibold">Prep time (min)</label>
          <input type="number" className="input mt-1.5" value={form.prepMinutes || ""} onChange={(e) => set({ prepMinutes: Number(e.target.value) })} />
        </div>
        <div>
          <label className="text-sm font-semibold">Diet</label>
          <select className="input mt-1.5" value={form.diet} onChange={(e) => set({ diet: e.target.value as "VEG" | "NON_VEG" })}>
            <option value="VEG">Vegetarian</option>
            <option value="NON_VEG">Non-vegetarian</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold">Default spice</label>
          <select className="input mt-1.5" value={form.spice} onChange={(e) => set({ spice: Number(e.target.value) as 0 | 1 | 2 })}>
            <option value={0}>Mild</option>
            <option value={1}>Medium</option>
            <option value={2}>Hot</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold">Allergens (comma separated)</label>
          <input className="input mt-1.5" value={form.allergens.join(", ")} onChange={(e) => set({ allergens: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) })} />
        </div>
        <div>
          <label className="text-sm font-semibold">Card colour</label>
          <select className="input mt-1.5" value={form.hue} onChange={(e) => set({ hue: e.target.value as typeof form.hue })}>
            {HUES.map((h) => <option key={h}>{h}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-semibold">Image caption</label>
          <input className="input mt-1.5" value={form.imageCaption} onChange={(e) => set({ imageCaption: e.target.value })} />
        </div>
        <div className="md:col-span-2">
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
