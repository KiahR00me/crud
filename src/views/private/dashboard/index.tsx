import type { FC } from 'hono/jsx';
import type { SessionUser } from '../../../lib/auth';

const navLink =
  'px-3 py-2.5 rounded-lg text-[0.95rem] font-medium text-slate-500 hover:bg-blue-50 hover:text-blue-600';
const navActive =
  'px-3 py-2.5 rounded-lg text-[0.95rem] font-medium bg-blue-50 text-blue-600';
const card = 'bg-white border border-slate-200 rounded-xl p-[18px]';
const th =
  'text-left p-3 border-b border-slate-200 text-slate-500 font-semibold text-[0.82rem] uppercase tracking-wide';
const td = 'text-left p-3 border-b border-slate-200';
const badge = 'inline-block px-2.5 py-1 rounded-full text-xs font-semibold';

type DashboardProps = {
  user: SessionUser;
};

export const Dashboard: FC<DashboardProps> = ({ user }) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Dashboard</title>
      <link rel="stylesheet" href="/public/css/output.css" />
      <script src="/public/js/dashboard.js" defer></script>
    </head>
    <body class="flex min-h-screen max-md:flex-col">
      <aside class="flex w-60 flex-col gap-6 border-r border-slate-200 bg-white p-5 max-md:w-full max-md:border-r-0 max-md:border-b">
        <div class="flex items-center gap-2.5 text-lg font-bold">
          <span class="h-3 w-3 rounded-full bg-blue-600"></span>
          <span>Overview</span>
        </div>
        <nav class="flex flex-col gap-1.5">
          <a href="#" class={navActive}>
            Dashboard
          </a>
          <a href="#" class={navLink}>
            Analytics
          </a>
          <a href="#" class={navLink}>
            Orders
          </a>
          <a href="#" class={navLink}>
            Settings
          </a>
        </nav>
      </aside>

      <div class="flex flex-1 flex-col">
        <header class="flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-6">
          <input
            type="search"
            placeholder="Search items..."
            class="w-[260px] max-w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm"
          />
          <div class="flex items-center gap-4">
            <div
              class="text-sm font-semibold text-slate-500"
            >
              {user.name} <span class="text-slate-400 font-normal">({user.role})</span>
            </div>
            <form action="/auth/logout" method="post">
              <button
                type="submit"
                class="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-500 hover:bg-blue-50 hover:text-blue-600"
              >
                Logout
              </button>
            </form>
          </div>
        </header>

        <main class="flex flex-col gap-6 p-6">
          <section class="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
            <div class={card}>
              <div class="mb-2 text-sm text-slate-500">Total Revenue</div>
              <div class="mb-1.5 text-2xl font-bold">$24,800</div>
              <div class="text-[0.82rem] font-semibold text-green-600">
                +12.4% from last month
              </div>
            </div>
            <div class={card}>
              <div class="mb-2 text-sm text-slate-500">Active Users</div>
              <div class="mb-1.5 text-2xl font-bold">1,420</div>
              <div class="text-[0.82rem] font-semibold text-green-600">
                +8.1% from last month
              </div>
            </div>
            <div class={card}>
              <div class="mb-2 text-sm text-slate-500">Conversion Rate</div>
              <div class="mb-1.5 text-2xl font-bold">3.8%</div>
              <div class="text-[0.82rem] font-semibold text-green-600">
                +0.5% from last month
              </div>
            </div>
          </section>

          <section class={card}>
            <div class="mb-3 text-base font-semibold">Recent Activity</div>
            <div class="overflow-x-auto">
              <table class="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th class={th}>Item</th>
                    <th class={th}>Category</th>
                    <th class={th}>Status</th>
                    <th class={th}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class={td}>Starter Kit</td>
                    <td class={td}>Hardware</td>
                    <td class={td}>
                      <span class={`${badge} bg-green-100 text-green-600`}>
                        Completed
                      </span>
                    </td>
                    <td class={td}>$120.00</td>
                  </tr>
                  <tr>
                    <td class={td}>Pro Plan</td>
                    <td class={td}>Subscription</td>
                    <td class={td}>
                      <span class={`${badge} bg-green-100 text-green-600`}>
                        Completed
                      </span>
                    </td>
                    <td class={td}>$49.00</td>
                  </tr>
                  <tr>
                    <td class={td}>Custom Setup</td>
                    <td class={td}>Service</td>
                    <td class={td}>
                      <span class={`${badge} bg-amber-100 text-amber-600`}>
                        Pending
                      </span>
                    </td>
                    <td class={td}>$250.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section class={card}>
            <div class="mb-3 text-base font-semibold">Registered Routes</div>
            <div class="overflow-x-auto">
              <table class="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th class={th}>Method</th>
                    <th class={th}>Path</th>
                  </tr>
                </thead>
                <tbody id="routes-body"></tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </body>
  </html>
);
