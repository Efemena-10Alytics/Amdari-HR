"use client";

import { useState } from "react";
import {
  EXPORT_COLUMNS,
  EXPORT_FILE,
  EXPORT_FORMATS,
  EXPORT_SCOPES,
} from "./data";
import { Banner, CheckRow, Dialog, Field, SelectInput, TextInput } from "./ui";

const INITIAL_COLUMNS = Object.fromEntries(
  EXPORT_COLUMNS.map((column) => [column.key, column.checked]),
);

export function ExportApplicantsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [scope, setScope] = useState(EXPORT_SCOPES[0]);
  const [format, setFormat] = useState(EXPORT_FORMATS[0]);
  const [dateRange, setDateRange] = useState("1–31 Oct 2026");
  const [columns, setColumns] = useState<Record<string, boolean>>(INITIAL_COLUMNS);

  return (
    <Dialog open={open} onClose={onClose} label="Export applicants">
      <h2 className="font-clash-display text-3xl font-semibold text-[#092A31]">
        Export applicants
      </h2>
      <p className="mt-1 text-sm text-[#64748B]">
        Your file is ready. Only the selected recruiting fields are included.
      </p>

      <div className="mt-6 flex flex-col gap-5">
        <Field id="export-scope" label="Export scope">
          <SelectInput
            id="export-scope"
            options={EXPORT_SCOPES}
            value={scope}
            onChange={setScope}
          />
        </Field>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field id="export-format" label="Format">
            <SelectInput
              id="export-format"
              options={EXPORT_FORMATS}
              value={format}
              onChange={setFormat}
            />
          </Field>
          <Field id="export-range" label="Date range">
            <TextInput id="export-range" value={dateRange} onChange={setDateRange} />
          </Field>
        </div>
      </div>

      <p className="mt-6 text-sm font-semibold text-[#092A31]">Included columns</p>
      <div className="mt-3.5 flex flex-col gap-3.5">
        {EXPORT_COLUMNS.map((column) => (
          <CheckRow
            key={column.key}
            label={column.label}
            checked={columns[column.key]}
            onChange={(checked) =>
              setColumns((current) => ({ ...current, [column.key]: checked }))
            }
          />
        ))}
      </div>

      <div className="mt-6">
        <Banner tone="green" title="Export ready · 248 records">
          {EXPORT_FILE}
        </Banner>
      </div>

      <p className="mt-5 text-sm text-[#64748B]">
        Download contains personal data. Store securely and only share with authorized hiring
        colleagues.
      </p>

      <hr className="mt-6 border-[#EEF2F6]" />

      <div className="flex flex-wrap items-center justify-between gap-3 pt-5">
        <button
          type="button"
          onClick={onClose}
          className="text-sm font-semibold text-[#092A31] transition-opacity hover:opacity-70"
        >
          Close
        </button>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-12 items-center rounded-xl bg-[#156374] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f4d5a]"
        >
          Download CSV
        </button>
      </div>
    </Dialog>
  );
}
