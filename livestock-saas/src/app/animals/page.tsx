"use client";
import { useState } from "react";
import { animals, Animal, AnimalType } from "@/data/animals";
import { Search, Filter, Plus, QrCode, ChevronRight, Beef } from "lucide-react";
import Link from "next/link";
import { cn, getAge, getStatusColor, getPregnancyColor } from "@/lib/utils";

const typeLabels: Record<AnimalType, string> = { cow: "🐄 Cow", sheep: "🐑 Sheep", bull: "🐂 Bull" };
const breedColors: Record<string, string> = {
  "Holstein Friesian": "bg-slate-100 text-slate-700",
  "Jersey": "bg-amber-50 text-amber-700",
  "Simmental": "bg-orange-50 text-orange-700",
  "Brown Swiss": "bg-stone-100 text-stone-700",
  "Ayrshire": "bg-red-50 text-red-700",
  "Guernsey": "bg-yellow-50 text-yellow-700",
  "Montbéliarde": "bg-blue-50 text-blue-700",
  "Merino": "bg-purple-50 text-purple-700",
  "Awassi": "bg-pink-50 text-pink-700",
};

const AnimalAvatar = ({ animal }: { animal: Animal }) => {
  const emoji = animal.type === "cow" ? "🐄" : animal.type === "bull" ? "🐂" : "🐑";
  return (
    <div className={cn(
      "w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0",
      animal.healthStatus === "sick" ? "bg-red-50" : animal.healthStatus === "recovering" ? "bg-amber-50" : "bg-emerald-50"
    )}>
      {emoji}
    </div>
  );
};

export default function AnimalsPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [view, setView] = useState<"grid" | "table">("grid");

  const filtered = animals.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.tag.toLowerCase().includes(search.toLowerCase()) ||
      a.breed.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || a.type === typeFilter;
    const matchStatus = statusFilter === "all" || a.healthStatus === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  return (
    <div className="space-y-5 max-w-[1400px]">
      {/* Controls */}
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div className="flex flex-wrap gap-2 flex-1">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search name, tag, breed..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
            />
          </div>

          {/* Type filter */}
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
          >
            <option value="all">All Types</option>
            <option value="cow">Cows</option>
            <option value="bull">Bulls</option>
            <option value="sheep">Sheep</option>
          </select>

          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
          >
            <option value="all">All Health</option>
            <option value="healthy">Healthy</option>
            <option value="sick">Sick</option>
            <option value="recovering">Recovering</option>
          </select>
        </div>

        <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors">
          <Plus size={16} />
          Add Animal
        </button>
      </div>

      {/* Summary chips */}
      <div className="flex gap-2 flex-wrap">
        {[
          { label: "All", count: animals.length, value: "all" },
          { label: "Cows", count: animals.filter(a => a.type === "cow").length, value: "cow" },
          { label: "Bulls", count: animals.filter(a => a.type === "bull").length, value: "bull" },
          { label: "Sheep", count: animals.filter(a => a.type === "sheep").length, value: "sheep" },
        ].map(chip => (
          <button
            key={chip.value}
            onClick={() => setTypeFilter(chip.value)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-colors",
              typeFilter === chip.value
                ? "bg-emerald-600 text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
            )}
          >
            {chip.label}
            <span className={cn("text-xs px-1.5 py-0.5 rounded-full", typeFilter === chip.value ? "bg-emerald-500 text-white" : "bg-gray-100 text-gray-500")}>
              {chip.count}
            </span>
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500">Showing {filtered.length} of {animals.length} animals</p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((animal) => (
          <Link key={animal.id} href={`/animals/${animal.id}`}>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 overflow-hidden cursor-pointer">
              {/* Header */}
              <div className={cn(
                "px-4 pt-4 pb-3 border-b border-gray-50",
                animal.healthStatus === "sick" ? "bg-red-50/50" :
                animal.healthStatus === "recovering" ? "bg-amber-50/50" : ""
              )}>
                <div className="flex items-start justify-between">
                  <AnimalAvatar animal={animal} />
                  <div className="flex flex-col items-end gap-1">
                    <span className={cn("badge text-[10px]", getStatusColor(animal.healthStatus))}>
                      <span className={cn("status-dot", animal.healthStatus === "healthy" ? "bg-emerald-500" : animal.healthStatus === "sick" ? "bg-red-500" : "bg-amber-500")} />
                      {animal.healthStatus}
                    </span>
                    <span className={cn("badge text-[10px]", getPregnancyColor(animal.pregnancyStatus))}>
                      {animal.pregnancyStatus}
                    </span>
                  </div>
                </div>
                <div className="mt-2">
                  <h3 className="font-bold text-gray-900 text-base">{animal.name}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{animal.tag} · RFID: {animal.rfid.slice(-6)}</p>
                </div>
              </div>

              {/* Body */}
              <div className="p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", breedColors[animal.breed] || "bg-gray-100 text-gray-600")}>
                    {animal.breed}
                  </span>
                  <span className="text-xs text-gray-400">{getAge(animal.dateOfBirth)}</span>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div className="text-center">
                    <p className="text-xs text-gray-400">Weight</p>
                    <p className="text-sm font-bold text-gray-800">{animal.weight}<span className="text-xs font-normal text-gray-400">kg</span></p>
                  </div>
                  <div className="text-center border-x border-gray-100">
                    <p className="text-xs text-gray-400">Milk/day</p>
                    <p className="text-sm font-bold text-gray-800">{animal.milkYieldToday > 0 ? `${animal.milkYieldToday}L` : "—"}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-400">DIM</p>
                    <p className="text-sm font-bold text-gray-800">{animal.daysInMilk > 0 ? animal.daysInMilk : "—"}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-gray-50">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <QrCode size={11} />
                    {animal.location}
                  </span>
                  <ChevronRight size={14} className="text-gray-300" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
