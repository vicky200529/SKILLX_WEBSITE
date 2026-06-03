import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Copy, Check, Volume2, Camera, Save } from 'lucide-react';
import GlassCard from '../components/GlassCard';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ar', name: 'Arabic' },
  { code: 'hi', name: 'Hindi' },
  { code: 'ru', name: 'Russian' },
];

export default function Translate() {
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('es');
  const [sourceText, setSourceText] = useState('');
  const [resultText, setResultText] = useState('');
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(resultText);
    setResultText(sourceText);
  };

  const handleCopy = async () => {
    if (resultText) {
      await navigator.clipboard.writeText(resultText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSave = () => {
    if (resultText) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-surface-900 dark:text-white">Translate</h2>
        <p className="text-surface-500 dark:text-surface-400 mt-1">Real-time translation powered by AI.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="text-sm px-3 py-1.5 rounded-lg bg-surface-100 dark:bg-dark-800 text-surface-700 dark:text-surface-200 border border-surface-200 dark:border-surface-700 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg text-surface-400 hover:text-surface-600 dark:hover:text-surface-200 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors cursor-pointer" title="Upload image">
                  <Camera size={16} />
                </button>
              </div>
            </div>
            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Enter text to translate..."
              rows={5}
              className="w-full bg-transparent text-surface-900 dark:text-white placeholder-surface-400 resize-none focus:outline-none text-lg"
            />
            <div className="flex items-center justify-between pt-3 border-t border-surface-200 dark:border-surface-700">
              <span className="text-xs text-surface-400">{sourceText.length} characters</span>
              <button
                onClick={() => { setSourceText(''); setResultText(''); }}
                className="text-xs text-surface-400 hover:text-surface-600 dark:hover:text-surface-200 transition-colors cursor-pointer"
              >
                Clear
              </button>
            </div>
          </GlassCard>

          <div className="flex justify-center -my-2 relative z-10">
            <button
              onClick={swapLanguages}
              className="p-2.5 rounded-full glass hover:shadow-md transition-all cursor-pointer"
            >
              <ArrowLeftRight size={18} className="text-primary-500" />
            </button>
          </div>

          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="text-sm px-3 py-1.5 rounded-lg bg-surface-100 dark:bg-dark-800 text-surface-700 dark:text-surface-200 border border-surface-200 dark:border-surface-700 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="p-2 rounded-lg text-surface-400 hover:text-surface-600 dark:hover:text-surface-200 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors cursor-pointer"
                  title="Copy"
                >
                  {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                </button>
                <button className="p-2 rounded-lg text-surface-400 hover:text-surface-600 dark:hover:text-surface-200 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors cursor-pointer" title="Read aloud">
                  <Volume2 size={16} />
                </button>
              </div>
            </div>
            <div className="min-h-[132px]">
              {resultText ? (
                <p className="text-surface-900 dark:text-white text-lg">{resultText}</p>
              ) : (
                <p className="text-surface-400 italic">Translation will appear here...</p>
              )}
            </div>
          </GlassCard>

          <button
            onClick={handleSave}
            disabled={!resultText}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
          >
            <Save size={16} />
            {saved ? 'Saved!' : 'Save Translation'}
          </button>
        </div>

        <div className="space-y-4">
          <GlassCard>
            <div className="flex items-center gap-2 mb-4">
              <Camera size={18} className="text-primary-500" />
              <h3 className="font-semibold text-surface-900 dark:text-white">Camera View</h3>
            </div>
            <div className="aspect-[3/4] rounded-xl bg-gradient-to-br from-surface-100 to-surface-200 dark:from-dark-800 dark:to-dark-700 flex items-center justify-center border-2 border-dashed border-surface-300 dark:border-surface-600">
              <div className="text-center">
                <Camera size={32} className="mx-auto mb-2 text-surface-400" />
                <p className="text-sm text-surface-400">Camera placeholder</p>
                <p className="text-xs text-surface-400 mt-1">Real-time camera translation</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="font-semibold text-surface-900 dark:text-white mb-3">Recent Translations</h3>
            <div className="space-y-3">
              {['Hello → Hola', 'Good morning → Buenos días', 'Thank you → Gracias'].map((item) => (
                <div key={item} className="p-2 rounded-lg bg-surface-50 dark:bg-dark-800 text-sm text-surface-600 dark:text-surface-300">
                  {item}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
