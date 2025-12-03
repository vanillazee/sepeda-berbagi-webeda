import Sidebar from "./Sidebar";
import Header from "./Header";
import "./layout.css"; // kita bikin nanti

function Layout({ activePage, onChangePage, children }) {
  return (
    <div className="app-root">
      <Sidebar activePage={activePage} onChangePage={onChangePage} />
      <div className="app-main">
        <Header />
        <div className="app-content">{children}</div>
      </div>
    </div>
  );
}

export default Layout;