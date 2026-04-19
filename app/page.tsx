'use client';

import { useState } from 'react';

const FIELDS = [
  { name: 'platform', label: 'Target Platform', placeholder: 'e.g., Arduino Uno, ESP32, STM32', type: 'select', options: ['Arduino Uno R3 / R4', 'Arduino Nano', 'Arduino Mega', 'ESP32 (WROOM)', 'ESP32-S3', 'ESP8266 (NodeMCU)', 'Raspberry Pi Pico (RP2040)', 'STM32 (Blue Pill)', 'Teensy 4.x', 'Arduino MKR'] },
  { name: 'functionality', label: 'Core Functionality', placeholder: 'Describe what the code should do', type: 'textarea' },
  { name: 'sensors', label: 'Sensors / Peripherals', placeholder: 'e.g., DHT22, BME280, MPU6050', type: 'textarea' },
  { name: 'communication', label: 'Communication Protocol', placeholder: 'e.g., WiFi, BLE, LoRa, I2C', type: 'select', options: ['WiFi (MQTT/HTTP)', 'Bluetooth Low Energy (BLE)', 'LoRa', 'I2C/SPI', 'Serial (USB)', 'CAN Bus', 'Ethernet', 'No communication'] },
  { name: 'powerSource', label: 'Power Source', placeholder: 'How will the device be powered?', type: 'select', options: ['USB (5V)', 'Barrel jack (7-12V)', 'LiPo battery (3.7V)', 'LiPo + charger IC', 'Solar + battery', '9V battery', 'External 3.3V/5V regulated', 'PoE'] },
  { name: 'libraries', label: 'Preferred Libraries (optional)', placeholder: 'e.g., PubSubClient, Adafruit_Sensor', type: 'text' },
];

export default function Home() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleChange = (name: string, value: string) => setValues(prev => ({ ...prev, [name]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
      const data = await res.json();
      setResult(data.result || data.error || 'No response.');
    } catch (err: any) { setResult('Error: ' + err.message); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-gray-100 flex flex-col">
      <header className="border-b border-gray-800 px-6 py-5">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-lg font-bold">⚡</div>
          <div>
            <h1 className="text-xl font-semibold">Arduino/ESP32 Code Generator</h1>
            <p className="text-sm text-gray-400">Production-ready firmware snippets via AI</p>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-8 flex flex-col gap-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 flex flex-col gap-5">
            <h2 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">Project Requirements</h2>
            {FIELDS.map(field => (
              <div key={field.name} className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-300">{field.label}</label>
                {field.type === 'select' ? (
                  <select value={values[field.name] || ''} onChange={e => handleChange(field.name, e.target.value)} className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:border-emerald-500 transition-colors">
                    <option value="">Select...</option>
                    {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                ) : (
                  <textarea value={values[field.name] || ''} onChange={e => handleChange(field.name, e.target.value)} placeholder={field.placeholder} rows={field.type === 'textarea' ? 3 : 1} className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors resize-y" />
                )}
              </div>
            ))}
          </div>
          <button type="submit" disabled={loading} className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-lg transition-all">
            {loading ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Generating...</span> : 'Generate Firmware Code'}
          </button>
        </form>
        {result && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
            <h3 className="font-semibold text-emerald-400 mb-4">Generated Code</h3>
            <pre className="whitespace-pre-wrap text-sm text-gray-300 leading-relaxed font-mono">{result}</pre>
          </div>
        )}
      </main>
    </div>
  );
}