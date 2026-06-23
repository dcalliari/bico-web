"use client";

import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import type { BicoFormDto } from "@/lib/api/client";
import { JOB_CATEGORIES } from "@/lib/constants/job-categories";
import { JOB_CITIES } from "@/lib/constants/job-filters";
import {
  AUTH_INPUT_CLASSNAME,
  FORM_SELECT_CLASSNAME,
  FORM_TEXTAREA_CLASSNAME,
} from "@/lib/constants/forms";
import type { BicosFilter } from "@/types/job";

interface BicoFormProps {
  initial: BicoFormDto;
  submitLabel: string;
  loading?: boolean;
  datetimeLocalValue: string;
  onSubmit: (form: BicoFormDto) => void | Promise<void>;
}

export function BicoForm({
  initial,
  submitLabel,
  loading = false,
  datetimeLocalValue,
  onSubmit,
}: BicoFormProps) {
  const [name, setName] = useState(initial.name);
  const [description, setDescription] = useState(initial.description);
  const [price, setPrice] = useState(String(initial.price || ""));
  const [bicosFilter, setBicosFilter] = useState<BicosFilter>(initial.bicosFilter);
  const [cidadeId, setCidadeId] = useState(String(initial.cidadeId));
  const [dataHora, setDataHora] = useState(datetimeLocalValue);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsedPrice = Number(price);
    if (!name.trim() || !description.trim() || !dataHora || Number.isNaN(parsedPrice)) return;

    await onSubmit({
      name: name.trim(),
      description: description.trim(),
      price: parsedPrice,
      bicosFilter,
      cidadeId: Number(cidadeId),
      dataHoraServico: dataHora,
    });
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-3">
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Título da vaga"
        className={AUTH_INPUT_CLASSNAME}
        required
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Descrição"
        className={FORM_TEXTAREA_CLASSNAME}
        required
      />
      <Input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Valor (R$)"
        type="number"
        min="0"
        step="0.01"
        className={AUTH_INPUT_CLASSNAME}
        required
      />
      <select
        value={bicosFilter}
        onChange={(e) => setBicosFilter(e.target.value as BicosFilter)}
        className={FORM_SELECT_CLASSNAME}
      >
        {JOB_CATEGORIES.map((cat) => (
          <option key={cat.value} value={cat.value}>
            {cat.emoji} {cat.label}
          </option>
        ))}
      </select>
      <select
        value={cidadeId}
        onChange={(e) => setCidadeId(e.target.value)}
        className={FORM_SELECT_CLASSNAME}
      >
        {JOB_CITIES.map((city) => (
          <option key={city.id} value={city.id}>
            {city.label}
          </option>
        ))}
      </select>
      <input
        type="datetime-local"
        value={dataHora}
        onChange={(e) => setDataHora(e.target.value)}
        className={FORM_SELECT_CLASSNAME}
        required
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-orange-500 py-3 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
      >
        {loading ? "Salvando..." : submitLabel}
      </button>
    </form>
  );
}
