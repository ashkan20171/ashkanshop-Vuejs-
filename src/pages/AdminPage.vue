<template>
  <section class="container">
    <Breadcrumbs :items="[{ label: t('nav.admin') }]" />

    <div class="head">
      <div>
        <h1>{{ t('nav.admin') }}</h1>
        <p class="muted">
          {{ isFa ? 'این بخش فقط برای دمو/رزومه است و داده‌ها در مرورگر ذخیره می‌شوند.' : 'Demo/resume admin area. Data is stored in your browser.' }}
        </p>
      </div>

      <div class="actions">
        <button class="btn" type="button" @click="ps.resetCatalog()">
          {{ isFa ? 'ریست کاتالوگ' : 'Reset catalog' }}
        </button>
      </div>
    </div>

    <div class="tabs" role="tablist" aria-label="admin tabs">
      <button class="tab" :class="{ on: tab==='products' }" @click="tab='products'" type="button" role="tab">
        {{ isFa ? 'محصولات' : 'Products' }}
      </button>
      <button class="tab" :class="{ on: tab==='orders' }" @click="tab='orders'" type="button" role="tab">
        {{ isFa ? 'سفارش‌ها' : 'Orders' }}
      </button>
    </div>

    <div v-if="tab==='products'" class="panel">
      <div class="row">
        <h3>{{ isFa ? 'مدیریت محصولات' : 'Manage products' }}</h3>
        <button class="btn primary" type="button" @click="openCreate">{{ isFa ? 'محصول جدید' : 'New product' }}</button>
      </div>

      <div class="table">
        <div class="th">
          <span>#</span>
          <span>{{ isFa ? 'عنوان' : 'Title' }}</span>
          <span>{{ isFa ? 'دسته' : 'Category' }}</span>
          <span>{{ isFa ? 'قیمت' : 'Price' }}</span>
          <span>{{ isFa ? 'موجودی' : 'Stock' }}</span>
          <span></span>
        </div>

        <div class="tr" v-for="p in ps.products" :key="p.id">
          <div class="cell">
            <span class="lbl">#</span>
            <span class="mono">{{ p.id }}</span>
          </div>
          <div class="cell">
            <span class="lbl">{{ isFa ? 'عنوان' : 'Title' }}</span>
            <span class="title">{{ isFa ? p.title.fa : p.title.en }}</span>
          </div>
          <div class="cell">
            <span class="lbl">{{ isFa ? 'دسته' : 'Category' }}</span>
            <span class="muted">{{ catName(p.category) }}</span>
          </div>
          <div class="cell">
            <span class="lbl">{{ isFa ? 'قیمت' : 'Price' }}</span>
            <span class="mono">{{ money(unitPrice(p)) }}</span>
          </div>
          <div class="cell">
            <span class="lbl">{{ isFa ? 'موجودی' : 'Stock' }}</span>
            <span class="mono">{{ p.stock }}</span>
          </div>
          <div class="acts">
            <button class="icon" type="button" @click="openEdit(p)" :aria-label="isFa ? 'ویرایش' : 'Edit'">✎</button>
            <button class="icon danger" type="button" @click="remove(p.id)" :aria-label="isFa ? 'حذف' : 'Delete'">🗑</button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="panel">
      <div class="row">
        <h3>{{ isFa ? 'سفارش‌ها' : 'Orders' }}</h3>
        <span class="muted">{{ isFa ? 'برای تست، از Checkout سفارش ثبت کن.' : 'Place an order from Checkout to test.' }}</span>
      </div>

      <div v-if="!orders.list.length" class="empty">
        <p class="muted">{{ isFa ? 'هنوز سفارشی ثبت نشده.' : 'No orders yet.' }}</p>
      </div>

      <div v-else class="orders">
        <RouterLink v-for="o in orders.list" :key="o.id" class="order" :to="`/orders/${o.id}`">
          <div class="top">
            <div class="id mono">#{{ o.id }}</div>
            <div class="muted">{{ new Date(o.createdAt).toLocaleString(isFa ? 'fa-IR' : 'en-US') }}</div>
          </div>
          <div class="mid">
            <div class="muted">{{ isFa ? 'مبلغ' : 'Total' }}</div>
            <div class="mono">{{ money(o.total) }}</div>
          </div>
          <div class="mid">
            <div class="muted">{{ isFa ? 'آیتم' : 'Items' }}</div>
            <div class="mono">{{ o.items?.length || 0 }}</div>
          </div>
          <div class="go">›</div>
        </RouterLink>
      </div>
    </div>

    <div v-if="editorOpen" class="modal" role="dialog" aria-modal="true">
      <div class="sheet">
        <div class="row">
          <h3>{{ editingId ? (isFa ? 'ویرایش محصول' : 'Edit product') : (isFa ? 'محصول جدید' : 'New product') }}</h3>
          <button class="icon" type="button" @click="close">✕</button>
        </div>

        <div class="grid">
          <label class="lbl">
            <span class="muted">{{ isFa ? 'عنوان فارسی' : 'FA title' }}</span>
            <input class="input" v-model="draft.titleFa" />
          </label>
          <label class="lbl">
            <span class="muted">{{ isFa ? 'عنوان انگلیسی' : 'EN title' }}</span>
            <input class="input" v-model="draft.titleEn" />
          </label>

          <label class="lbl">
            <span class="muted">{{ isFa ? 'توضیح فارسی' : 'FA description' }}</span>
            <textarea class="ta" v-model="draft.descFa" rows="3"></textarea>
          </label>
          <label class="lbl">
            <span class="muted">{{ isFa ? 'توضیح انگلیسی' : 'EN description' }}</span>
            <textarea class="ta" v-model="draft.descEn" rows="3"></textarea>
          </label>

          <label class="lbl">
            <span class="muted">{{ isFa ? 'دسته‌بندی' : 'Category' }}</span>
            <select class="input" v-model="draft.category">
              <option v-for="c in ps.categories.filter(x=>x.id!=='all')" :key="c.id" :value="c.id">{{ isFa ? c.name.fa : c.name.en }}</option>
            </select>
          </label>

          <label class="lbl">
            <span class="muted">{{ isFa ? 'قیمت' : 'Price' }}</span>
            <input class="input" type="number" v-model.number="draft.price" min="0" />
          </label>

          <label class="lbl">
            <span class="muted">{{ isFa ? 'قیمت حراج' : 'Sale price' }}</span>
            <input class="input" type="number" v-model.number="draft.salePrice" min="0" />
          </label>

          <label class="lbl">
            <span class="muted">{{ isFa ? 'موجودی' : 'Stock' }}</span>
            <input class="input" type="number" v-model.number="draft.stock" min="0" />
          </label>

          <label class="lbl">
            <span class="muted">{{ isFa ? 'امتیاز (۰ تا ۵)' : 'Rating (0-5)' }}</span>
            <input class="input" type="number" v-model.number="draft.rating" min="0" max="5" step="0.1" />
          </label>

          <label class="lbl">
            <span class="muted">{{ isFa ? 'کلید تصویر' : 'Image key' }}</span>
            <input class="input" v-model="draft.imageKey" :placeholder="isFa ? 'مثلا: img:p1001_midnight' : 'e.g. img:p1001_midnight'" />
            <span class="hint">{{ isFa ? 'اگر خالی باشد، کارت محصول گرادینتی نمایش داده می‌شود.' : 'Leave empty to use gradient fallback.' }}</span>
          </label>
        </div>

        <div class="row foot">
          <button class="btn" type="button" @click="close">{{ isFa ? 'انصراف' : 'Cancel' }}</button>
          <button class="btn primary" type="button" @click="save">{{ isFa ? 'ذخیره' : 'Save' }}</button>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from '../composables/useToast'
import { useProductsStore } from '../stores/useProductsStore'
import { useOrdersStore } from '../stores/useOrdersStore'
import { formatMoney } from '../utils/money'
import Breadcrumbs from '../components/Breadcrumbs.vue'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const toast = useToast()
const ps = useProductsStore()
const orders = useOrdersStore()

const tab = ref('products')

function unitPrice(p){ return typeof p.salePrice === 'number' ? p.salePrice : p.price }
function money(v){ return formatMoney(v, locale.value) }
function catName(id){
  const c = ps.categories.find(x => x.id === id)
  return c ? (isFa.value ? c.name.fa : c.name.en) : id
}

function remove(id){
  ps.deleteProduct(id)
  toast.success(isFa.value ? 'حذف شد.' : 'Deleted.')
}

const editorOpen = ref(false)
const editingId = ref(null)
const draft = reactive({
  titleFa: '', titleEn: '',
  descFa: '', descEn: '',
  category: 'electronics',
  price: 0,
  salePrice: null,
  stock: 0,
  rating: 4.2,
  imageKey: ''
})

function openCreate(){
  editingId.value = null
  Object.assign(draft, {
    titleFa: 'محصول جدید',
    titleEn: 'New product',
    descFa: 'توضیح کوتاه محصول…',
    descEn: 'Short product description…',
    category: ps.categories.find(x=>x.id!=='all')?.id || 'electronics',
    price: 29.9,
    salePrice: null,
    stock: 10,
    rating: 4.3,
    imageKey: ''
  })
  editorOpen.value = true
}

function openEdit(p){
  editingId.value = p.id
  Object.assign(draft, {
    titleFa: p.title?.fa || '',
    titleEn: p.title?.en || '',
    descFa: p.description?.fa || '',
    descEn: p.description?.en || '',
    category: p.category || 'electronics',
    price: Number(p.price || 0),
    salePrice: typeof p.salePrice === 'number' ? p.salePrice : null,
    stock: Number(p.stock || 0),
    rating: Number(p.rating || 0),
    imageKey: p.imageKey || ''
  })
  editorOpen.value = true
}

function close(){ editorOpen.value = false }

function save(){
  const id = editingId.value || `p${Date.now()}`
  ps.upsertProduct({
    id,
    category: draft.category,
    title: { fa: draft.titleFa.trim() || '—', en: draft.titleEn.trim() || '—' },
    description: { fa: draft.descFa.trim() || '', en: draft.descEn.trim() || '' },
    price: Number(draft.price || 0),
    salePrice: draft.salePrice === null || draft.salePrice === '' ? undefined : Number(draft.salePrice),
    stock: Number(draft.stock || 0),
    rating: Math.min(5, Math.max(0, Number(draft.rating || 0))),
    imageKey: draft.imageKey.trim() || undefined
  })
  toast.success(isFa.value ? 'ذخیره شد.' : 'Saved.')
  editorOpen.value = false
}
</script>

<style scoped>
.head{ margin: 10px 0 14px; display:flex; align-items:flex-end; justify-content:space-between; gap: 12px; }
.muted{ color: var(--c-muted); margin: 6px 0 0; }
.actions{ display:flex; gap:10px; flex-wrap:wrap; }
.tabs{ display:flex; gap:10px; margin: 12px 0; }
.tab{
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-card) 92%, transparent);
  color: var(--c-text);
  padding: 10px 14px;
  border-radius: 18px;
  cursor:pointer;
}
.tab.on{ background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.35), rgba(59,130,246,.18)); }
.panel{ border:1px solid var(--c-border); background: var(--c-card); border-radius: 22px; padding: 14px; }
.row{ display:flex; align-items:center; justify-content:space-between; gap: 10px; flex-wrap:wrap; }
.btn{
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-card) 92%, transparent);
  color: var(--c-text);
  padding: 10px 14px;
  border-radius: 18px;
  cursor:pointer;
}
.primary{ background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7)); border:1px solid rgba(255,255,255,.18); }
.table{ margin-top: 12px; display:flex; flex-direction:column; gap: 8px; }
.th, .tr{
  display:grid;
  grid-template-columns: 1fr 2.4fr 1.4fr 1.2fr 1fr .9fr;
  gap: 10px;
  align-items:center;
}
.th{ color: var(--c-muted); font-size: 13px; padding: 8px 10px; }
.tr{
  border:1px solid var(--c-border);
  border-radius: 18px;
  padding: 10px;
  background: color-mix(in srgb, var(--c-bg) 20%, var(--c-card));
}
.title{ font-weight: 700; }
.mono{ font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; }
.acts{ display:flex; gap: 8px; justify-content:flex-end; }
.icon{
  width: 38px; height: 38px;
  border-radius: 14px;
  border:1px solid var(--c-border);
  background: transparent;
  cursor:pointer;
}
.danger{ color: #ff7b7b; }
.empty{ border:1px dashed var(--c-border); border-radius: 18px; padding: 14px; margin-top: 12px; }

.orders{ margin-top: 12px; display:grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.order{
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-bg) 20%, var(--c-card));
  border-radius: 22px;
  padding: 12px;
  text-decoration:none;
  color: var(--c-text);
  display:flex; flex-direction:column; gap: 10px;
}
.top{ display:flex; justify-content:space-between; gap: 8px; }
.mid{ display:flex; justify-content:space-between; gap: 8px; }
.go{ align-self:flex-end; color: var(--c-muted); font-size: 20px; }

.modal{
  position: fixed; inset: 0;
  background: rgba(0,0,0,.55);
  display:flex; align-items:center; justify-content:center;
  padding: 18px;
  z-index: 50;
}
.sheet{
  width: min(860px, 100%);
  border:1px solid var(--c-border);
  background: var(--c-card);
  border-radius: 24px;
  padding: 14px;
  box-shadow: var(--shadow);
}
.grid{ margin-top: 10px; display:grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.lbl{ display:flex; flex-direction:column; gap: 6px; }
.input{
  height: 42px;
  border-radius: 16px;
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-bg) 30%, var(--c-card));
  color: var(--c-text);
  padding: 0 12px;
}
.ta{
  border-radius: 16px;
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-bg) 30%, var(--c-card));
  color: var(--c-text);
  padding: 10px 12px;
  resize: vertical;
}
.hint{ color: var(--c-muted); font-size: 12px; }
.foot{ margin-top: 10px; justify-content:flex-end; }
@media (max-width: 980px){
  .orders{ grid-template-columns: 1fr 1fr; }
  .grid{ grid-template-columns: 1fr; }
  .th, .tr{ grid-template-columns: 1.2fr 2.2fr 1.4fr 1.2fr 1fr .9fr; }
}
@media (max-width: 560px){
  .orders{ grid-template-columns: 1fr; }
}

.lbl{ display:none; color: var(--c-muted); font-size: 12px; margin-bottom: 4px; }
.cell{ display:flex; flex-direction:column; gap: 2px; min-width: 0; }
@media (max-width: 760px){
  .th{ display:none; }
  .tr{ grid-template-columns: 1fr; }
  .lbl{ display:inline; }
  .acts{ justify-content:flex-start; }
}
</style>
