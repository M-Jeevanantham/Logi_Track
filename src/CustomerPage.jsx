import React, { useState } from "react";
import axios from "axios";

function CustomerPage() {
  const [cargoId, setCargoId] = useState("");
  const [cargoDetails, setCargoDetails] = useState(null);
  const [cargoStatus, setCargoStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDetails = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5000/api/customer/cargo-details?cargoId=${cargoId}`,
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setCargoDetails(res.data);
    } catch {
      setCargoDetails(null);
      alert("Error fetching cargo details");
    }
    setLoading(false);
  };

  const handleStatus = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:5000/api/customer/cargo-status?cargoId=${cargoId}`,
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setCargoStatus(res.data.status || res.data);
    } catch {
      setCargoStatus("");
      alert("Error fetching cargo status");
    }
    setLoading(false);
  };

  return (
    <div className="bg-[#eff1e4] min-h-screen flex flex-col items-center pt-12">
      <div className="bg-[#0b545d] p-8 rounded-xl shadow-lg max-w-md w-full">
        <h2 className="text-[#eff1e4] text-2xl font-bold mb-6 text-center">
          Check Cargo Status
        </h2>
        <input
          type="number"
          placeholder="Enter Cargo ID"
          value={cargoId}
          onChange={(e) => setCargoId(e.target.value)}
          className="w-full mb-4 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none placeholder-[#eff1e4] text-[#eff1e4]"
        />
        <div className="flex gap-4 mb-4">
          <button
            onClick={handleDetails}
            disabled={loading || !cargoId}
            className="bg-[#eff1e4] text-[#0b545d] px-4 py-2 rounded-lg font-bold shadow hover:bg-[#cfd2c3] transition w-1/2"
          >
            Get Details
          </button>
          <button
            onClick={handleStatus}
            disabled={loading || !cargoId}
            className="bg-[#eff1e4] text-[#0b545d] px-4 py-2 rounded-lg font-bold shadow hover:bg-[#cfd2c3] transition w-1/2"
          >
            Get Status
          </button>
        </div>
        {cargoDetails && (
          <div className="bg-white rounded-lg p-4 shadow mb-4 text-[#0b545d]">
            <h3 className="font-bold mb-2">Cargo Details</h3>
            <div>Content: {cargoDetails.content}</div>
            <div>Size: {cargoDetails.size}</div>
            <div>Status: {cargoDetails.status}</div>
          </div>
        )}
        {cargoStatus && (
          <div className="bg-white rounded-lg p-4 shadow text-[#0b545d]">
            <h3 className="font-bold mb-2">Cargo Status</h3>
            <div>{cargoStatus}</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CustomerPage;