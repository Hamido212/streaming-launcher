"use client";

import { useState } from "react";
import { Calendar, DollarSign, Plus, Trash2, AlertCircle } from "lucide-react";

interface Subscription {
  id: string;
  service: string;
  cost: number;
  expirationDate: string;
  autoRenew: boolean;
}

const initialSubscriptions: Subscription[] = [
  {
    id: "1",
    service: "Netflix Premium",
    cost: 19.99,
    expirationDate: "2026-03-15",
    autoRenew: true,
  },
  {
    id: "2",
    service: "Amazon Prime",
    cost: 14.99,
    expirationDate: "2026-04-01",
    autoRenew: true,
  },
  {
    id: "3",
    service: "YouTube Premium",
    cost: 11.99,
    expirationDate: "2026-02-28",
    autoRenew: false,
  },
];

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    service: "",
    cost: "",
    expirationDate: "",
    autoRenew: false,
  });

  const totalCost = subscriptions.reduce((sum, sub) => sum + sub.cost, 0);

  const addSubscription = (e: React.FormEvent) => {
    e.preventDefault();
    const newSub: Subscription = {
      id: Date.now().toString(),
      service: formData.service,
      cost: parseFloat(formData.cost),
      expirationDate: formData.expirationDate,
      autoRenew: formData.autoRenew,
    };
    setSubscriptions([...subscriptions, newSub]);
    setFormData({ service: "", cost: "", expirationDate: "", autoRenew: false });
    setShowForm(false);
  };

  const removeSubscription = (id: string) => {
    setSubscriptions(subscriptions.filter((sub) => sub.id !== id));
  };

  const getDaysUntilExpiration = (date: string) => {
    const expDate = new Date(date);
    const today = new Date();
    const diffTime = expDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Subscriptions
          </h1>
          <p className="text-gray-600">
            Track your streaming subscriptions and costs
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Subscription
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-8 h-8 text-green-500" />
            <h3 className="text-lg font-semibold text-gray-700">
              Monthly Cost
            </h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">
            ${totalCost.toFixed(2)}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-8 h-8 text-blue-500" />
            <h3 className="text-lg font-semibold text-gray-700">
              Active Subscriptions
            </h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">
            {subscriptions.length}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle className="w-8 h-8 text-orange-500" />
            <h3 className="text-lg font-semibold text-gray-700">
              Expiring Soon
            </h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">
            {
              subscriptions.filter(
                (sub) => getDaysUntilExpiration(sub.expirationDate) <= 30
              ).length
            }
          </p>
        </div>
      </div>

      {/* Add Subscription Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Add New Subscription
          </h3>
          <form onSubmit={addSubscription} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.service}
                  onChange={(e) =>
                    setFormData({ ...formData, service: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-transparent"
                  placeholder="e.g., Disney+"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Cost ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.cost}
                  onChange={(e) =>
                    setFormData({ ...formData, cost: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiration Date
                </label>
                <input
                  type="date"
                  required
                  value={formData.expirationDate}
                  onChange={(e) =>
                    setFormData({ ...formData, expirationDate: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-transparent"
                />
              </div>
              <div className="flex items-center pt-8">
                <input
                  type="checkbox"
                  checked={formData.autoRenew}
                  onChange={(e) =>
                    setFormData({ ...formData, autoRenew: e.target.checked })
                  }
                  className="w-4 h-4 text-gray-800 border-gray-300 rounded focus:ring-gray-800"
                />
                <label className="ml-2 text-sm font-medium text-gray-700">
                  Auto-renew enabled
                </label>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Add Subscription
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Subscriptions List */}
      <div className="space-y-4">
        {subscriptions.map((sub) => {
          const daysLeft = getDaysUntilExpiration(sub.expirationDate);
          const isExpiringSoon = daysLeft <= 30;

          return (
            <div
              key={sub.id}
              className={`bg-white rounded-lg shadow-md p-6 ${
                isExpiringSoon ? "border-l-4 border-orange-500" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {sub.service}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      ${sub.cost.toFixed(2)}/month
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Expires: {sub.expirationDate}
                      {isExpiringSoon && (
                        <span className="ml-2 text-orange-600 font-medium">
                          ({daysLeft} days left)
                        </span>
                      )}
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        sub.autoRenew
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {sub.autoRenew ? "Auto-renew" : "Manual"}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => removeSubscription(sub.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
