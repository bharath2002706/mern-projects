import React, { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const AdminSellersPage = () => {
  const [sellers, setSellers] = useState([]);
  const [loggedInUsers, setLoggedInUsers] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchSellers();
    fetchLoggedInUsers();
  }, []);

  const fetchSellers = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/sellers");
      setSellers(res.data);
    } catch (err) {
      console.error("Error fetching sellers:", err);
    }
  };

  const fetchLoggedInUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/logins");
      setLoggedInUsers(res.data);
    } catch (err) {
      console.error("Error fetching logged in users:", err);
    }
  };

  const deleteSeller = async (id) => {
    if (window.confirm("Are you sure you want to delete this seller?")) {
      try {
        await axios.delete(`http://localhost:3001/api/sellers/${id}`);
        fetchSellers();
      } catch (err) {
        console.error("Error deleting seller:", err);
      }
    }
  };

  const deleteLoggedInUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this login record?")) {
      try {
        await axios.delete(`http://localhost:3001/api/logins/${id}`);
        fetchLoggedInUsers();
      } catch (err) {
        console.error("Error deleting login record:", err);
      }
    }
  };

  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text("Flipkart Seller Report", 14, 20);

    const tableColumn = ["Full Name", "Email", "Mobile", "GST"];
    const tableRows = sellers.map((s) => [
      s.fullName,
      s.email,
      s.mobile,
      s.gst || "N/A",
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 30,
    });

    doc.save("sellers-report.pdf");
  };

  const handleSearch = (e) => {
    setSearchText(e.target.value);
  };

  const filteredSellers = sellers.filter((s) =>
    [s.fullName, s.email, s.mobile]
      .join(" ")
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <img
          src="https://static-assets-web.flixcart.com/www/linchpin/fk-cp-zion/img/flipkart-plus_8d85f4.png"
          alt="Flipkart"
          style={styles.logo}
        />
        <h1 style={styles.headerTitle}>Flipkart Seller Admin Panel</h1>
      </div>

      <h2 style={styles.pageTitle}>🧾 Admin Seller Dashboard</h2>

      {/* PDF Button & Search Bar */}
      <div style={styles.toolbar}>
        <button style={styles.pdfButton} onClick={exportToPDF}>
          📥 Download Sellers PDF
        </button>
        <input
          type="text"
          value={searchText}
          onChange={handleSearch}
          placeholder="🔍 Search by name, email or mobile…"
          style={styles.searchInput}
        />
      </div>

      {/* Logged-in Users */}
      <div style={styles.cardSection}>
        <h3 style={styles.sectionTitle}>🧑‍💻 Recently Logged-in Users</h3>
        <ul style={styles.loginList}>
          {loggedInUsers.length > 0 ? (
            loggedInUsers.map((user) => (
              <li key={user._id} style={styles.loginItem}>
                <div>
                  <strong>👤 {user.fullName}</strong> 📧 {user.email}
                  <br />
                  <span style={styles.loginTime}>
                    ⏱ {new Date(user.loginTime).toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={() => deleteLoggedInUser(user._id)}
                  style={styles.btnDeleteSmall}
                >
                  🗑️ Delete
                </button>
              </li>
            ))
          ) : (
            <li style={{ padding: "10px", color: "#999" }}>
              No logins recorded yet.
            </li>
          )}
        </ul>
      </div>

      {/* Sellers Table */}
      <div style={styles.cardSection}>
        <h3 style={styles.sectionTitle}>📋 All Registered Sellers</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>👤 Full Name</th>
              <th style={styles.th}>📧 Email</th>
              <th style={styles.th}>📱 Mobile</th>
              <th style={styles.th}>🧾 GST</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredSellers.length > 0 ? (
              filteredSellers.map((s) => (
                <tr key={s._id}>
                  <td style={styles.td}>{s.fullName}</td>
                  <td style={styles.td}>{s.email}</td>
                  <td style={styles.td}>{s.mobile}</td>
                  <td style={styles.td}>{s.gst || "N/A"}</td>
                  <td style={styles.td}>
                    <button
                      onClick={() => deleteSeller(s._id)}
                      style={styles.btnDelete}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={styles.noData}>
                  No matching sellers.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Inline Styles
const styles = {
  container: {
    maxWidth: "1200px",
    margin: "2rem auto",
    padding: "1rem",
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    backgroundColor: "#2874f0",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: "8px",
  },
  logo: { height: "36px" },
  headerTitle: { fontSize: "1.5rem", fontWeight: 600 },
  pageTitle: {
    fontSize: "1.6rem",
    fontWeight: "bold",
    color: "#2874f0",
    margin: "1.5rem 0",
  },
  toolbar: {
    display: "flex",
    alignItems: "center",
    marginBottom: "1.5rem",
    gap: "12px",
  },
  pdfButton: {
    backgroundColor: "#2874f0",
    color: "#fff",
    padding: "8px 14px",
    border: "none",
    borderRadius: "5px",
    fontSize: "0.9rem",
    cursor: "pointer",
  },
  searchInput: {
    flex: 1,
    padding: "8px 12px",
    fontSize: "1rem",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  cardSection: {
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0 1px 8px rgba(0, 0, 0, 0.06)",
    padding: "18px",
    marginBottom: "2rem",
  },
  sectionTitle: { fontSize: "1.2rem", marginBottom: "12px", color: "#333" },
  loginList: {
    listStyle: "none",
    padding: 0,
    maxHeight: "260px",
    overflowY: "auto",
  },
  loginItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    backgroundColor: "#f9f9f9",
    borderRadius: "6px",
    marginBottom: "6px",
    border: "1px solid #eee",
  },
  loginTime: { fontSize: "0.85rem", color: "#666" },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "8px",
  },
  th: {
    padding: "10px",
    backgroundColor: "#f1faff",
    color: "#1c1c1c",
    textAlign: "left",
    borderBottom: "2px solid #ccc",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #eee",
  },
  noData: {
    textAlign: "center",
    padding: "12px",
    color: "#888",
  },
  btnDelete: {
    padding: "6px 10px",
    backgroundColor: "#e53935",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  btnDeleteSmall: {
    padding: "4px 8px",
    backgroundColor: "#f44336",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    fontSize: "0.8rem",
    cursor: "pointer",
  },
};

export default AdminSellersPage;
