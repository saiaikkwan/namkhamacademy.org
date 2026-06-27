'use client';
import { useEffect, useState } from 'react';

export default function AnalyticsPage() {
  const [data, setData] = useState(null);
  useEffect(() => { fetch('/api/analytics').then(r => r.json()).then(setData); }, []);
  if (!data) return <div className="text-gray-400"><i className="fas fa-spinner fa-spin mr-2"></i>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Analytics</h1>
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[{l:'Total Views',v:data.total},{l:'Today',v:data.today},{l:'This Month',v:data.month},{l:'Unique Today',v:data.unique}].map(s => (
          <div key={s.l} className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-5 text-center"><div className="text-2xl font-black text-yellow-500">{s.v?.toLocaleString()}</div><div className="text-gray-500 text-xs mt-1">{s.l}</div></div>
        ))}</div>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-5"><h3 className="text-yellow-500 font-bold mb-4">Top Pages</h3><table className="w-full text-left text-sm"><thead><tr className="text-yellow-500 text-xs uppercase"><th className="pb-2">Page</th><th className="pb-2">Views</th></tr></thead><tbody>{data.top_pages?.map(p => <tr key={p.page_url} className="border-t border-[#262626]"><td className="py-2 text-xs">{p.page_url}</td><td className="py-2"><span className="px-2 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded-full">{p.views}</span></td></tr>)}</tbody></table></div>
        <div className="bg-[#1A1A1A] border border-[#262626] rounded-xl p-5"><h3 className="text-yellow-500 font-bold mb-4">Recent Visitors</h3><table className="w-full text-left text-sm"><thead><tr className="text-yellow-500 text-xs uppercase"><th className="pb-2">Page</th><th className="pb-2">Time</th></tr></thead><tbody>{data.recent?.map(v => <tr key={v.id} className="border-t border-[#262626]"><td className="py-2 text-xs">{v.page_url}</td><td className="py-2 text-xs text-gray-500">{new Date(v.viewed_at).toLocaleString()}</td></tr>)}</tbody></table></div>
      </div>
    </div>
  );
}