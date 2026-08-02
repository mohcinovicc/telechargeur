import React, { useState, useRef, useEffect } from 'react';
import { Upload, Link as LinkIcon, FileVideo, AlertCircle, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import { QualitySelector } from './QualitySelector';
import { ProgressTracker } from './ProgressTracker';
import { ResultCard } from './ResultCard';
import { BitrateOption, JobStatus } from '../types';

const SUPPORTED_FORMATS = ['MP4', 'MOV', 'AVI', 'MKV', 'WEBM', 'FLV', 'WMV', 'M4V', '3GP'];

export const Converter: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'file' | 'url'>('file');
  const [selectedBitrate, setSelectedBitrate] = useState<BitrateOption>('320');
  
  // File state
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // URL state
  const [urlInput, setUrlInput] = useState<string>('');
  const [urlError, setUrlError] = useState<string | null>(null);

  // Job state
  const [currentJob, setCurrentJob] = useState<JobStatus | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Status polling
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (currentJob && currentJob.status !== 'completed' && currentJob.status !== 'error') {
      timer = setInterval(async () => {
        try {
          const res = await fetch(`/api/status/${currentJob.id}`);
          if (res.ok) {
            const data: JobStatus = await res.json();
            setCurrentJob(data);
          }
        } catch (err) {
          console.error('Failed to poll status:', err);
        }
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [currentJob]);

  // Drag & drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (file: File) => {
    setErrorMessage(null);
    const ext = file.name.split('.').pop()?.toUpperCase() || '';
    if (!SUPPORTED_FORMATS.includes(ext)) {
      setErrorMessage(`Format non supporté .${ext.toLowerCase()}. Formats acceptés : ${SUPPORTED_FORMATS.join(', ')}`);
      return;
    }
    if (file.size > 2 * 1024 * 1024 * 1024) {
      setErrorMessage('La taille du fichier dépasse la limite maximale autorisée de 2 Go.');
      return;
    }
    setSelectedFile(file);
  };

  const handleUrlInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setUrlInput(val);
    setUrlError(null);

    if (val.toLowerCase().includes('youtube.com') || val.toLowerCase().includes('youtu.be')) {
      setUrlError('La conversion des vidéos YouTube n’est pas autorisée en raison des conditions d’utilisation.');
    }
  };

  // Submit Upload File
  const handleUploadSubmit = async () => {
    if (!selectedFile) return;
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const formData = new FormData();
      formData.append('video', selectedFile);
      formData.append('bitrate', selectedBitrate);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Échec du téléversement');
      }

      const convertRes = await fetch('/api/convert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId: data.jobId, bitrate: selectedBitrate, tempPath: data.tempPath }),
      });

      const convertData = await convertRes.json();
      if (!convertRes.ok) throw new Error(convertData.error);

      setCurrentJob({
        id: data.jobId,
        status: 'uploading',
        progress: 15,
        stage: 'Téléversement de la vidéo et vérification...',
        filename: `${selectedFile.name.replace(/\.[^/.]+$/, '')}.mp3`,
        originalFilename: selectedFile.name,
        duration: 0,
        fileSize: selectedFile.size,
        bitrate: selectedBitrate,
        format: selectedFile.name.split('.').pop()?.toUpperCase() || 'MP4'
      });
    } catch (err: any) {
      setErrorMessage(err.message || 'Échec du téléversement');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Submit URL Convert
  const handleUrlSubmit = async () => {
    if (!urlInput.trim() || urlError) return;
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/convert-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: urlInput.trim(), bitrate: selectedBitrate }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Échec de la conversion URL');

      setCurrentJob({
        id: data.jobId,
        status: 'downloading',
        progress: 10,
        stage: `Récupération du flux vidéo depuis ${data.platform || 'URL'}...`,
        filename: `Audio_${data.jobId.slice(0, 6)}.mp3`,
        originalFilename: urlInput,
        duration: 0,
        fileSize: 0,
        bitrate: selectedBitrate,
        format: data.platform || 'URL'
      });
    } catch (err: any) {
      setErrorMessage(err.message || 'Échec du téléchargement de la vidéo URL');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setCurrentJob(null);
    setSelectedFile(null);
    setUrlInput('');
    setErrorMessage(null);
    setUrlError(null);
  };

  return (
    <section id="converter" className="w-full max-w-4xl mx-auto px-4 py-6">
      {currentJob ? (
        currentJob.status === 'completed' ? (
          <ResultCard job={currentJob} onReset={handleReset} />
        ) : (
          <ProgressTracker job={currentJob} onReset={handleReset} />
        )
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl transition-all duration-300">
          {/* Tabs header */}
          <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl mb-6">
            <button
              onClick={() => { setActiveTab('file'); setErrorMessage(null); }}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'file'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-md'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Upload className="w-4 h-4" />
              <span>Convertir un Fichier Vidéo (MP4, MOV...)</span>
            </button>

            <button
              onClick={() => { setActiveTab('url'); setErrorMessage(null); }}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'url'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-md'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <LinkIcon className="w-4 h-4" />
              <span>Convertir depuis une URL Vidéo</span>
            </button>
          </div>

          {/* TAB 1: File Upload */}
          {activeTab === 'file' && (
            <div className="space-y-6">
              <input
                ref={fileInputRef}
                type="file"
                accept=".mp4,.mov,.avi,.mkv,.webm,.flv,.wmv,.m4v,.3gp"
                className="hidden"
                onChange={handleFileChange}
              />

              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-200 ${
                  dragActive
                    ? 'border-indigo-500 bg-indigo-500/10 scale-[1.01]'
                    : selectedFile
                    ? 'border-emerald-500 bg-emerald-500/5'
                    : 'border-slate-300 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 bg-slate-50/50 dark:bg-slate-800/30'
                }`}
              >
                {selectedFile ? (
                  <div className="flex flex-col items-center space-y-3">
                    <div className="p-4 rounded-full bg-emerald-500/20 text-emerald-500">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <div className="text-sm font-bold text-slate-800 dark:text-slate-100">{selectedFile.name}</div>
                    <div className="text-xs text-slate-500">
                      {(selectedFile.size / (1024 * 1024)).toFixed(2)} Mo • Prêt pour conversion
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}
                      className="text-xs font-semibold text-rose-500 hover:underline pt-1"
                    >
                      Choisir un autre fichier
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center space-y-4">
                    <div className="p-4 rounded-2xl bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 shadow-inner">
                      <FileVideo className="w-10 h-10 animate-bounce" style={{ animationDuration: '4s' }} />
                    </div>
                    <div>
                      <p className="text-base font-bold text-slate-800 dark:text-slate-100">
                        Glissez & déposez votre vidéo MP4 ici, ou{' '}
                        <span className="text-indigo-600 dark:text-indigo-400 underline">Parcourir</span>
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Utilisez le meilleur <strong className="text-indigo-500">Convertisseur MP3</strong>. Supporte jusqu'à <span className="font-semibold text-indigo-500">2 Go</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
                      {SUPPORTED_FORMATS.map((fmt) => (
                        <span key={fmt} className="px-2.5 py-1 rounded-md bg-slate-200 dark:bg-slate-800 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          .{fmt.toLowerCase()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <QualitySelector selectedBitrate={selectedBitrate} onSelect={setSelectedBitrate} />

              {errorMessage && (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-medium flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                disabled={!selectedFile || isSubmitting}
                onClick={handleUploadSubmit}
                className={`w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center space-x-2 transition-all ${
                  selectedFile && !isSubmitting
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-glow hover:scale-[1.01]'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>{isSubmitting ? 'Téléversement en cours...' : 'CONVERTIR MP4 EN MP3 GRATUITEMENT'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* TAB 2: URL Converter */}
          {activeTab === 'url' && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wider">
                  Collez l'URL de la Vidéo Publique
                </label>
                <div className="relative">
                  <input
                    type="url"
                    value={urlInput}
                    onChange={handleUrlInputChange}
                    placeholder="https://www.tiktok.com/@user/video/... ou Vimeo, Twitch, IG"
                    className="w-full pl-4 pr-12 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <div className="absolute right-3 top-3.5 text-slate-400">
                    <LinkIcon className="w-5 h-5" />
                  </div>
                </div>

                {urlError && (
                  <div className="mt-2 text-xs font-semibold text-amber-500 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{urlError}</span>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Plateformes vidéo prises en charge :
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 flex flex-wrap gap-2">
                  {['TikTok', 'Instagram', 'Facebook', 'X (Twitter)', 'Vimeo', 'Twitch', 'Reddit', 'Snapchat', 'Dailymotion', 'Pinterest', 'LinkedIn', 'Threads', 'Bluesky'].map(p => (
                    <span key={p} className="px-2 py-0.5 rounded bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-[11px] font-medium">
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <QualitySelector selectedBitrate={selectedBitrate} onSelect={setSelectedBitrate} />

              {errorMessage && (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-medium flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                disabled={!urlInput.trim() || !!urlError || isSubmitting}
                onClick={handleUrlSubmit}
                className={`w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center space-x-2 transition-all ${
                  urlInput.trim() && !urlError && !isSubmitting
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-glow hover:scale-[1.01]'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>{isSubmitting ? 'Récupération...' : 'CONVERTIR URL EN MP3'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
