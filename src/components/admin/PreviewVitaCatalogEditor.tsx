'use client';

import { withBasePath } from '@/lib/base-path';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Edit3,
  Images,
  Plus,
  RotateCcw,
  Tag,
  Trash2,
} from 'lucide-react';
import { VITANATURE_CATEGORIES } from '@/data/vitanature';
import {
  DemoCoupon,
  usePreviewCatalog,
} from '@/components/providers/PreviewCatalogProvider';
import { VitaNatureProduct } from '@/types';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { FormInput, SelectInput, TextareaField } from '@/components/ui/FormFields';
import { useToast } from '@/components/ui/ToastProvider';

export function PreviewVitaCatalogEditor() {
  const { showToast } = useToast();
  const {
    products,
    coupons,
    updateProduct,
    addProduct,
    deleteProduct,
    setCoupons,
    resetAll,
  } = usePreviewCatalog();

  const [categoryFilter, setCategoryFilter] = useState('all');
  const [editing, setEditing] = useState<VitaNatureProduct | null>(null);
  const [creating, setCreating] = useState(false);

  // Coupon form state
  const [newCode, setNewCode] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [newType, setNewType] = useState<'percent' | 'fixed'>('percent');
  const [newValue, setNewValue] = useState('10');
  const newMin = 500;

  const filtered =
    categoryFilter === 'all'
      ? products
      : products.filter((p) => p.categorySlug === categoryFilter);

  function handleAddCoupon(e: React.FormEvent) {
    e.preventDefault();
    const code = newCode.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    if (!code) return;
    const item: DemoCoupon = {
      id: `cpn-${Date.now()}`,
      code,
      label: newLabel.trim() || `${code} Offer`,
      discountType: newType,
      discountValue: Math.max(1, Number(newValue) || 10),
      minAmount: newMin,
      active: true,
    };
    setCoupons([item, ...coupons.filter((c) => c.code !== code)]);
    setNewCode('');
    setNewLabel('');
    showToast({
      variant: 'success',
      title: 'Discount Code Added',
      message: `${code} is now active on VitaNature product pages in this browser.`,
    });
  }

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#79A94B]/40 bg-gradient-to-r from-[#F7F9F2] to-[#FFFDF5] p-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
            Live Interactive Storefront Demo
          </p>
          <h3 className="mt-0.5 font-display text-xl font-bold text-[#174D32]">
            Edit VitaNature Products &amp; Discount Codes
          </h3>
          <p className="mt-1 text-xs text-[#667085]">
            Changes save to your browser localStorage and update the live preview product cards and detail pages immediately.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="vitanature"
            size="sm"
            onClick={() => setCreating(true)}
            iconRight={<Plus className="h-4 w-4" aria-hidden="true" />}
          >
            Add Product
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              resetAll();
              showToast({
                variant: 'info',
                title: 'Demo Catalog Reset',
                message: 'Restored all 24 default VitaNature products and discount codes.',
              });
            }}
            iconRight={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Reset Defaults
          </Button>
        </div>
      </div>

      {/* Discount Codes Section */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Tag className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
          <h4 className="font-display text-base font-bold text-[#142747]">
            Discount Codes ({coupons.length})
          </h4>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {coupons.map((c) => (
            <div
              key={c.id}
              className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${
                c.active ? 'border-emerald-200 bg-emerald-50/50' : 'border-slate-200 bg-slate-50 opacity-70'
              }`}
            >
              <div className="min-w-0">
                <p className="font-mono text-sm font-extrabold text-[#174D32]">
                  {c.code}
                </p>
                <p className="truncate text-xs text-[#667085]">
                  {c.discountType === 'percent'
                    ? `${c.discountValue}% off`
                    : `LKR ${c.discountValue.toLocaleString()} off`}{' '}
                  · min LKR {c.minAmount.toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setCoupons(
                      coupons.map((item) =>
                        item.id === c.id ? { ...item, active: !item.active } : item
                      )
                    )
                  }
                  className={`rounded-lg px-2 py-1 text-[10px] font-bold cursor-pointer ${
                    c.active
                      ? 'bg-[#2E7D32] text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {c.active ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${c.code}`}
                  onClick={() => setCoupons(coupons.filter((item) => item.id !== c.id))}
                  className="rounded-lg p-1 text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddCoupon} className="grid gap-2.5 sm:grid-cols-6 pt-2 border-t border-slate-100">
          <input
            type="text"
            placeholder="CODE (e.g. SAVE15)"
            value={newCode}
            onChange={(e) => setNewCode(e.target.value.toUpperCase())}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold uppercase focus:border-[#2E7D32] focus:outline-none sm:col-span-1"
          />
          <input
            type="text"
            placeholder="Label / Description"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2E7D32] focus:outline-none sm:col-span-2"
          />
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value as 'percent' | 'fixed')}
            className="rounded-lg border border-slate-300 px-2.5 py-2 text-xs focus:border-[#2E7D32] focus:outline-none"
          >
            <option value="percent">% Off</option>
            <option value="fixed">LKR Fixed</option>
          </select>
          <input
            type="number"
            min={1}
            placeholder="Value"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#2E7D32] focus:outline-none"
          />
          <Button type="submit" variant="primary" size="sm">
            Add Code
          </Button>
        </form>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setCategoryFilter('all')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer transition ${
            categoryFilter === 'all'
              ? 'bg-[#174D32] text-white'
              : 'bg-white border border-slate-200 text-[#142747] hover:border-[#2E7D32]'
          }`}
        >
          All ({products.length})
        </button>
        {VITANATURE_CATEGORIES.map((cat) => {
          const count = products.filter((p) => p.categorySlug === cat.slug).length;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setCategoryFilter(cat.slug)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer transition ${
                categoryFilter === cat.slug
                  ? 'bg-[#174D32] text-white'
                  : 'bg-white border border-slate-200 text-[#142747] hover:border-[#2E7D32]'
              }`}
            >
              {cat.shortTitle} ({count})
            </button>
          );
        })}
      </div>

      {/* Products Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
          >
            <div className="relative aspect-[4/3] bg-[#F7F9F2]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(product.image)}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/92 px-2 py-0.5 text-[10px] font-bold text-[#174D32] shadow-xs">
                <Images className="h-3 w-3" aria-hidden="true" />
                {Array.from(new Set([product.image, ...(product.gallery ?? [])])).length}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4 space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#79A94B]">
                {product.categoryName}
              </p>
              <h5 className="font-display text-sm font-bold text-[#174D32] line-clamp-1">
                {product.name}
              </h5>
              <p className="text-xs text-[#667085] line-clamp-2">
                {product.shortDescription}
              </p>
              <p className="font-display text-base font-extrabold text-[#142747] pt-1">
                {product.currency || 'LKR'}{' '}
                {Number(product.priceLkr ?? 0).toLocaleString()}
              </p>
              <div className="mt-auto flex items-center gap-1.5 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditing(product)}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#2E7D32] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#174D32] cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  Edit
                </button>
                <Link
                  href={`/vitanature/products/${product.slug}`}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-1.5 text-[#142747] hover:bg-slate-50"
                  title="Open product page"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    deleteProduct(product.id);
                    showToast({
                      variant: 'info',
                      title: 'Product Removed',
                      message: `${product.name} removed from demo catalog.`,
                    });
                  }}
                  aria-label={`Delete ${product.name}`}
                  className="inline-flex items-center justify-center rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit / Create Modal */}
      {(editing || creating) && (
        <ProductEditorModal
          initial={editing}
          onClose={() => {
            setEditing(null);
            setCreating(false);
          }}
          onSave={(saved) => {
            if (editing) {
              updateProduct(editing.id, saved);
              showToast({
                variant: 'success',
                title: 'Product Updated',
                message: `${saved.name} updated live in the preview storefront.`,
              });
            } else {
              addProduct(saved);
              showToast({
                variant: 'success',
                title: 'Product Created',
                message: `${saved.name} added to the preview storefront.`,
              });
            }
            setEditing(null);
            setCreating(false);
          }}
        />
      )}
    </div>
  );
}

function ProductEditorModal({
  initial,
  onClose,
  onSave,
}: {
  initial: VitaNatureProduct | null;
  onClose: () => void;
  onSave: (product: VitaNatureProduct) => void;
}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [categorySlug, setCategorySlug] = useState(
    initial?.categorySlug ?? VITANATURE_CATEGORIES[0].slug
  );
  const [priceLkr, setPriceLkr] = useState(
    initial?.priceLkr !== null && initial?.priceLkr !== undefined
      ? String(initial.priceLkr)
      : '1250'
  );
  const [netWeight, setNetWeight] = useState(initial?.netWeight ?? '250g');
  const [productForm, setProductForm] = useState(initial?.productForm ?? 'Retail Pack');
  const [packagingDetails, setPackagingDetails] = useState(
    initial?.packagingDetails ?? 'Sealed food-grade protective pouch'
  );
  const [shortDescription, setShortDescription] = useState(
    initial?.shortDescription ?? ''
  );
  const [description, setDescription] = useState(initial?.description ?? '');
  const [image, setImage] = useState(
    initial?.image ?? '/images/vitanature/hero.jpg'
  );
  const [gallery, setGallery] = useState<string[]>(
    initial?.gallery?.length ? initial.gallery : initial?.image ? [initial.image] : []
  );
  const [newImgUrl, setNewImgUrl] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cat =
      VITANATURE_CATEGORIES.find((c) => c.slug === categorySlug) ??
      VITANATURE_CATEGORIES[0];
    const cleanSlug =
      initial?.slug ??
      (name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') || `product-${Date.now()}`);
    const cleanCover = image.trim() || '/images/vitanature/hero.jpg';
    const cleanGallery = Array.from(
      new Set([cleanCover, ...gallery.map((g) => g.trim()).filter(Boolean)])
    );
    onSave({
      id: initial?.id ?? `vn-custom-${Date.now()}`,
      name: name.trim(),
      slug: cleanSlug,
      categorySlug: cat.slug,
      categoryName: cat.name,
      shortDescription: shortDescription.trim(),
      description: description.trim() || shortDescription.trim(),
      ingredients: initial?.ingredients ?? '100% Natural Sri Lankan Ingredients.',
      productForm: productForm.trim(),
      netWeight: netWeight.trim() || null,
      packagingDetails: packagingDetails.trim() || null,
      variants: initial?.variants ?? ['250g Pack', '500g Pack'],
      storageInformation:
        initial?.storageInformation ?? 'Store in a cool, dry place.',
      nutritionalInformation: initial?.nutritionalInformation ?? null,
      batchTraceability: initial?.batchTraceability ?? 'Batch coded.',
      image: cleanCover,
      imageAlt: name.trim(),
      gallery: cleanGallery,
      priceLkr: Number.isFinite(Number(priceLkr)) ? Math.max(0, Number(priceLkr)) : 0,
      currency: 'LKR',
      marketAvailability: initial?.marketAvailability ?? 'both',
      publicationStatus: 'published',
      regulatoryCategory: initial?.regulatoryCategory ?? 'ordinary_food',
      approvalStatus: 'approved',
    });
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      title={initial ? `Edit: ${initial.name}` : 'Add Demo VitaNature Product'}
      maxWidthClass="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <FormInput
            id="demo-prod-name"
            label="Product Title"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <SelectInput
            id="demo-prod-cat"
            label="Category"
            value={categorySlug}
            onChange={(e) => setCategorySlug(e.target.value)}
            options={VITANATURE_CATEGORIES.map((c) => ({
              value: c.slug,
              label: c.name,
            }))}
          />
          <FormInput
            id="demo-prod-price"
            label="Price (LKR)"
            type="number"
            min={0}
            required
            value={priceLkr}
            onChange={(e) => setPriceLkr(e.target.value)}
          />
          <FormInput
            id="demo-prod-weight"
            label="Net Weight / Pack Size"
            value={netWeight}
            onChange={(e) => setNetWeight(e.target.value)}
          />
          <FormInput
            id="demo-prod-form"
            label="Product Form"
            value={productForm}
            onChange={(e) => setProductForm(e.target.value)}
          />
          <FormInput
            id="demo-prod-pack"
            label="Packaging Details"
            value={packagingDetails}
            onChange={(e) => setPackagingDetails(e.target.value)}
          />
        </div>

        <TextareaField
          id="demo-prod-short"
          label="Short Description"
          rows={2}
          required
          value={shortDescription}
          onChange={(e) => setShortDescription(e.target.value)}
        />
        <TextareaField
          id="demo-prod-desc"
          label="Full Description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <FormInput
          id="demo-prod-cover"
          label="Cover Image URL (Packaging Photo)"
          required
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        {/* Gallery */}
        <div className="rounded-xl border border-[#79A94B]/30 bg-[#F7F9F2] p-3.5 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#174D32]">
            Gallery Images ({gallery.length}) — Click &ldquo;Set Cover&rdquo; to change cover photo
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {gallery.map((url, idx) => {
              const isCover = url === image;
              return (
                <div
                  key={`${url}-${idx}`}
                  className={`rounded-lg border bg-white p-1.5 space-y-1.5 ${
                    isCover ? 'border-[#2E7D32] ring-1 ring-[#2E7D32]/30' : 'border-slate-200'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(url)}
                    alt={`Photo ${idx + 1}`}
                    className="h-14 w-full rounded object-cover"
                  />
                  <div className="flex items-center justify-between gap-1">
                    <button
                      type="button"
                      onClick={() => setImage(url)}
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                        isCover ? 'bg-[#2E7D32] text-white' : 'bg-slate-100 text-[#174D32]'
                      }`}
                    >
                      {isCover ? 'Cover' : 'Set Cover'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setGallery((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-red-600 p-0.5 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newImgUrl}
              onChange={(e) => setNewImgUrl(e.target.value)}
              placeholder="/images/vitanature/products/... or https://..."
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs focus:border-[#2E7D32] focus:outline-none"
            />
            <Button
              type="button"
              variant="vitanature"
              size="sm"
              onClick={() => {
                const clean = newImgUrl.trim();
                if (!clean) return;
                setGallery((prev) => (prev.includes(clean) ? prev : [...prev, clean]));
                setNewImgUrl('');
              }}
            >
              Add Photo
            </Button>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="vitanature" size="sm">
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  );
}
