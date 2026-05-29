export function Sidebar() {
  return (
    <aside className="w-56 shrink-0 bg-gray-900 text-white flex flex-col">
      <div className="px-6 py-5 border-b border-gray-700">
        <span className="text-lg font-semibold tracking-tight">FinanceApp</span>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-1">
        <a
          href="#"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium bg-indigo-600 text-white"
        >
          Dashboard
        </a>
      </nav>
    </aside>
  );
}
