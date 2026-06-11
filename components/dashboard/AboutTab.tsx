import { useState, useEffect, useRef } from "react";
import { Save, Upload, Image as ImageIcon } from "lucide-react";
import { storage } from "@/lib/firebase/config";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import Image from "next/image";

interface AboutTabProps {
  sectionData: any;
  onSave: (sectionId: string, data: any) => void;
  isLoading: boolean;
}

export function AboutTab({ sectionData, onSave, isLoading }: AboutTabProps) {
  const [form, setForm] = useState<any>({
    name: "Filbert",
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

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const storageRef = ref(storage, `avatars/${Date.now()}_${file.name}`);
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
        }
      );
    } catch (error) {
      console.error(error);
      setUploading(false);
    }
  };

  useEffect(() => {
    if (sectionData) {
      setForm({
        name: sectionData.name || "Filbert",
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
                onChange={handleImageUpload}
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
  );
}
