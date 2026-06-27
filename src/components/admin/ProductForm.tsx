"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { slugify } from "@/lib/utils";
import { Trash2, Upload, GripVertical, ToggleLeft, ToggleRight } from "lucide-react";
import { useToast } from "@/components/ui/Toast";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

interface SizeRow { size: string; stock: number; isActive: boolean; }
interface InitialData {
  id?: string;
  name?: string; slug?: string; description?: string; price?: number;
  category?: string; color?: string; images?: string[]; isActive?: boolean;
  sizes?: SizeRow[];
}

export default function ProductForm({ initial }: { initial?: InitialData }) {
  const router = useRouter();
  const { addToast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);

  const [name,        setName]        = useState(initial?.name || "");
  const [slug,        setSlug]        = useState(initial?.slug || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [price,       setPrice]       = useState(String(initial?.price || ""));
  const [category,    setCategory]    = useState(initial?.category || "regular-fit");
  const [color,       setColor]       = useState(initial?.color || "blanc");
  const [images,      setImages]      = useState<string[]>(initial?.images || []);
  const [isActive,    setIsActive]    = useState(initial?.isActive ?? true);
  const [sizeRows,    setSizeRows]    = useState<SizeRow[]>(
    initial?.sizes?.map((s) => ({ size: s.size, stock: s.stock, isActive: s.isActive })) ||
    SIZES.map((s) => ({ size: s, stock: 0, isActive: false }))
  );
  const [uploading,   setUploading]   = useState(false);
  const [saving,      setSaving]      = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function handleNameChange(v: string) {
    setName(v);
    if (!initial?.slug) setSlug(slugify(v));
  }

  async function handleFileUpload(files: FileList | null) {
    if (!files?.length) return;
    if (images.length >= 5) { addToast("Maximum 5 images", "error"); return; }
    setUploading(true);
    const fd = new FormData();
    Array.from(files).slice(0, 5 - images.length).forEach((f) => fd.append("images", f));
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const { paths } = await res.json();
      setImages((prev) => [...prev, ...paths]);
    } catch { addToast("Erreur upload", "error"); }
    finally { setUploading(false); }
  }

  function updateSize(idx: number, field: "stock" | "isActive", value: number | boolean) {
    setSizeRows((rows) => rows.map((r, i) => i === idx ? { ...r, [field]: value } : r));
  }

  async function handleSave() {
    if (!name || !price || !images.length) {
      addToast("Nom, prix et au moins une image requis", "error");
      return;
    }
    setSaving(true);
    setFieldErrors({});
    const body = {
      name, slug, description, price: parseFloat(price),
      category, color, images, isActive,
      sizes: sizeRows,
    };
    const url    = initial?.id ? `/api/produits/${initial.id}` : "/api/produits";
    const method = initial?.id ? "PUT" : "POST";
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        addToast(initial?.id ? "Produit mis à jour" : "Produit créé", "success");
        router.push("/admin/produits");
        return;
      }
      const data = await res.json().catch(() => null);
      if (data?.error?.fieldErrors) {
        const fe = data.error.fieldErrors as Record<string, string[]>;
        setFieldErrors(Object.fromEntries(
          Object.entries(fe).map(([k, v]) => [k, v[0] ?? ""])
        ));
        addToast("Veuillez corriger les erreurs ci-dessous.", "error");
      } else {
        const msg = typeof data?.error === "string"
          ? data.error
          : "Erreur lors de la sauvegarde";
        addToast(msg, "error");
      }
    } catch {
      addToast("Erreur réseau. Vérifiez votre connexion.", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-2xl space-y-5">
      {/* Basic info */}
      <section className="space-y-4">
        <Input label="Nom du produit *" value={name} onChange={(e) => handleNameChange(e.target.value)} error={fieldErrors.name} />
        <Input label="Slug (URL)" value={slug} onChange={(e) => setSlug(e.target.value)} error={fieldErrors.slug} />
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium uppercase tracking-wider text-[#AAA]">Catégorie *</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}
              className={`bg-[#111] border focus:border-white text-white text-sm h-12 px-4 focus:outline-none ${fieldErrors.category ? "border-[#FF4444]" : "border-[#222]"}`}>
              <option value="slim-fit">Slim Fit</option>
              <option value="regular-fit">Regular Fit</option>
              <option value="relaxed-fit">Relaxed Fit</option>
              <option value="oversize">Oversize</option>
            </select>
            {fieldErrors.category && <span className="text-xs text-[#FF4444]">{fieldErrors.category}</span>}
          </div>
          <Input label="Couleur *" value={color} onChange={(e) => setColor(e.target.value)} placeholder="blanc, noir…" error={fieldErrors.color} />
        </div>
        <Input label="Prix (DZD) *" type="number" value={price} onChange={(e) => setPrice(e.target.value)} error={fieldErrors.price} />
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium uppercase tracking-wider text-[#AAA]">Description *</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4}
            className={`bg-[#111] border focus:border-white text-white text-sm px-4 py-3 resize-none focus:outline-none transition-colors ${fieldErrors.description ? "border-[#FF4444]" : "border-[#222]"}`} />
          {fieldErrors.description && <span className="text-xs text-[#FF4444]">{fieldErrors.description}</span>}
        </div>
      </section>

      {/* Images */}
      <section className="space-y-3 border-t border-[#111] pt-4">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-[#555]">Images (max 5)</h3>
        <div
          className="border-2 border-dashed border-[#222] p-8 text-center hover:border-[#555] transition-colors cursor-pointer"
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); handleFileUpload(e.dataTransfer.files); }}
        >
          <Upload size={24} className="mx-auto text-[#333] mb-3" />
          <p className="text-[#555] text-sm">Glisser-déposer ou cliquer pour choisir</p>
          <p className="text-[#333] text-xs mt-1">PNG, JPG · max 10MB · max 5 fichiers</p>
          <input ref={fileRef} type="file" multiple accept=".png,.jpg,.jpeg" className="hidden"
            onChange={(e) => handleFileUpload(e.target.files)} />
        </div>
        {uploading && <p className="text-[#555] text-xs">Upload en cours…</p>}
        {images.length > 0 && (
          <div className="grid grid-cols-4 gap-2">
            {images.map((img, i) => (
              <div key={img} className="relative aspect-square bg-[#0A0A0A] border border-[#222] group">
                <Image src={img} alt="" fill className="object-contain p-2" />
                {i === 0 && (
                  <span className="absolute top-1 left-1 bg-white text-black text-[9px] font-bold uppercase px-1">Principal</span>
                )}
                <button
                  onClick={() => setImages((imgs) => imgs.filter((_, j) => j !== i))}
                  aria-label="Supprimer image"
                  className="absolute top-1 right-1 bg-black/80 text-[#FF4444] p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Sizes */}
      <section className="space-y-3 border-t border-[#111] pt-6">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-[#555]">Tailles &amp; Stock</h3>
        <div className="border border-[#222] divide-y divide-[#111]">
          <div className="grid grid-cols-3 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#555]">
            <span>Taille</span><span>Stock</span><span>Actif</span>
          </div>
          {sizeRows.map((row, i) => (
            <div key={row.size} className="grid grid-cols-3 items-center px-4 py-3 gap-4">
              <span className="text-white text-sm font-semibold">{row.size}</span>
              <input
                type="number"
                min={0}
                value={row.stock}
                onChange={(e) => updateSize(i, "stock", parseInt(e.target.value) || 0)}
                className="bg-[#111] border border-[#222] text-white text-sm px-3 h-9 w-20 focus:outline-none focus:border-white"
              />
              <button
                type="button"
                onClick={() => updateSize(i, "isActive", !row.isActive)}
                className={`flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors min-h-[44px] ${
                  row.isActive ? "text-white" : "text-[#444] hover:text-[#888]"
                }`}
              >
                {row.isActive ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
                <span className="hidden sm:inline">{row.isActive ? "On" : "Off"}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Visibility */}
      <section className="border-t border-[#111] pt-6">
        <button
          type="button"
          onClick={() => setIsActive((v) => !v)}
          className="flex items-center gap-3 min-h-[44px] w-full text-left"
        >
          {isActive
            ? <ToggleRight size={22} className="text-white shrink-0" />
            : <ToggleLeft  size={22} className="text-[#444] shrink-0" />}
          <span className={`text-sm transition-colors ${isActive ? "text-white" : "text-[#555]"}`}>
            Produit visible sur le site
          </span>
        </button>
      </section>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <Button onClick={handleSave} loading={saving}>Enregistrer</Button>
        <Button variant="ghost" onClick={() => router.push("/admin/produits")}>Annuler</Button>
      </div>
    </div>
  );
}
