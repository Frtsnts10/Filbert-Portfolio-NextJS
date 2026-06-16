import { useState, useEffect, useRef } from "react";
import { Save, Upload, Image as ImageIcon } from "lucide-react";
import { storage } from "@/lib/firebase/config";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import Image from "next/image";
import Cropper from "react-easy-crop";
import "react-easy-crop/react-easy-crop.css";
import getCroppedImg from "@/lib/utils/cropImage";

interface AboutTabProps {
  sectionData: any;
  onSave: (sectionId: string, data: any) => void;
  isLoading: boolean;
}

export function AboutTab({ sectionData, onSave, isLoading }: AboutTabProps) {
  const [form, setForm] = useState<any>({
    name: "F-Root",
    title: "Full-Stack Developer",
    location: "📍 Jakarta, Indonesia",
    bio: "Passionate Front-End Developer and Software Engineer.",
    avatarUrl: "",
    stats: [
      { label: "Years Exp", value: "4+" },
      { label: "Projects", value: "20+" },
      { label: "Technologies", value: "15+" },
    ]
  });

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Crop State
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  const [showCropModal, setShowCropModal] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        setImageSrc(reader.result?.toString() || null);
        setShowCropModal(true);
      });
      reader.readAsDataURL(file);
    }
  };

  const onCropComplete = (croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const uploadCroppedImage = async () => {
    try {
      if (!imageSrc || !croppedAreaPixels) return;
      setUploading(true);
      setShowCropModal(false);

      const croppedImageBlob = await getCroppedImg(imageSrc, croppedAreaPixels, 0);
      if (!croppedImageBlob) throw new Error("Failed to crop image");

      const file = new File([croppedImageBlob], `avatar_${Date.now()}.jpg`, { type: "image/jpeg" });
      const storageRef = ref(storage, `avatars/${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(progress);
        },
        (error) => {
          console.error("Upload error:", error);
          setUploading(false);
        },
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          setForm((prev: any) => ({ ...prev, avatarUrl: downloadURL }));
          setUploading(false);
          setUploadProgress(0);
          setImageSrc(null);
        }
      );
    } catch (e) {
      console.error(e);
      setUploading(false);
    }
  };

  useEffect(() => {
    if (sectionData) {
      setForm({
        name: sectionData.name || "F-Root",
        title: sectionData.title || "Full-Stack Developer",
        location: sectionData.location || "📍 Jakarta, Indonesia",
        bio: sectionData.bio || "Passionate Front-End Developer and Software Engineer.",
        avatarUrl: sectionData.avatarUrl || "",
        stats: sectionData.stats?.length > 0 ? sectionData.stats : [
          { label: "Years Exp", value: "4+" },
          { label: "Projects", value: "20+" },
          { label: "Technologies", value: "15+" },
        ]
      });
    }
  }, [sectionData]);

  return (
    <>
      <div className="flex flex-col h-full space-y-6">
      <div className="flex-1 overflow-y-auto pr-2 no-scrollbar">
        <div className="bg-black/20 border border-white/5 rounded-2xl p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-white/60 mb-2">Display Name</label>
          <input
            type="text"
            value={form.name || ""}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-white/60 mb-2">Job Title</label>
          <input
            type="text"
            value={form.title || ""}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-white/60 mb-2">Location</label>
          <input
            type="text"
            value={form.location || ""}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-white/60 mb-2">Long Bio</label>
          <textarea
            value={form.bio || ""}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            rows={4}
            className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[var(--accent-green)]"
          />
        </div>

        {/* Avatar Upload */}
        <div className="md:col-span-2 pt-4 border-t border-white/5">
          <label className="block text-sm font-medium text-white/60 mb-4">Profile Picture</label>
          <div className="flex items-center gap-6">
            <div className="relative w-24 h-24 rounded-full border-2 border-[var(--accent-green)] overflow-hidden bg-black/40 flex-shrink-0 flex items-center justify-center">
              {form.avatarUrl ? (
                <Image src={form.avatarUrl} alt="Avatar" fill className="object-cover" />
              ) : (
                <ImageIcon className="text-white/20 w-8 h-8" />
              )}
              {uploading && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="text-xs font-mono text-[var(--accent-green)]">{Math.round(uploadProgress)}%</span>
                </div>
              )}
            </div>
            <div className="flex-1">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                ref={fileInputRef}
                onChange={handleFileSelect}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm text-white transition-colors disabled:opacity-50"
              >
                <Upload size={16} />
                {uploading ? "Uploading..." : "Upload New Image"}
              </button>
              <p className="text-xs text-white/40 mt-2">Recommended: Square image, max 2MB. Stored in Firebase Storage.</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="md:col-span-2 pt-4 border-t border-white/5">
          <label className="block text-sm font-medium text-white/60 mb-4">Quick Stats</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {form.stats?.map((stat: any, idx: number) => (
              <div key={idx} className="bg-black/40 border border-white/10 rounded-xl p-4">
                <label className="block text-xs font-mono text-white/40 mb-2 uppercase">{stat.label}</label>
                <input
                  type="text"
                  value={stat.value}
                  onChange={(e) => {
                    const newStats = [...form.stats];
                    newStats[idx].value = e.target.value;
                    setForm({ ...form, stats: newStats });
                  }}
                  className="w-full bg-transparent text-xl font-bold text-white focus:outline-none focus:text-[var(--accent-green)] transition-colors"
                />
              </div>
            ))}
          </div>
        </div>
          </div>
        </div>
      </div>

      <div className="flex-shrink-0 flex justify-end">
        <button
          onClick={() => onSave("about", form)}
          disabled={isLoading}
          className="flex items-center gap-2 px-6 py-2.5 bg-[var(--accent-green)] text-black rounded-lg font-bold hover:bg-[var(--accent-green)]/90 transition-colors disabled:opacity-50"
        >
          <Save size={18} />
          Save About Content
        </button>
      </div>
    </div>

      {/* Crop Modal */}
      {showCropModal && imageSrc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="text-xl font-bold mb-4 text-white">Crop Profile Picture</h3>
            
            <div className="relative w-full h-64 bg-black/50 rounded-xl overflow-hidden mb-6">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
                style={{
                  containerStyle: {
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)'
                  },
                  mediaStyle: {
                    maxWidth: 'none', // Critical to override Tailwind img reset
                    willChange: 'transform'
                  },
                  cropAreaStyle: {
                    border: '2px solid rgba(0, 255, 136, 0.5)', // Match theme accent
                    boxShadow: '0 0 0 9999em rgba(0,0,0,0.5)'
                  }
                }}
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-xs font-mono text-white/50 mb-2 uppercase">Zoom</label>
              <input
                type="range"
                value={zoom}
                min={1}
                max={3}
                step={0.1}
                aria-labelledby="Zoom"
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-full accent-[var(--accent-green)]"
              />
            </div>

            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowCropModal(false)}
                className="px-4 py-2 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={uploadCroppedImage}
                className="px-4 py-2 bg-[var(--accent-green)] text-black rounded-lg text-sm font-bold hover:bg-[var(--accent-green)]/90 transition-colors"
              >
                Crop & Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
