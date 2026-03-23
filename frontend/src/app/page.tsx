"use client";

import { useState } from 'react';
import { UploadCloud, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: string;
  category: string;
  gst_matched: boolean;
  gst_amount: number;
  confidence_score: number;
}

export default function Dashboard() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const processStatement = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post('http://127.0.0.1:8000/api/process-bank-statement', formData);
      setTransactions(res.data);
    } catch (error) {
      console.error("Error processing statement:", error);
    } finally {
      setLoading(false);
    }
  };

  const pendingApprovals = transactions.filter(t => t.confidence_score < 0.8).length;
  const gstMismatches = transactions.filter(t => !t.gst_matched && t.type === 'DEBIT' && t.category !== 'Bank Fees').length;

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">Virtual <span className="gradient-text">CA</span></h1>
            <p className="text-slate-400 mt-2 text-lg">Your Autonomous Compliance Agent</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative group cursor-pointer">
              <label className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 transition px-6 py-3 rounded-xl font-medium shadow-lg shadow-blue-500/20 cursor-pointer">
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <UploadCloud className="w-5 h-5" />}
                <span>{loading ? "Processing..." : file ? file.name : "Select Statement"}</span>
                <input type="file" className="hidden" accept=".csv" onChange={handleFileUpload} />
              </label>
            </div>
            {file && !loading && (
              <button onClick={processStatement} className="bg-emerald-600 hover:bg-emerald-500 transition px-6 py-3 rounded-xl font-medium shadow-lg shadow-emerald-500/20">
                Run Agent
              </button>
            )}
          </div>
        </header>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-2xl flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <h3 className="text-slate-400 font-medium pb-2">Total Transactions</h3>
              <CheckCircle className="text-blue-400 w-5 h-5" />
            </div>
            <p className="text-4xl font-bold mt-4">{transactions.length}</p>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass p-6 rounded-2xl flex flex-col justify-between border-orange-500/30">
            <div className="flex justify-between items-start">
              <h3 className="text-slate-400 font-medium pb-2">Pending Approvals</h3>
              <AlertTriangle className="text-orange-400 w-5 h-5" />
            </div>
            <p className="text-4xl font-bold mt-4 text-orange-400">{pendingApprovals}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass p-6 rounded-2xl flex flex-col justify-between border-rose-500/30">
            <div className="flex justify-between items-start">
              <h3 className="text-slate-400 font-medium pb-2">GST Mismatches</h3>
              <AlertTriangle className="text-rose-400 w-5 h-5" />
            </div>
            <p className="text-4xl font-bold mt-4 text-rose-400">{gstMismatches}</p>
          </motion.div>
        </div>

        {/* Transaction Ledger */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="glass mt-12 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-slate-700/50">
            <h2 className="text-2xl font-bold">Recent Categorizations</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-800/50 text-slate-400 text-sm">
                <tr>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Description</th>
                  <th className="px-6 py-4 font-medium">Category</th>
                  <th className="px-6 py-4 font-medium">Amount</th>
                  <th className="px-6 py-4 font-medium">GST Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                      No data available. Upload a bank statement to begin.
                    </td>
                  </tr>
                ) : (
                  transactions.slice(0, 10).map((txn, i) => (
                    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.05 }} key={txn.id} className="hover:bg-slate-800/30 transition">
                      <td className="px-6 py-4">{txn.date}</td>
                      <td className="px-6 py-4 max-w-[200px] truncate">{txn.description}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${txn.confidence_score < 0.8 ? 'bg-orange-500/20 text-orange-400' : 'bg-blue-500/20 text-blue-400'}`}>
                          {txn.category}
                        </span>
                      </td>
                      <td className={`px-6 py-4 font-medium ${txn.type === 'CREDIT' ? 'text-emerald-400' : ''}`}>
                        {txn.type === 'CREDIT' ? '+' : '-'}₹{txn.amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        {txn.type === 'CREDIT' || txn.category === 'Bank Fees' ? (
                          <span className="text-slate-500 text-sm">N/A</span>
                        ) : txn.gst_matched ? (
                          <span className="text-emerald-400 text-sm flex items-center"><CheckCircle className="w-4 h-4 mr-1"/> Matched</span>
                        ) : (
                          <span className="text-rose-400 text-sm flex items-center"><AlertTriangle className="w-4 h-4 mr-1"/> Flagged</span>
                        )}
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
