import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Toolbar from '../layout/Toolbar';
import Card from '../components/Card';
import Icon from '../components/Icon';
import Pagination from '../components/Pagination';
import { useAuth } from '../auth/AuthContext';
import { canAccessPath } from '../layout/menuConfig';
import { categories, products, type Product, type ProductStatus } from '../data/products';

type SortKey = 'name' | 'price' | 'stock' | 'updatedAt';
const PAGE_SIZES = [10, 25, 50];

const statusBadge: Record<ProductStatus, string> = {
  active: 'badge-light-success',
  draft: 'badge-light-warning',
  archived: 'badge-light-danger',
};

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const date = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

function stockTone(stock: number) {
  if (stock === 0) return 'text-danger';
  if (stock < 20) return 'text-warning';
  return '';
}

export default function ProductList() {
  const { user } = useAuth();
  const canAdd = !!user && canAccessPath('/products/add', user.role);

  // Filters, sort and page live in the URL, so a page can be bookmarked and Back works.
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const status = (params.get('status') ?? '') as ProductStatus | '';
  const sort = (params.get('sort') ?? 'name') as SortKey;
  const dir = params.get('dir') === 'desc' ? 'desc' : 'asc';
  const size = PAGE_SIZES.includes(Number(params.get('size'))) ? Number(params.get('size')) : PAGE_SIZES[0];

  const update = (changes: Record<string, string>, resetPage = true) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
        if (resetPage) next.delete('page');
        return next;
      },
      { replace: resetPage }
    );
  };

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    const rows = products.filter(
      (p) =>
        (!term || p.name.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term)) &&
        (!category || p.category === category) &&
        (!status || p.status === status)
    );
    const sign = dir === 'asc' ? 1 : -1;
    return rows.sort((a, b) => {
      const x = a[sort];
      const y = b[sort];
      return (typeof x === 'number' ? x - (y as number) : String(x).localeCompare(String(y))) * sign;
    });
  }, [q, category, status, sort, dir]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / size));
  const page = Math.min(Math.max(1, Number(params.get('page')) || 1), pageCount);
  const rows = filtered.slice((page - 1) * size, page * size);
  const from = filtered.length ? (page - 1) * size + 1 : 0;
  const to = Math.min(page * size, filtered.length);

  const toggleSort = (key: SortKey) =>
    update({ sort: key, dir: sort === key && dir === 'asc' ? 'desc' : 'asc' });

  const sortHeader = (k: SortKey, label: string, end = false) => (
    <th key={k} className={end ? 'text-end' : ''} aria-sort={sort === k ? (dir === 'asc' ? 'ascending' : 'descending') : 'none'}>
      <button type="button" className={`th-sort ${sort === k ? 'active' : ''}`} onClick={() => toggleSort(k)}>
        {label}
        <Icon name={sort === k && dir === 'desc' ? 'arrowDown' : 'arrowUp'} size={12} strokeWidth={2.4} />
      </button>
    </th>
  );

  const hasFilters = !!(q || category || status);

  return (
    <>
      <Toolbar title="Product List" crumbs={['Products', 'Product List']} actions={false} />
      <div className="content">
        <Card
          title="Products"
          subtitle={`${products.length} products in catalog`}
          toolbar={
            canAdd ? (
              <Link to="/products/add" className="btn btn-primary btn-sm">
                <Icon name="plus" size={14} strokeWidth={2.4} /> Add Product
              </Link>
            ) : (
              <span />
            )
          }
        >
          <div className="list-filters">
            <div className="search-input">
              <Icon name="search" size={16} />
              <input
                type="search"
                className="form-control"
                placeholder="Search name or SKU…"
                value={q}
                onChange={(e) => update({ q: e.target.value })}
                aria-label="Search products"
              />
            </div>
            <select
              className="form-select"
              value={category}
              onChange={(e) => update({ category: e.target.value })}
              aria-label="Filter by category"
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              className="form-select"
              value={status}
              onChange={(e) => update({ status: e.target.value })}
              aria-label="Filter by status"
            >
              <option value="">All statuses</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
            {hasFilters && (
              <button type="button" className="btn btn-light btn-sm" onClick={() => update({ q: '', category: '', status: '' })}>
                Clear filters
              </button>
            )}
          </div>

          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  {sortHeader('name', 'Product')}
                  <th>Category</th>
                  {sortHeader('price', 'Price', true)}
                  {sortHeader('stock', 'Stock', true)}
                  <th>Status</th>
                  {sortHeader('updatedAt', 'Updated')}
                </tr>
              </thead>
              <tbody>
                {rows.map((p: Product) => (
                  <tr key={p.id}>
                    <td>
                      <div className="d-flex align-center gap-3">
                        <span className="symbol symbol-40 bg-light-primary text-primary">
                          <Icon name="box" size={18} />
                        </span>
                        <div>
                          <div className="fw-semibold">{p.name}</div>
                          <div className="text-muted fs-7">{p.sku}</div>
                        </div>
                      </div>
                    </td>
                    <td>{p.category}</td>
                    <td className="text-end fw-semibold">{money.format(p.price)}</td>
                    <td className={`text-end fw-semibold ${stockTone(p.stock)}`}>
                      {p.stock === 0 ? 'Out of stock' : p.stock}
                    </td>
                    <td>
                      <span className={`badge ${statusBadge[p.status]}`}>
                        {p.status[0].toUpperCase() + p.status.slice(1)}
                      </span>
                    </td>
                    <td className="text-muted">{date.format(new Date(`${p.updatedAt}T00:00:00`))}</td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={6} className="empty-row">No products match your filters.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="list-footer">
            <div className="d-flex align-center gap-2 text-muted">
              <span>Rows per page</span>
              <select
                className="form-select form-select-sm"
                value={size}
                onChange={(e) => update({ size: e.target.value })}
                aria-label="Rows per page"
              >
                {PAGE_SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <span>
                {from}–{to} of {filtered.length}
              </span>
            </div>
            <Pagination page={page} pageCount={pageCount} onChange={(p) => update({ page: String(p) }, false)} />
          </div>
        </Card>
      </div>
    </>
  );
}
