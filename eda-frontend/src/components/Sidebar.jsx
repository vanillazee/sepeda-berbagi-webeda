const menuItems = [
  { key: "overview", label: "Overview" },
  { key: "time", label: "Time Patterns" },
  { key: "weather", label: "Weather & Environment" },
  { key: "correlation", label: "Correlation" },
];

function Sidebar({ activePage, onChangePage }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">Bike Sharing Analytics</div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.key}
            className={
              "sidebar-item" + (activePage === item.key ? " sidebar-item-active" : "")
            }
            onClick={() => onChangePage(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;