'use client';
import { useEffect, useState, useRef } from 'react';

export default function AdminGalleryPage() {
  const [images, setImages] = useState([]);
  const [alert, setAlert] = useState(null);
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState('General');
  const fileRef = useRef();
  const textRef = useRef();

  useEffect(() => { loadImages(); }, []);
  const loadImages = async () => { const res = await fetch('/api/gallery'); setImages(await res.json()); };
  const showAlert = (type, msg) => { setAlert({ type, msg }); setTimeout(() => setAlert(null), 3000); };

  const handleUpload = async (e) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) return;
    const fd = new FormData(); fd.append('image', file); fd.append('caption', caption); fd.append('category', category);
    const res = await fetch('/api/gallery', { method: 'POST', body: fd });
    if ((await res.json()).success) {
      showAlert('success', 'Uploaded!');
      setCaption(''); setCategory('General'); fileRef.current.value = ''; textRef.current.value = ''; loadImages();
    }
  };

  const handleDelete = async (id) => { if (confirm('Delete?')) { await fetch(`/api/gallery?id=${id}`, { method: 'DELETE' }); loadImages(); } };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Manage Gallery</h1>
      {alert && <div className={`p-4 rounded-lg mb-4 text-sm flex items-center gap-2 ${alert.type === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'}`}><i className={`fas ${alert.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i> {alert.msg}</div>}
      <form onSubmit={handleUpload} className="bg-[#1A1A1A] border border-[#262626] rounded-2xl p-6 mb-8">
        <div className="grid grid-cols-2 gap-4">
          <div className="mb-4">
            <label className="text-gray-400 text-sm mb-1 block">Image</label>
            <div className="flex">
              <input ref={textRef} type="text" readOnly placeholder="Choose image..." className="flex-1 p-3 bg-black border border-[#262626] rounded-l-lg text-white" />
              <label className="px-4 py-3 bg-yellow-500 text-black font-semibold rounded-r-lg cursor-pointer hover:bg-yellow-400 transition">Browse<input ref={fileRef} type="file" accept="image/*" required className="hidden" onChange={e => { textRef.current.value = e.target.files[0]?.name || ''; }} /></label>
            </div>
          </div>
          <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Category</label><input value={category} onChange={e => setCategory(e.target.value)} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none" /></div>
          <div className="mb-4 col-span-2"><label className="text-gray-400 text-sm mb-1 block">Caption</label><input value={caption} onChange={e => setCaption(e.target.value)} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none" required /></div>
        </div>
        <button type="submit" className="btn-primary"><i className="fas fa-upload mr-2"></i>Upload Image</button>
      </form>
      <div className="grid grid-cols-4 gap-4">
        {images.map(img => (
          <div key={img.id} className="bg-[#1A1A1A] border border-[#262626] rounded-xl overflow-hidden">
            <img src={img.image} alt={img.caption} className="w-full h-36 object-cover" />
            <div className="p-3"><p className="text-sm">{img.caption}</p><span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded-full">{img.category}</span><button onClick={() => handleDelete(img.id)} className="text-red-400 text-xs hover:underline float-right mt-1">Delete</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}