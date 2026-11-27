import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Upload,
  Sparkles,
  SlidersHorizontal,
  Download,
  ArrowRight,
  RefreshCw,
  Columns2,
  MoveHorizontal,
  KeyRound,
  Check,
  Image as ImageIcon,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { AI_STYLES, type AIStyleOption } from '../data/siraData';

interface BasePreset {
  id: string;
  label: string;
  roomType: string;
  beforeImage: string;
  isPixelAlignedHero?: boolean;
}

const BASE_PRESETS: BasePreset[] = [
  {
    id: 'living-shell',
    label: 'Living Room Shell',
    roomType: 'Living Room',
    beforeImage: '/images/ai-before-living.jpg',
    isPixelAlignedHero: true,
  },
  {
    id: 'apartment-open',
    label: 'Open-Plan Apartment',
    roomType: 'Dining & Lounge',
    beforeImage: '/images/project-apartment.jpg',
  },
  {
    id: 'master-suite',
    label: 'Master Bedroom',
    roomType: 'Master Bedroom',
    beforeImage: '/images/service-residential.jpg',
  },
  {
    id: 'kitchen-space',
    label: 'Modular Kitchen',
    roomType: 'Modular Kitchen',
    beforeImage: '/images/service-kitchen.jpg',
  },
];

const COLOR_MOODS = [
  {
    id: 'ivory-travertine',
    name: 'Warm Ivory & Travertine',
    swatches: ['#F7F5F0', '#D8C8B5', '#B69A70', '#222222'],
    canvasTint: 'rgba(216, 200, 181, 0.22)',
  },
  {
    id: 'charcoal-oak',
    name: 'Charcoal & Smoked Oak',
    swatches: ['#EAE6DF', '#8E7964', '#3D3833', '#222222'],
    canvasTint: 'rgba(55, 48, 42, 0.20)',
  },
  {
    id: 'linen-gold',
    name: 'Beige Linen & Muted Gold',
    swatches: ['#F7F5F0', '#E3D5C3', '#B69A70', '#5E503F'],
    canvasTint: 'rgba(182, 154, 112, 0.20)',
  },
];

const LIGHTING_MOODS = [
  { id: 'golden-hour', name: 'Golden Afternoon', filter: 'brightness(1.03) contrast(1.05) sepia(0.14) saturate(0.95)' },
  { id: 'morning-daylight', name: 'Crisp Morning Daylight', filter: 'brightness(1.06) contrast(1.03) sepia(0.05) saturate(0.92)' },
  { id: 'warm-evening', name: 'Warm Evening 2700K', filter: 'brightness(0.96) contrast(1.09) sepia(0.20) saturate(0.90)' },
];

export default function AIDesignerPage() {
  const [selectedPreset, setSelectedPreset] = useState<BasePreset>(BASE_PRESETS[0]);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const [selectedStyle, setSelectedStyle] = useState<AIStyleOption>(AI_STYLES[0]);
  const [roomType, setRoomType] = useState<string>('Living Room');
  const [colorMood, setColorMood] = useState(COLOR_MOODS[0]);
  const [lightingMood, setLightingMood] = useState(LIGHTING_MOODS[0]);
  const [customNotes, setCustomNotes] = useState(
    'Curved bouclé seating, honed travertine coffee table, sheer linen drapery, and muted brass accents.'
  );

  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(true);
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side'>('slider');
  const [renderedAfterUrl, setRenderedAfterUrl] = useState<string>('/images/ai-after-living-luxury.jpg');

  // Optional live Gemini API mode
  const [showApiPanel, setShowApiPanel] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [apiStatusNote, setApiStatusNote] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeBeforeImage = uploadedPreviewUrl || selectedPreset.beforeImage;

  const renderCanvasConcept = async (sourceImgUrl: string, targetStyle: AIStyleOption) => {
    // When using the Living Room Shell preset with Quiet Luxury and no custom upload,
    // use the pixel-aligned high-resolution studio render directly.
    if (
      !uploadedPreviewUrl &&
      selectedPreset.isPixelAlignedHero &&
      targetStyle.id === 'quiet-luxury' &&
      lightingMood.id === 'golden-hour'
    ) {
      return targetStyle.previewImage;
    }

    // For uploaded photos or other combinations, generate a real canvas-graded concept image
    return new Promise<string>((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxW = 1280;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(targetStyle.previewImage);
          return;
        }

        // If preset is the grayscale living shell and another style is picked, use that style's curated room
        if (!uploadedPreviewUrl && selectedPreset.isPixelAlignedHero) {
          const styleImg = new Image();
          styleImg.crossOrigin = 'anonymous';
          styleImg.onload = () => {
            ctx.filter = lightingMood.filter;
            ctx.drawImage(styleImg, 0, 0, canvas.width, canvas.height);
            ctx.filter = 'none';
            ctx.fillStyle = colorMood.canvasTint;
            ctx.globalCompositeOperation = 'soft-light';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.globalCompositeOperation = 'source-over';
            resolve(canvas.toDataURL('image/jpeg', 0.92));
          };
          styleImg.onerror = () => resolve(targetStyle.previewImage);
          styleImg.src = targetStyle.previewImage;
          return;
        }

        // Uploaded user image: apply architectural tone, lighting warmth, and soft vignette grading
        ctx.filter = `${lightingMood.filter}`;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        ctx.filter = 'none';

        ctx.fillStyle = colorMood.canvasTint;
        ctx.globalCompositeOperation = 'soft-light';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const grad = ctx.createRadialGradient(
          canvas.width * 0.5,
          canvas.height * 0.45,
          canvas.width * 0.2,
          canvas.width * 0.5,
          canvas.height * 0.5,
          canvas.width * 0.78
        );
        grad.addColorStop(0, 'rgba(247, 245, 240, 0.04)');
        grad.addColorStop(1, 'rgba(34, 34, 34, 0.22)');
        ctx.globalCompositeOperation = 'multiply';
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = 'source-over';

        resolve(canvas.toDataURL('image/jpeg', 0.92));
      };
      img.onerror = () => resolve(targetStyle.previewImage);
      img.src = sourceImgUrl;
    });
  };

  useEffect(() => {
    let active = true;
    renderCanvasConcept(activeBeforeImage, selectedStyle).then((url) => {
      if (active) setRenderedAfterUrl(url);
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFileUpload = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const objectUrl = URL.createObjectURL(file);
    setUploadedPreviewUrl(objectUrl);
    setUploadedFileName(file.name);
    setApiStatusNote(null);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setApiStatusNote(null);

    try {
      if (apiKey.trim()) {
        // Attempt live Gemini image generation if user supplied a key
        const prompt = `Redesign this ${roomType} interior in ${selectedStyle.name} luxury style. Colour palette: ${colorMood.name}. Lighting: ${lightingMood.name}. Architectural notes: ${customNotes}. Photorealistic Architectural Digest photography, warm, refined, clean composition.`;
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp-image-generation:generateContent?key=${encodeURIComponent(
            apiKey.trim()
          )}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseModalities: ['TEXT', 'IMAGE'] },
            }),
          }
        );

        if (resp.ok) {
          const data = await resp.json();
          const parts = data?.candidates?.[0]?.content?.parts || [];
          const imgPart = parts.find((p: { inlineData?: { data: string; mimeType: string } }) => p.inlineData?.data);
          if (imgPart?.inlineData) {
            setRenderedAfterUrl(
              `data:${imgPart.inlineData.mimeType || 'image/png'};base64,${imgPart.inlineData.data}`
            );
            setApiStatusNote('Generated live via connected Gemini API key.');
            setHasGenerated(true);
            setIsGenerating(false);
            return;
          }
        }
        setApiStatusNote(
          'Live API endpoint did not return an image for this key/model; displaying SIRA Studio Visualisation Engine preview instead.'
        );
      }

      // Studio simulation delay for smooth luxury UX
      await new Promise((r) => setTimeout(r, 950));
      const url = await renderCanvasConcept(activeBeforeImage, selectedStyle);
      setRenderedAfterUrl(url);
      setHasGenerated(true);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadConcept = () => {
    const link = document.createElement('a');
    link.href = renderedAfterUrl;
    link.download = `SIRA-AI-${selectedStyle.id}-${roomType.toLowerCase().replace(/\s+/g, '-')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const conceptBriefSummary = `AI Visualisation Concept — Style: ${selectedStyle.name}, Room: ${roomType}, Palette: ${colorMood.name}, Lighting: ${lightingMood.name}. Notes: ${customNotes}`;

  return (
    <div>
      <PageHero
        eyebrow="Interactive AI Studio"
        title="Your Dream Space, Visualised by AI."
        subtitle="Upload a photo of your room or inspiration space, select a SIRA aesthetic direction, and preview a personalised design concept with material recommendations."
        breadcrumbCurrent="AI Interior Designer"
        backgroundImage="/images/hero-living.jpg"
      />

      <section className="bg-[#F7F5F0] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Studio Header Notice */}
          <div className="mb-8 flex flex-col justify-between gap-4 border border-[#D8C8B5]/80 bg-white px-6 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <Sparkles className="h-4 w-4 shrink-0 text-[#B69A70]" />
              <p className="text-xs font-light text-[#222222]/80">
                <strong className="font-medium text-[#222222]">SIRA AI Visualiser Demo:</strong>{' '}
                Works instantaneously with uploaded photos or studio presets. Optionally connect a
                Gemini API key for live cloud image generation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowApiPanel((v) => !v)}
              className="font-nav inline-flex shrink-0 items-center gap-1.5 border border-[#D8C8B5] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#222222] transition-colors hover:border-[#B69A70] hover:text-[#B69A70] cursor-pointer"
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span>{apiKey ? 'API Key Connected' : 'Connect Live AI Key'}</span>
            </button>
          </div>

          {showApiPanel && (
            <div className="mb-8 border border-[#B69A70]/60 bg-white p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-end">
                <div className="flex-1">
                  <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]/75">
                    Optional Gemini API Key (Stored only in browser memory for this session)
                  </label>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="AIza..."
                    className="w-full border border-[#D8C8B5] bg-[#F7F5F0]/50 px-4 py-2.5 text-sm text-[#222222] outline-none focus:border-[#B69A70]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setShowApiPanel(false)}
                  className="font-nav bg-[#222222] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#B69A70] cursor-pointer"
                >
                  Save &amp; Close
                </button>
              </div>
            </div>
          )}

          {/* Main Studio Workspace */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* LEFT PANEL: CONTROLS */}
            <div className="space-y-7 border border-[#D8C8B5]/70 bg-white p-6 sm:p-8 lg:col-span-5">
              {/* Step 1: Space Input */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
                    01 · Reference Space
                  </span>
                  {uploadedPreviewUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setUploadedPreviewUrl(null);
                        setUploadedFileName(null);
                      }}
                      className="font-nav text-[10px] uppercase tracking-[0.14em] text-[#222222]/60 underline hover:text-[#222222] cursor-pointer"
                    >
                      Use Studio Preset
                    </button>
                  )}
                </div>

                {/* Upload Dropzone */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleFileUpload(e.dataTransfer.files?.[0]);
                  }}
                  className="mt-3 flex cursor-pointer flex-col items-center justify-center border border-dashed border-[#B69A70]/70 bg-[#F7F5F0]/70 px-4 py-5 text-center transition-colors hover:bg-[#F7F5F0]"
                >
                  <Upload className="h-5 w-5 text-[#B69A70]" />
                  <p className="mt-2 text-xs font-medium text-[#222222]">
                    {uploadedFileName ? `Uploaded: ${uploadedFileName}` : 'Upload Your Room or Inspiration Photo'}
                  </p>
                  <p className="mt-0.5 text-[11px] font-light text-[#222222]/60">
                    Click to browse or drag &amp; drop (JPG, PNG, WEBP)
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e.target.files?.[0])}
                  />
                </div>

                {/* Base Presets */}
                <p className="font-nav mt-4 mb-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#222222]/60">
                  Or Choose an Architectural Base Space
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {BASE_PRESETS.map((preset) => {
                    const active = !uploadedPreviewUrl && selectedPreset.id === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setUploadedPreviewUrl(null);
                          setUploadedFileName(null);
                          setSelectedPreset(preset);
                          setRoomType(preset.roomType);
                        }}
                        className={`flex items-center gap-2 border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-[#222222] bg-[#222222] text-white'
                            : 'border-[#D8C8B5]/80 bg-[#F7F5F0]/40 text-[#222222] hover:border-[#B69A70]'
                        }`}
                      >
                        <ImageIcon className="h-3.5 w-3.5 shrink-0 text-[#B69A70]" />
                        <span className="truncate">{preset.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Style Selection */}
              <div className="border-t border-[#D8C8B5]/50 pt-6">
                <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
                  02 · Preferred Design Style
                </span>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {AI_STYLES.map((style) => {
                    const active = selectedStyle.id === style.id;
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => setSelectedStyle(style)}
                        className={`border p-3 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#B69A70] bg-[#F7F5F0] ring-1 ring-[#B69A70]'
                            : 'border-[#D8C8B5]/70 bg-white hover:border-[#B69A70]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-sm font-medium text-[#222222]">
                            {style.name}
                          </span>
                          {active && <Check className="h-3.5 w-3.5 text-[#B69A70]" />}
                        </div>
                        <p className="mt-1 text-[11px] font-light leading-snug text-[#222222]/65">
                          {style.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Room, Palette & Lighting */}
              <div className="space-y-4 border-t border-[#D8C8B5]/50 pt-6">
                <span className="font-nav block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
                  03 · Space, Palette &amp; Atmosphere
                </span>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#222222]/75">
                      Room Function
                    </label>
                    <select
                      value={roomType}
                      onChange={(e) => setRoomType(e.target.value)}
                      className="w-full border border-[#D8C8B5] bg-[#F7F5F0]/50 px-3 py-2.5 text-xs text-[#222222] outline-none focus:border-[#B69A70]"
                    >
                      <option>Living Room</option>
                      <option>Master Bedroom</option>
                      <option>Modular Kitchen</option>
                      <option>Dining &amp; Lounge</option>
                      <option>Executive Office</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#222222]/75">
                      Lighting Mood
                    </label>
                    <select
                      value={lightingMood.id}
                      onChange={(e) => {
                        const found = LIGHTING_MOODS.find((m) => m.id === e.target.value);
                        if (found) setLightingMood(found);
                      }}
                      className="w-full border border-[#D8C8B5] bg-[#F7F5F0]/50 px-3 py-2.5 text-xs text-[#222222] outline-none focus:border-[#B69A70]"
                    >
                      {LIGHTING_MOODS.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#222222]/75">
                    Material &amp; Colour Direction
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {COLOR_MOODS.map((mood) => (
                      <button
                        key={mood.id}
                        type="button"
                        onClick={() => setColorMood(mood)}
                        className={`flex items-center justify-between border px-3.5 py-2.5 text-xs transition-colors cursor-pointer ${
                          colorMood.id === mood.id
                            ? 'border-[#222222] bg-[#F7F5F0] font-medium'
                            : 'border-[#D8C8B5]/70 bg-white hover:border-[#B69A70]'
                        }`}
                      >
                        <span>{mood.name}</span>
                        <span className="flex items-center gap-1">
                          {mood.swatches.map((hex) => (
                            <span
                              key={hex}
                              className="h-3.5 w-3.5 rounded-full border border-black/10"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-nav mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#222222]/75">
                    Custom Styling Notes
                  </label>
                  <textarea
                    rows={2}
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="E.g. Fluted oak feature wall, travertine table, warm indirect lighting..."
                    className="w-full resize-none border border-[#D8C8B5] bg-[#F7F5F0]/40 px-3.5 py-2.5 text-xs text-[#222222] outline-none focus:border-[#B69A70]"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="font-nav flex w-full items-center justify-center gap-2.5 bg-[#222222] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#B69A70] hover:text-white disabled:opacity-60 cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Visualising Concept...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 text-[#D8C8B5]" />
                    <span>Generate AI Design Concept</span>
                  </>
                )}
              </button>
            </div>

            {/* RIGHT PANEL: OUTPUT & ARCHITECTURAL BRIEF */}
            <div className="space-y-6 lg:col-span-7">
              <div className="border border-[#D8C8B5]/70 bg-white p-5 sm:p-7">
                {/* Toolbar */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
                      Visualisation Output
                    </span>
                    <h2 className="font-serif text-xl font-medium text-[#222222] sm:text-2xl">
                      {selectedStyle.name} · {roomType}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setViewMode('slider')}
                      className={`font-nav inline-flex items-center gap-1.5 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        viewMode === 'slider'
                          ? 'bg-[#222222] text-white'
                          : 'border border-[#D8C8B5] text-[#222222]'
                      }`}
                    >
                      <MoveHorizontal className="h-3.5 w-3.5" />
                      <span>Slider</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('side-by-side')}
                      className={`font-nav inline-flex items-center gap-1.5 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        viewMode === 'side-by-side'
                          ? 'bg-[#222222] text-white'
                          : 'border border-[#D8C8B5] text-[#222222]'
                      }`}
                    >
                      <Columns2 className="h-3.5 w-3.5" />
                      <span>Split</span>
                    </button>
                  </div>
                </div>

                {/* Visualisation Frame */}
                <div className="relative">
                  {isGenerating && (
                    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#222222]/75 text-white backdrop-blur-sm">
                      <SlidersHorizontal className="h-8 w-8 animate-pulse text-[#B69A70]" />
                      <p className="font-serif mt-3 text-xl">Composing Your Interior Concept...</p>
                      <p className="font-nav mt-1 text-[10px] uppercase tracking-[0.22em] text-[#D8C8B5]">
                        Applying {selectedStyle.name} &amp; {lightingMood.name}
                      </p>
                    </div>
                  )}

                  {viewMode === 'slider' ? (
                    <BeforeAfterSlider
                      beforeImage={activeBeforeImage}
                      afterImage={renderedAfterUrl}
                      beforeLabel={uploadedPreviewUrl ? 'Your Uploaded Space' : 'Reference Space'}
                      afterLabel={`SIRA AI · ${selectedStyle.name}`}
                      aspectClass="aspect-[16/11]"
                    />
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="relative overflow-hidden bg-[#222222]">
                        <img
                          src={activeBeforeImage}
                          alt="Reference space"
                          className="aspect-[4/3] w-full object-cover"
                        />
                        <span className="font-nav absolute top-3 left-3 bg-[#222222]/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-white">
                          Before
                        </span>
                      </div>
                      <div className="relative overflow-hidden bg-[#222222]">
                        <img
                          src={renderedAfterUrl}
                          alt="AI generated interior concept"
                          className="aspect-[4/3] w-full object-cover"
                        />
                        <span className="font-nav absolute top-3 left-3 bg-[#B69A70] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                          AI Concept
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {apiStatusNote && (
                  <p className="mt-3 text-xs font-light text-[#B69A70]">{apiStatusNote}</p>
                )}

                {/* Action Bar */}
                {hasGenerated && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8C8B5]/60 pt-5">
                    <button
                      type="button"
                      onClick={handleDownloadConcept}
                      className="font-nav inline-flex items-center gap-2 border border-[#222222] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#222222] transition-colors hover:bg-[#222222] hover:text-white cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Concept</span>
                    </button>

                    <Link
                      to={`/contact?service=${encodeURIComponent(
                        'Space Planning & 3D Visualisation'
                      )}&brief=${encodeURIComponent(conceptBriefSummary)}`}
                      className="font-nav inline-flex items-center gap-2 bg-[#B69A70] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#222222]"
                    >
                      <span>Bring This Concept to Life</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>

              {/* AI Architectural Material & Lighting Breakdown */}
              <div className="border border-[#D8C8B5]/70 bg-white p-6 sm:p-7">
                <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B69A70]">
                  Studio Design Breakdown
                </p>
                <h3 className="font-serif mt-1.5 text-2xl font-medium text-[#222222]">
                  Recommended Material &amp; Spatial Direction
                </h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-[#222222]/80">
                  {selectedStyle.architecturalNotes}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]">
                      Curated Finishes
                    </p>
                    <ul className="mt-2.5 space-y-2 text-xs font-light text-[#222222]/80">
                      {selectedStyle.materials.map((mat) => (
                        <li key={mat} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#B69A70]" />
                          <span>{mat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222222]">
                      Lighting &amp; Colour Palette
                    </p>
                    <p className="mt-2 text-xs font-light leading-relaxed text-[#222222]/75">
                      {selectedStyle.lightingDirection}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {selectedStyle.palette.map((swatch) => (
                        <div key={swatch.name} className="flex items-center gap-1.5">
                          <span
                            className="h-4 w-4 rounded-full border border-black/15"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span className="text-[11px] font-light text-[#222222]/75">
                            {swatch.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
