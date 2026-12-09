type RouteInfo = { method: string; path: string };

function addRow(tbody: HTMLTableSectionElement, values: string[]) {
  const row = document.createElement('tr');

  for (const value of values) {
    const cell = document.createElement('td');
    cell.className = 'text-left p-3 border-b border-slate-200';
    cell.textContent = value;
    row.append(cell);
  }

  tbody.append(row);
}

async function loadRoutes() {
  const tbody = document.querySelector<HTMLTableSectionElement>('#routes-body');
  if (!tbody) return;

  const response = await fetch('/api/routes');

  if (!response.ok) {
    addRow(tbody, ['Error', `Could not load routes (${response.status})`]);
    return;
  }

  const routes: RouteInfo[] = await response.json();
  for (const route of routes) {
    addRow(tbody, [route.method, route.path]);
  }
}

loadRoutes();
