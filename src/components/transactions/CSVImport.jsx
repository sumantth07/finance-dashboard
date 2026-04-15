import React, { useState, useRef } from 'react';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { useStore } from '../../store/useStore';
import { parseCSVTransactions } from '../../utils/helpers';

export default function CSVImport({ isDark, onClose }) {
  const { importTransactions } = useStore();
  const [status, setStatus] = useState('idle'); // idle | preview | error
  const [preview, setPreview] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const fileRef = useRef();

  const bg = isDark ? 'bg-ink-900 border-ink-800' : 'bg-white border-ink-200';
  const title = isDark ? 'text-white' : 'text-ink-900';
  const sub = isDark ? 'text-ink-400' : 'text-ink-500';
  const zone = isDark ? 'border-ink-700 hover:border-ink-500 text-ink-400' : 'border-ink-300 hover:border-ink-500 text-ink-500';
  const tableHead = isDark ? 'text-ink-500 border-ink-800' : 'text-ink-400 border-ink-200';
  const rowText = isDark ? 'text-ink-300' : 'text-ink-700';
  const rowBorder = isDark ? 'border-ink-800' : 'border-ink-100';

  const handleExcelFile = (file) => {
    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: '' });
        
        const parsed = parseCSVTransactions(jsonData);
        if (!parsed.length) {
          setErrorMsg('No valid rows found. Ensure columns: date, description, category, type, amount.');
          setStatus('error');
        } else {
          setPreview(parsed.slice(0, 5));
          setStatus('preview');
        }
      };
      reader.readAsArrayBuffer(file);
    } catch (err) {
      setErrorMsg('Failed to parse Excel file.');
      setStatus('error');
    }
  };

  const handleCSVFile = (file) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: ({ data }) => {
        const parsed = parseCSVTransactions(data);
        if (!parsed.length) {
          setErrorMsg('No valid rows found. Ensure columns: date, description, category, type, amount.');
          setStatus('error');
        } else {
          setPreview(parsed.slice(0, 5));
          setStatus('preview');
        }
      },
      error: () => { setErrorMsg('Failed to parse CSV.'); setStatus('error'); },
    });
  };

  const handleFile = (file) => {
    if (!file) return;
    
    const fileName = file.name.toLowerCase();
    if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
      handleExcelFile(file);
    } else if (fileName.endsWith('.csv')) {
      handleCSVFile(file);
    } else {
      setErrorMsg('Please upload a CSV or Excel file (.csv, .xlsx, .xls)');
      setStatus('error');
    }
  };

  const handleImport = () => {
    const file = fileRef.current.files[0];
    if (!file) return;
    
    const fileName = file.name.toLowerCase();
    
    if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: '' });
        importTransactions(parseCSVTransactions(jsonData));
        onClose();
      };
      reader.readAsArrayBuffer(file);
    } else {
      Papa.parse(file, {
        header: true, skipEmptyLines: true,
        complete: ({ data }) => {
          importTransactions(parseCSVTransactions(data));
          onClose();
        },
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.6)' }}>
      <div className={`rounded-lg border ${bg} w-full max-w-lg mx-4 shadow-2xl animate-slide-up`}>
        <div className={`flex items-center justify-between px-5 py-4 border-b ${isDark ? 'border-ink-800' : 'border-ink-200'}`}>
          <h3 className={`text-sm font-semibold ${title}`}>Import CSV or Excel</h3>
          <button onClick={onClose} className={`text-sm ${isDark ? 'text-ink-500 hover:text-ink-200' : 'text-ink-400 hover:text-ink-700'}`}>✕</button>
        </div>
        <div className="px-5 py-4 space-y-4">
          <p className={`text-xs ${sub}`}>
            File must have columns: <span className="font-mono">date, description, category, type, amount</span> (case-insensitive)
          </p>

          <label
            className={`flex flex-col items-center justify-center border-2 border-dashed rounded-lg py-8 cursor-pointer transition-colors ${zone}`}
            onDragOver={e => e.preventDefault()}
            onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-2 opacity-50">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            <span className="text-xs">Drop file here or click to browse</span>
            <span className="text-xs text-ink-500 mt-1">Supports: CSV, Excel (.xlsx, .xls)</span>
            <input
              ref={fileRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              className="hidden"
              onChange={e => handleFile(e.target.files[0])}
            />
          </label>

          {status === 'error' && (
            <p className="text-xs text-red-500 bg-red-500/10 rounded px-3 py-2">{errorMsg}</p>
          )}

          {status === 'preview' && (
            <div>
              <p className={`text-xs font-mono uppercase tracking-widest ${sub} mb-2`}>Preview (first 5 rows)</p>
              <div className={`overflow-x-auto rounded border ${isDark ? 'border-ink-800' : 'border-ink-200'}`}>
                <table className="w-full text-xs">
                  <thead>
                    <tr className={`border-b ${tableHead}`}>
                      {['Date','Description','Category','Type','Amount'].map(h => (
                        <th key={h} className="px-3 py-2 text-left font-mono uppercase tracking-wide text-xs opacity-70">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {preview.map((r, i) => (
                      <tr key={i} className={`border-b ${rowBorder}`}>
                        <td className={`px-3 py-2 font-mono ${rowText}`}>{r.date}</td>
                        <td className={`px-3 py-2 ${rowText} max-w-[120px] truncate`}>{r.description}</td>
                        <td className={`px-3 py-2 ${rowText}`}>{r.category}</td>
                        <td className={`px-3 py-2 font-mono ${rowText}`}>{r.type}</td>
                        <td className={`px-3 py-2 font-mono ${rowText}`}>{r.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
        <div className={`px-5 py-3 border-t ${isDark ? 'border-ink-800' : 'border-ink-200'} flex gap-2 justify-end`}>
          <button onClick={onClose} className={`px-4 py-2 rounded border text-xs font-mono ${isDark ? 'border-ink-700 text-ink-400' : 'border-ink-200 text-ink-500'}`}>
            Cancel
          </button>
          {status === 'preview' && (
            <button onClick={handleImport} className={`px-4 py-2 rounded text-xs font-mono ${isDark ? 'bg-white text-ink-950' : 'bg-ink-900 text-white'}`}>
              Confirm Import
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
