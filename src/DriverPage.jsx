import React, { useEffect, useState } from "react";
import axios from "axios";

// Theme: primary = #0b545d, secondary = #eff1e4
const primary = "#0b545d";
const secondary = "#eff1e4";

function Navbar({ onLogout }) {
  return (
    <nav className="bg-[#0b545d] text-[#eff1e4] px-6 py-4 flex justify-between items-center shadow">
      <div className="font-bold text-xl">Driver Dashboard</div>
      <div className="flex items-center gap-4">
        <img src="/profile.png" alt="Profile" className="w-8 h-8 rounded-full" />
        <button
          className="bg-[#eff1e4] text-[#0b545d] px-4 py-2 rounded font-semibold hover:bg-[#cfd2c3] transition"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

function DriverCargoList() {
  const [cargos, setCargos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [driverId, setDriverId] = useState("");
  const [statusLoading, setStatusLoading] = useState({});

  useEffect(() => {
    const storedId = localStorage.getItem("driverId");
    if (storedId) {
      setDriverId(storedId);
    } else {
      const id = prompt("Enter your Driver ID:");
      if (id) {
        setDriverId(id);
        localStorage.setItem("driverId", id);
      }
    }
  }, []);

  useEffect(() => {
    if (!driverId) return;
    setLoading(true);
    axios
      .get(`http://localhost:5000/api/driver/cargo?driverId=${driverId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      })
      .then(res => setCargos(res.data))
      .catch(() => setCargos([]))
      .finally(() => setLoading(false));
  }, [driverId]);

  const handleStatusChange = async (cargoId, status) => {
    setStatusLoading({ ...statusLoading, [cargoId]: true });
    try {
      await axios.put(
        `http://localhost:5000/api/driver/update-cargo-status?cargoId=${cargoId}&newStatus=${status}`,
        {},
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      alert("Cargo status updated!");
      axios
        .get(`http://localhost:5000/api/driver/cargo?driverId=${driverId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
        .then(res => setCargos(res.data))
        .catch(() => setCargos([]));
    } catch {
      alert("Error updating status");
    }
    setStatusLoading({ ...statusLoading, [cargoId]: false });
  };

  return (
    <div className="max-w-3xl mx-auto my-8 bg-[#0b545d] p-8 rounded-xl shadow-lg">
      <h2 className="text-[#eff1e4] text-2xl font-bold mb-6 text-center">Assigned Cargos</h2>
      {loading ? (
        <div className="text-[#eff1e4] text-center">Loading...</div>
      ) : cargos.length === 0 ? (
        <div className="text-[#eff1e4] text-center">No cargos assigned.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-xl shadow border-separate border-spacing-0">
            <thead>
              <tr className="bg-[#0b545d] text-[#eff1e4]">
                <th className="py-4 px-4 border-b-2 border-[#eff1e4] text-left rounded-tl-xl">Content</th>
                <th className="py-4 px-4 border-b-2 border-[#eff1e4] text-left">Size</th>
                <th className="py-4 px-4 border-b-2 border-[#eff1e4] text-left">Status</th>
                <th className="py-4 px-4 border-b-2 border-[#eff1e4] text-left rounded-tr-xl">Change Status</th>
              </tr>
            </thead>
            <tbody>
              {cargos.map((cargo, idx) => (
                <tr
                  key={cargo.id}
                  className={`text-[#0b545d] ${idx % 2 === 0 ? "bg-[#f7fafc]" : "bg-white"}`}
                >
                  <td className="py-3 px-4 border-b border-[#e2e8f0]">{cargo.content}</td>
                  <td className="py-3 px-4 border-b border-[#e2e8f0]">{cargo.size}</td>
                  <td className="py-3 px-4 border-b border-[#e2e8f0]">{cargo.status}</td>
                  <td className="py-3 px-4 border-b border-[#e2e8f0]">
                    <select
                      value={cargo.status || "pending"}
                      onChange={e => handleStatusChange(cargo.id, e.target.value)}
                      disabled={statusLoading[cargo.id]}
                      className="px-2 py-1 rounded-lg border border-[#0b545d] focus:outline-none text-[#0b545d]"
                    >
                      <option value="pending">Pending</option>
                      <option value="in_transmit">In Transmit</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function DriverPage() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("driverId");
    window.location.href = "/";
  };

  return (
    <div className="bg-[#eff1e4] min-h-screen">
      <Navbar onLogout={handleLogout} />
      <DriverCargoList />
    </div>
  );
}

export default DriverPage;