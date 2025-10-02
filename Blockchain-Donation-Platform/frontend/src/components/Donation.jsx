import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import DonationABI from "../abi/DonationABI.json";

const Donation = () => {
  const [account, setAccount] = useState(null);
  const [amount, setAmount] = useState("");
  const [totalDonations, setTotalDonations] = useState(0);

  const contractAddress = import.meta.env.VITE_CONTRACT_ADDRESS;

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setAccount(accounts[0]);
      } catch (err) {
        console.error("Wallet connection failed:", err);
      }
    } else {
      alert("Please install MetaMask!");
    }
  };

  const donate = async () => {
    if (!amount) return alert("Enter donation amount!");

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const donationContract = new ethers.Contract(
        contractAddress,
        DonationABI,
        signer
      );

      const tx = await donationContract.donate({
        value: ethers.parseEther(amount),
      });

      await tx.wait();
      alert("Donation successful!");
      loadTotalDonations();
      setAmount("");
    } catch (err) {
      console.error(err);
    }
  };

  const loadTotalDonations = async () => {
    if (!window.ethereum) return;
    const provider = new ethers.BrowserProvider(window.ethereum);
    const donationContract = new ethers.Contract(
      contractAddress,
      DonationABI,
      provider
    );
    const total = await donationContract.totalDonations();
    setTotalDonations(ethers.formatEther(total));
  };

  useEffect(() => {
    loadTotalDonations();
  }, []);

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "30px",
        borderRadius: "15px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
        background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ color: "#333", marginBottom: "20px" }}>
        💖 Blockchain Donation Platform
      </h1>

      {account ? (
        <p style={{ fontWeight: "bold", color: "#555" }}>
          Connected: {account.slice(0, 6)}...
          {account.slice(-4)}
        </p>
      ) : (
        <button
          onClick={connectWallet}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#6c63ff",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          Connect Wallet
        </button>
      )}

      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "20px" }}>
        <input
          type="number"
          placeholder="Amount in ETH"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            width: "150px",
          }}
        />
        <button
          onClick={donate}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#ff6584",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Donate
        </button>
      </div>

      <h3 style={{ color: "#444" }}>Total Donations: {totalDonations} ETH</h3>
    </div>
  );
};

export default Donation;
