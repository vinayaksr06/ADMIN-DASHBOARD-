import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div
      className="layout"
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#111111",
      }}
    >
      <Sidebar />

      <main
        style={{
          flex: 1,
          marginLeft: "270px",
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          background: "#111111",
        }}
      >
        <Navbar />

        <div
          style={{
            flex: 1,
            padding: "30px",
            overflowY: "auto",
            background: "#111111",
          }}
        >
          {children}
        </div>
      </main>
    </div>
  );
}

export default Layout;