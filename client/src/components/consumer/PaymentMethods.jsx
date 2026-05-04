import React, { useState, useEffect } from 'react';
import { getPayments } from '../../services/api';
import { CreditCard, History, ShieldCheck, ExternalLink, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const PaymentMethods = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const data = await getPayments();
        setPayments(data);
      } catch (err) {
        console.error("Error fetching payments", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  if (loading) return <div className="p-8 text-center animate-pulse">Loading payment history...</div>;

  return (
    <div className="space-y-10">
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black text-primary font-headline">Saved Methods</h2>
          <button className="flex items-center gap-2 text-primary font-bold text-sm bg-primary/5 px-4 py-2 rounded-full hover:bg-primary/10 transition-colors">
            <Plus size={16} /> Add Method
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-primary text-on-primary p-6 rounded-2xl shadow-lg relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-10">
                <div className="bg-white/20 p-2 rounded-lg">
                  <CreditCard size={24} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest opacity-60">Primary</span>
              </div>
              <p className="text-xl font-bold tracking-[0.2em] mb-2 text-white">•••• •••• •••• 4242</p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[8px] uppercase tracking-widest opacity-60 font-bold">Expires</p>
                  <p className="text-sm font-bold text-white">12/28</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-white">VISA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container rounded-2xl p-6 border-2 border-dashed border-outline-variant flex flex-col items-center justify-center gap-2 text-on-surface-variant hover:border-primary/40 hover:text-primary transition-all cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
              <Plus size={20} />
            </div>
            <span className="text-sm font-bold">Add new payment source</span>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-black text-primary font-headline mb-6 flex items-center gap-2">
          <History size={20} /> Payment History
        </h3>
        
        {payments.length === 0 ? (
          <div className="p-8 bg-surface-container rounded-2xl border border-outline-variant text-center opacity-60 font-bold italic">
            No transaction records found
          </div>
        ) : (
          <div className="bg-surface-container rounded-3xl overflow-hidden border border-outline-variant">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest">
                  <th className="px-6 py-4">Transaction ID</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {payments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-surface-container-high transition-colors">
                    <td className="px-6 py-4 font-bold text-sm text-on-surface-variant font-mono">
                      {payment.transactionId || payment.id.slice(0, 10).toUpperCase()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md ${
                        payment.status === 'success' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'
                      }`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-black text-primary">₹{payment.amount.toFixed(2)}</td>
                    <td className="px-6 py-4 text-xs font-bold text-on-surface-variant">
                      {new Date(payment.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
                        <ExternalLink size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="bg-secondary/10 p-6 rounded-2xl flex items-center gap-4 border border-secondary/20">
        <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
          <ShieldCheck size={24} />
        </div>
        <div>
          <h4 className="font-bold text-secondary">PCI-DSS Compliant</h4>
          <p className="text-sm text-secondary/80">Your payment information is encrypted and stored securely.</p>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethods;
