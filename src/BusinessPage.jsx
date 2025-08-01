import React, { useState, useEffect } from "react";
import axios from "axios";

// Theme: primary = #0b545d, secondary = #eff1e4

function Navbar({ onLogout }) {
  return (
    <nav className="bg-[#0b545d] text-[#eff1e4] px-6 py-4 flex justify-between items-center shadow">
      <div className="font-bold text-xl">Business Dashboard</div>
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

function AddCargo({ onCargoAdded }) {
  const [form, setForm] = useState({
    content: "",
    size: "",
    status: "Pending",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/business/cargo", form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      alert("Cargo added!");
      setForm({ content: "", size: "", status: "Pending" });
      onCargoAdded();
    } catch (err) {
      alert("Error adding cargo");
    }
    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#eff1e4] p-8 rounded-xl max-w-md mx-auto my-8 shadow-lg"
    >
      <h2 className="text-[#0b545d] text-2xl font-bold mb-6 text-center">Add Cargo</h2>
      <input
        name="content"
        placeholder="Content"
        value={form.content}
        onChange={handleChange}
        required
        className="w-full mb-4 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none placeholder-[#0b545d] text-[#0b545d]"
      />
      <input
        name="size"
        placeholder="Size"
        value={form.size}
        onChange={handleChange}
        required
        className="w-full mb-4 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none placeholder-[#0b545d] text-[#0b545d]"
      />
      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        className="w-full mb-4 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none placeholder-[#0b545d] text-[#0b545d]"
      >
        <option value="Pending">Pending</option>
        <option value="Assigned">Assigned</option>
        <option value="Delivered">Delivered</option>
      </select>
      <button
        type="submit"
        disabled={loading}
        className="bg-[#0b545d] text-[#eff1e4] px-4 py-2 rounded-lg font-bold w-full shadow hover:bg-[#083c42] transition"
      >
        {loading ? "Adding..." : "Add Cargo"}
      </button>
    </form>
  );
}

function CargoList() {
  const [cargos, setCargos] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [assigning, setAssigning] = useState({});
  const [showDrivers, setShowDrivers] = useState(false);

  const fetchCargos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/business/cargo", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      setCargos(res.data);
    } catch {
      setCargos([]);
    }
  };

  const fetchDrivers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/business/drivers", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      setDrivers(res.data);
    } catch {
      setDrivers([]);
    }
  };

  useEffect(() => {
    fetchCargos();
    fetchDrivers();
  }, []);

  const assignDriver = async (cargoId, driverId) => {
    setAssigning({ ...assigning, [cargoId]: true });
    try {
      await axios.post(
        `http://localhost:5000/api/business/assign-cargo?cargoId=${cargoId}&driverId=${driverId}`,
        {},
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      alert("Driver assigned!");
      fetchCargos();
    } catch {
      alert("Error assigning driver");
    }
    setAssigning({ ...assigning, [cargoId]: false });
  };

  return (
    <div className="max-w-4xl mx-auto my-8 bg-[#0b545d] p-8 rounded-xl shadow-lg">
      <h2 className="text-[#eff1e4] text-2xl font-bold mb-6 text-center">Cargos</h2>
      <button
        className="bg-[#eff1e4] text-[#0b545d] px-4 py-2 rounded-lg font-bold mb-4 shadow hover:bg-[#cfd2c3] transition"
        onClick={() => setShowDrivers(!showDrivers)}
      >
        {showDrivers ? "Hide Drivers" : "View Drivers"}
      </button>
      {showDrivers && (
        <div className="mb-6 bg-white rounded-lg p-4 shadow">
          <h3 className="text-[#0b545d] font-bold mb-2">Drivers List</h3>
          {drivers.length === 0 ? (
            <div className="text-[#0b545d]">No drivers found.</div>
          ) : (
            <ul>
              {drivers.map(driver => (
                <li key={driver.id} className="text-[#0b545d] mb-1">
                  {driver.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {cargos.length === 0 ? (
        <div className="text-[#eff1e4]">No cargos found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-xl shadow border-separate border-spacing-0">
            <thead>
              <tr className="bg-[#0b545d] text-[#eff1e4]">
                <th className="py-4 px-4 border-b-2 border-[#eff1e4] text-left rounded-tl-xl">Content</th>
                <th className="py-4 px-4 border-b-2 border-[#eff1e4] text-left">Size</th>
                <th className="py-4 px-4 border-b-2 border-[#eff1e4] text-left">Status</th>
                <th className="py-4 px-4 border-b-2 border-[#eff1e4] text-left rounded-tr-xl">Assign Driver</th>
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
                      defaultValue=""
                      onChange={e => assignDriver(cargo.id, e.target.value)}
                      disabled={assigning[cargo.id]}
                      className="px-2 py-1 rounded-lg border border-[#0b545d] focus:outline-none"
                    >
                      <option value="" disabled>
                        Assign Driver
                      </option>
                      {drivers.map(driver => (
                        <option key={driver.id} value={driver.id}>
                          {driver.name}
                        </option>
                      ))}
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

function BusinessPage() {
  const [page, setPage] = useState("add");
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/";
  };

  const [refresh, setRefresh] = useState(false);

  return (
    <div className="bg-[#eff1e4] min-h-screen">
      <Navbar onLogout={handleLogout} />
      <div className="flex justify-center gap-6 mt-6">
        <button
          className={`px-6 py-2 rounded-lg font-bold shadow transition ${
            page === "add"
              ? "bg-[#0b545d] text-[#eff1e4]"
              : "bg-[#eff1e4] text-[#0b545d] border border-[#0b545d]"
          }`}
          onClick={() => setPage("add")}
        >
          Add Cargo
        </button>
        <button
          className={`px-6 py-2 rounded-lg font-bold shadow transition ${
            page === "list"
              ? "bg-[#0b545d] text-[#eff1e4]"
              : "bg-[#eff1e4] text-[#0b545d] border border-[#0b545d]"
          }`}
          onClick={() => setPage("list")}
        >
          View Cargos
        </button>
      </div>
      {page === "add" ? (
        <AddCargo onCargoAdded={() => setRefresh(r => !r)} />
      ) : (
        <CargoList key={refresh} />
      )}
    </div>
  );
}

export default BusinessPage;