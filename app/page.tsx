'use client';

import { useState, useEffect } from 'react';

interface ApiEntry {
  API: string;
  Description: string;
  Auth: string;
  HTTPS: boolean;
  Cors: string;
  Link: string;
  Category: string;
}

export default function DroneAPIExplorer() {
  const [apis, setApis] = useState<ApiEntry[]>([]);
  const [filtered, setFiltered] = useState<ApiEntry[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedApi, setSelectedApi] = useState<ApiEntry | null>(null);
  const [testing, setTesting] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    fetch('https://api.publicapis.org/entries')
      .then(res => res.json())
      .then(data => {
        setApis(data.entries);
        setFiltered(data.entries);
      });
  }, []);

  useEffect(() => {
    let result = apis;
    if (search) {
      result = result.filter(a => 
        a.API.toLowerCase().includes(search.toLowerCase()) || 
        a.Description.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (selectedCategory !== 'All') {
      result = result.filter(a => a.Category === selectedCategory);
    }
    setFiltered(result);
  }, [search, selectedCategory, apis]);

  const categories = ['All', ...new Set(apis.map(a => a.Category))];

  const testApi = async (api: ApiEntry) => {
    setTesting(true);
    setResult(null);
    try {
      const res = await fetch(api.Link, { method: 'GET', mode: 'cors' });
      const data = await res.json();
      setResult({ status: res.status, data });
    } catch (e) {
      setResult({ error: (e as Error).message });
    }
    setTesting(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-mono">
      <div className="max-w-7xl mx-auto p-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-6xl font-bold tracking-tighter">🚁 DRONE API EXPLORER</h1>
            <p className="text-xl text-red-500 mt-2">MARS COMMAND CENTER • 1000+ PUBLIC APIS</p>
          </div>
          <div className="text-right">
            <div className="text-sm opacity-60">LIVE FROM THE RED PLANET</div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="flex gap-4 mb-8">
          <input
            type="text"
            placeholder="Search APIs or descriptions..."
            className="flex-1 bg-zinc-900 border border-red-900 rounded-xl px-6 py-4 text-lg focus:outline-none focus:border-red-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="bg-zinc-900 border border-red-900 rounded-xl px-6 py-4 text-lg"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* API List */}
          <div className="bg-zinc-900 border border-red-900/50 rounded-3xl p-6 h-[70vh] overflow-auto">
            <h2 className="text-xl mb-4 sticky top-0 bg-zinc-900 py-2">AVAILABLE DRONE INTEL APIs ({filtered.length})</h2>
            {filtered.slice(0, 50).map((api, i) => (
              <div
                key={i}
                onClick={() => setSelectedApi(api)}
                className="p-4 hover:bg-zinc-800 border-l-4 border-red-600 mb-3 rounded-xl cursor-pointer transition-all"
              >
                <div className="font-bold text-lg">{api.API}</div>
                <div className="text-sm opacity-70 line-clamp-2">{api.Description}</div>
                <div className="text-xs mt-2 flex gap-3">
                  <span className="bg-red-950 px-3 py-1 rounded"> {api.Category} </span>
                  {api.HTTPS && <span className="bg-green-950 px-3 py-1 rounded">🔒 HTTPS</span>}
                </div>
              </div>
            ))}
          </div>

          {/* API Tester */}
          <div className="bg-zinc-900 border border-red-900/50 rounded-3xl p-8">
            {selectedApi ? (
              <>
                <h2 className="text-2xl mb-6">🛰️ {selectedApi.API}</h2>
                <p className="mb-6 opacity-80">{selectedApi.Description}</p>
                
                <div className="mb-6">
                  <a href={selectedApi.Link} target="_blank" className="text-red-400 hover:underline break-all">
                    {selectedApi.Link}
                  </a>
                </div>

                <button
                  onClick={() => testApi(selectedApi)}
                  disabled={testing}
                  className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-2xl text-xl font-bold disabled:opacity-50"
                >
                  {testing ? "TESTING IN MARS ORBIT..." : "LAUNCH TEST PROBE →"}
                </button>

                {result && (
                  <pre className="mt-8 bg-black p-6 rounded-2xl overflow-auto max-h-96 text-sm">
                    {JSON.stringify(result, null, 2)}
                  </pre>
                )}
              </>
            ) : (
              <div className="h-full flex items-center justify-center text-center opacity-60">
                Select an API from the left to begin reconnaissance
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
