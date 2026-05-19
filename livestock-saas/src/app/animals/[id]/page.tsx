"use client";
import { use, useState } from "react";
import { animals } from "@/data/animals";
import { healthRecords, reproductionRecords } from "@/data/mockData";
import { notFound } from "next/navigation";
import { ArrowLeft, QrCode, Edit3, MapPin, Calendar, Weight, Droplets, Heart, Syringe, Activity, Wheat } from "lucide-react";
import Link from "next/link";
import { cn, getAge, formatDate, getStatusColor, getPregnancyColor } from "@/lib/utils";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const mockMilkHistory = [
  { day: "Mon", liters: 30.2 }, { day: "Tue", liters: 31.5 }, { day: "Wed", liters: 29.8 },
  { day: "Thu", liters: 32.1 }, { day: "Fri", liters: 30.7 }, { day: "Sat", liters: 31.9 }, { day: "Sun", liters: 32.5 },
];

const tabs = ["Overview", "Health", "Vaccination", "Reproduction", "Nutrition", "Production"];

export default function AnimalProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const animal = animals.find(a => a.id === id);
  if (!animal) notFound();

  const [activeTab, setActiveTab] = useState("Overview");
  const animalHealth = healthRecords.filter(r => r.animalId === animal.id);
  const animalRepro = reproductionRecords.filter(r => r.animalId === animal.id);

  const emoji = animal.type === "cow" ? "🐄" : animal.type === "bull" ? "🐂" : "🐑";

  return (
    <div className="max-w-5xl space-y-5">
      {/* Back */}
      <Link href="/animals" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors">
        <ArrowLeft size={16} />
        Back to Animals
      </Link>

      {/* Header Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
        <div className="h-24 gradient-green relative">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, white 1px, transparent 1px), radial-gradient(circle at 70% 50%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        </div>
        <div className="px-6 pb-6">
          <div className="flex flex-wrap items-end justify-between gap-4 -mt-8">
            <div className="flex items-end gap-4">
              <div className="w-20 h-20 rounded-2xl bg-white border-4 border-white shadow-lg flex items-center justify-center text-4xl">
                {emoji}
              </div>
              <div className="pb-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold text-gray-900">{animal.name}</h2>
                  <span className={cn("badge", getStatusColor(animal.healthStatus))}>{animal.healthStatus}</span>
                  <span className={cn("badge", getPregnancyColor(animal.pregnancyStatus))}>{animal.pregnancyStatus}</span>
                </div>
                <p className="text-sm text-gray-500 mt-0.5">{animal.breed} · {animal.tag}</p>
              </div>
            </div>
            <div className="flex gap-2 pb-1">
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <QrCode size={15} />
                QR Code
              </button>
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition-colors">
                <Edit3 size={15} />
                Edit
              </button>
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5 pt-5 border-t border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                <Calendar size={15} className="text-emerald-600" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Age</p>
                <p className="text-sm font-semibold text-gray-800">{getAge(animal.dateOfBirth)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                <Weight size={15} className="text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Weight</p>
                <p className="text-sm font-semibold text-gray-800">{animal.weight} kg</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-cyan-50 flex items-center justify-center">
                <Droplets size={15} className="text-cyan-600" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Milk Today</p>
                <p className="text-sm font-semibold text-gray-800">{animal.milkYieldToday > 0 ? `${animal.milkYieldToday}L` : "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center">
                <MapPin size={15} className="text-violet-600" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Location</p>
                <p className="text-sm font-semibold text-gray-800">{animal.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white rounded-2xl border border-gray-100 shadow-card p-1.5">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 py-2 px-3 rounded-xl text-sm font-medium transition-all",
              activeTab === tab ? "bg-emerald-600 text-white shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "Overview" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 space-y-4">
            <h3 className="font-semibold text-gray-900">Identity</h3>
            {[
              { label: "Animal ID", value: animal.id },
              { label: "Tag", value: animal.tag },
              { label: "RFID", value: animal.rfid },
              { label: "Type", value: `${emoji} ${animal.type.charAt(0).toUpperCase() + animal.type.slice(1)}` },
              { label: "Breed", value: animal.breed },
              { label: "Date of Birth", value: formatDate(animal.dateOfBirth) },
              { label: "Sire", value: animal.sire },
              { label: "Dam", value: animal.dam },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center py-1.5 border-b border-gray-50">
                <span className="text-sm text-gray-500">{label}</span>
                <span className="text-sm font-medium text-gray-900">{value}</span>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 space-y-3">
              <h3 className="font-semibold text-gray-900">Production</h3>
              {animal.milkYieldToday > 0 && <>
                <div className="flex justify-between border-b border-gray-50 pb-2">
                  <span className="text-sm text-gray-500">Lactation #</span>
                  <span className="text-sm font-medium">{animal.lactationNumber}</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 pb-2">
                  <span className="text-sm text-gray-500">Days in Milk</span>
                  <span className="text-sm font-medium">{animal.daysInMilk}</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 pb-2">
                  <span className="text-sm text-gray-500">Today's Yield</span>
                  <span className="text-sm font-bold text-emerald-600">{animal.milkYieldToday}L</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Avg Yield</span>
                  <span className="text-sm font-medium">{animal.milkYieldAvg}L/day</span>
                </div>
              </>}
              {animal.milkYieldToday === 0 && <p className="text-sm text-gray-400">Not currently in production.</p>}
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5">
              <h3 className="font-semibold text-gray-900 mb-2">Notes</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{animal.notes}</p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 space-y-3">
              <h3 className="font-semibold text-gray-900">Financial</h3>
              <div className="flex justify-between border-b border-gray-50 pb-2">
                <span className="text-sm text-gray-500">Acquisition Date</span>
                <span className="text-sm font-medium">{formatDate(animal.acquisitionDate)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Acquisition Cost</span>
                <span className="text-sm font-bold text-gray-900">${animal.acquisitionCost.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "Health" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">Health Records</h3>
            </div>
            {animalHealth.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                <Activity size={32} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">No health records found for this animal.</p>
              </div>
            ) : animalHealth.map(r => (
              <div key={r.id} className="px-5 py-4 border-b border-gray-50 last:border-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium",
                        r.type === "vaccination" ? "bg-emerald-50 text-emerald-700" :
                        r.type === "treatment" ? "bg-red-50 text-red-700" :
                        r.type === "checkup" ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700"
                      )}>
                        {r.type}
                      </span>
                      <p className="text-sm font-medium text-gray-800">{r.description}</p>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{r.notes}</p>
                    {r.medication && (
                      <p className="text-xs text-gray-500 mt-1">
                        💊 {r.medication} · {r.dosage}
                      </p>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-medium text-gray-700">{formatDate(r.date)}</p>
                    <p className="text-xs text-gray-400">Dr. {r.veterinarian.split(" ")[1]}</p>
                    <p className="text-xs font-semibold text-gray-900 mt-1">${r.cost}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Reproduction" && (
        <div className="space-y-4">
          {animal.expectedBirthDate && (
            <div className="bg-violet-50 border border-violet-200 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
                  <Heart size={20} className="text-violet-600" />
                </div>
                <div>
                  <p className="font-semibold text-violet-900">Expected Calving / Birth</p>
                  <p className="text-sm text-violet-700">{formatDate(animal.expectedBirthDate)}</p>
                  {animal.inseminationDate && (
                    <p className="text-xs text-violet-500 mt-0.5">Inseminated: {formatDate(animal.inseminationDate)}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">Reproduction Records</h3>
            </div>
            {animalRepro.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                <Heart size={32} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">No reproduction records found.</p>
              </div>
            ) : animalRepro.map(r => (
              <div key={r.id} className="px-5 py-4 border-b border-gray-50 last:border-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium",
                        r.type === "insemination" ? "bg-blue-50 text-blue-700" :
                        r.type === "pregnancy-check" ? "bg-violet-50 text-violet-700" :
                        r.type === "heat" ? "bg-pink-50 text-pink-700" : "bg-emerald-50 text-emerald-700"
                      )}>
                        {r.type}
                      </span>
                      {r.result && <span className="text-xs text-gray-500">→ {r.result}</span>}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{r.notes}</p>
                    {r.straws && <p className="text-xs text-gray-400 mt-0.5">Straw: {r.straws}</p>}
                    {r.technician && <p className="text-xs text-gray-400">Tech: {r.technician}</p>}
                  </div>
                  <p className="text-xs font-medium text-gray-500 shrink-0">{formatDate(r.date)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Production" && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5">
          <h3 className="font-semibold text-gray-900 mb-4">7-Day Milk Production</h3>
          {animal.milkYieldToday > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={mockMilkHistory} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#9ca3af" }} />
                <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} />
                <Tooltip />
                <Line type="monotone" dataKey="liters" stroke="#059669" strokeWidth={2.5} dot={{ fill: "#059669", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="py-12 text-center text-gray-400">
              <Droplets size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">Animal is not currently in production.</p>
            </div>
          )}
        </div>
      )}

      {(activeTab === "Vaccination" || activeTab === "Nutrition") && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-8 text-center text-gray-400">
          <div className="text-4xl mb-3">{activeTab === "Vaccination" ? "💉" : "🌾"}</div>
          <p className="font-medium text-gray-600">{activeTab} Records</p>
          <p className="text-sm mt-1">See the dedicated {activeTab === "Vaccination" ? "Health" : "Nutrition"} section for full records.</p>
        </div>
      )}
    </div>
  );
}
