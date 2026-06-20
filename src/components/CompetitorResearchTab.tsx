import React, { useState } from 'react';
import { Play, Layers, Image, Users, FileText, ClipboardList, Search, Plus, Trash2, Globe, Heart, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface LibraryItem {
  id: string;
  type: 'video' | 'channel' | 'thumbnail' | 'transcript';
  url: string;
  title: string;
  channelName?: string;
  tags: string[];
  notes?: string;
  timestamp: string;
  transcriptText?: string;
}

export default function CompetitorResearchTab() {
  const { addActivityLog } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'library' | 'save_video' | 'bulk_save' | 'save_thumbnail' | 'save_channel' | 'get_transcript'>('library');
  const [library, setLibrary] = useState<LibraryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  // Form Stats
  const [videoUrl, setVideoUrl] = useState('');
  const [videoTitle, setVideoTitle] = useState('');
  const [videoChannel, setVideoChannel] = useState('');
  const [videoTags, setVideoTags] = useState('');
  const [videoNotes, setVideoNotes] = useState('');

  // Bulk Save Stats
  const [bulkList, setBulkList] = useState(
    'How To Make Explainer Videos - https://www.youtube.com/watch?v=abc123\nWatch Me Create a Channel - https://www.youtube.com/watch?v=def456'
  );

  // Thumbnail Stats
  const [thumbUrl, setThumbUrl] = useState('');
  const [thumbTitle, setThumbTitle] = useState('');
  const [thumbChannel, setThumbChannel] = useState('');
  const [thumbTags, setThumbTags] = useState('');
  const [thumbNotes, setThumbNotes] = useState('');

  // Channel Stats
  const [channelUrl, setChannelUrl] = useState('');
  const [channelName, setChannelName] = useState('');
  const [channelTags, setChannelTags] = useState('');
  const [channelNotes, setChannelNotes] = useState('');

  // Transcript Stats
  const [transcriptUrl, setTranscriptUrl] = useState('');
  const [extractedTranscript, setExtractedTranscript] = useState<string | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);

  const handleSaveVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoUrl) return;

    const newItem: LibraryItem = {
      id: Date.now().toString(),
      type: 'video',
      url: videoUrl,
      title: videoTitle || 'Untitled Video Analysis',
      channelName: videoChannel || 'Unknown Channel',
      tags: videoTags ? videoTags.split(',').map(t => t.trim()) : ['competitor'],
      notes: videoNotes,
      timestamp: 'Just now'
    };

    setLibrary(prev => [newItem, ...prev]);
    addActivityLog('ideation' as any, `Saved Video: ${newItem.title}`, `Channel: ${newItem.channelName}`);
    
    // Clear form
    setVideoUrl('');
    setVideoTitle('');
    setVideoChannel('');
    setVideoTags('');
    setVideoNotes('');
    
    // Redirect to library
    setActiveSubTab('library');
  };

  const handleBulkSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkList.trim()) return;

    const lines = bulkList.split('\n');
    let savedCount = 0;

    lines.forEach((line, idx) => {
      const match = line.match(/(https?:\/\/[^\s]+)/g);
      if (match) {
        const url = match[0];
        const title = line.replace(url, '').replace(/[-:|]/g, '').trim() || `Bulk Saved URL #${idx + 1}`;
        const newItem: LibraryItem = {
          id: (Date.now() + idx).toString(),
          type: 'video',
          url: url,
          title: title,
          channelName: 'Extracted List',
          tags: ['bulk-extracted'],
          timestamp: 'Just now'
        };
        setLibrary(prev => [newItem, ...prev]);
        savedCount++;
      }
    });

    addActivityLog('ideation' as any, `Bulk Saved ${savedCount} Videos`, 'Extracted from list input');
    alert(`Success! Extracted and saved ${savedCount} competitor links to your library.`);
    setActiveSubTab('library');
  };

  const handleSaveThumbnail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!thumbUrl) return;

    const newItem: LibraryItem = {
      id: Date.now().toString(),
      type: 'thumbnail',
      url: thumbUrl,
      title: thumbTitle || 'Thumbnail Concept Design',
      channelName: thumbChannel || 'Unknown Channel',
      tags: thumbTags ? thumbTags.split(',').map(t => t.trim()) : ['inspiration'],
      notes: thumbNotes,
      timestamp: 'Just now'
    };

    setLibrary(prev => [newItem, ...prev]);
    addActivityLog('ideation' as any, `Saved Thumbnail: ${newItem.title}`, `Tags: ${newItem.tags.join(', ')}`);
    
    setThumbUrl('');
    setThumbTitle('');
    setThumbChannel('');
    setThumbTags('');
    setThumbNotes('');
    
    setActiveSubTab('library');
  };

  const handleSaveChannel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!channelUrl) return;

    const newItem: LibraryItem = {
      id: Date.now().toString(),
      type: 'channel',
      url: channelUrl,
      title: channelName || 'Inspiration Channel Link',
      channelName: channelName || 'Inspiration Channel',
      tags: channelTags ? channelTags.split(',').map(t => t.trim()) : ['competitor-channel'],
      notes: channelNotes,
      timestamp: 'Just now'
    };

    setLibrary(prev => [newItem, ...prev]);
    addActivityLog('ideation' as any, `Saved Channel: ${newItem.title}`, `URL: ${newItem.url}`);

    setChannelUrl('');
    setChannelName('');
    setChannelTags('');
    setChannelNotes('');

    setActiveSubTab('library');
  };

  const handleGetTranscript = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transcriptUrl) return;

    setIsExtracting(true);
    setExtractedTranscript(null);

    setTimeout(() => {
      const simulatedTranscript = `[0:00] Hey builders! Welcome back to another tutorial.\n[0:15] Today we're going to break down how to code a custom YouTube toolkit.\n[0:45] The secret is using robust components and dynamic layouts.\n[1:30] Let's look at the statistics metrics on our screen...\n[2:15] Write scripts that improve your relative retention score.\n[3:00] Subscribe for more professional SaaS walkthrough guides!`;
      
      setExtractedTranscript(simulatedTranscript);
      setIsExtracting(false);

      const newItem: LibraryItem = {
        id: Date.now().toString(),
        type: 'transcript',
        url: transcriptUrl,
        title: 'Transcript Extraction - Video Analysis',
        tags: ['transcription', 'retention-scan'],
        transcriptText: simulatedTranscript,
        timestamp: 'Just now'
      };

      setLibrary(prev => [newItem, ...prev]);
      addActivityLog('ideation' as any, `Extracted Transcript`, `From URL: ${transcriptUrl.slice(0, 30)}...`);
    }, 1200);
  };

  const handleDeleteItem = (id: string, name: string) => {
    setLibrary(prev => prev.filter(item => item.id !== id));
    addActivityLog('ideation' as any, `Deleted Research Item`, name);
  };

  // Filters and queries
  const filteredLibrary = library.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (item.channelName && item.channelName.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          (item.notes && item.notes.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (filterType === 'all') return matchesSearch;
    return item.type === filterType && matchesSearch;
  });

  return (
    <div className="space-y-6 py-2 animate-fade-in max-w-7xl mx-auto text-slate-800 dark:text-slate-100">
      
      {/* Sub tabs navigation row */}
      <div className="flex flex-wrap items-center gap-2 bg-[#121214] border border-[#1f1f23] p-1.5 rounded-xl">
        <button
          onClick={() => setActiveSubTab('library')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition ${
            activeSubTab === 'library'
              ? 'bg-[#1e1e22] text-white border border-[#2f2f35]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <ClipboardList className="h-4 w-4" />
          <span>Library ({library.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('save_video')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition ${
            activeSubTab === 'save_video'
              ? 'bg-[#1e1e22] text-white border border-[#2f2f35]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Play className="h-4 w-4" />
          <span>Save Video</span>
        </button>

        <button
          onClick={() => setActiveSubTab('bulk_save')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition ${
            activeSubTab === 'bulk_save'
              ? 'bg-[#1e1e22] text-white border border-[#2f2f35]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Layers className="h-4 w-4" />
          <span>Bulk Save</span>
        </button>

        <button
          onClick={() => setActiveSubTab('save_thumbnail')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition ${
            activeSubTab === 'save_thumbnail'
              ? 'bg-[#1e1e22] text-white border border-[#2f2f35]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Image className="h-4 w-4" />
          <span>Save Thumbnail</span>
        </button>

        <button
          onClick={() => setActiveSubTab('save_channel')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition ${
            activeSubTab === 'save_channel'
              ? 'bg-[#1e1e22] text-white border border-[#2f2f35]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>Save Channel</span>
        </button>

        <button
          onClick={() => setActiveSubTab('get_transcript')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition ${
            activeSubTab === 'get_transcript'
              ? 'bg-[#1e1e22] text-white border border-[#2f2f35]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>Get Transcript</span>
        </button>
      </div>

      {/* Main panel execution matching sub tab */}
      {activeSubTab === 'library' && (
        <div className="space-y-4">
          {/* Lookup query inputs header bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search by title, channel, notes, or tags..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#121214] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
              />
            </div>
            <select
              value={filterType}
              onChange={e => setFilterType(e.target.value)}
              className="px-4 py-2.5 bg-[#121214] border border-[#1f1f23] rounded-xl text-xs text-slate-300 focus:outline-none focus:border-[#e50914] cursor-pointer min-w-[120px]"
            >
              <option value="all">All ({filteredLibrary.length})</option>
              <option value="video">Videos</option>
              <option value="thumbnail">Thumbnails</option>
              <option value="channel">Channels</option>
              <option value="transcript">Transcripts</option>
            </select>
          </div>

          {filteredLibrary.length === 0 ? (
            <div className="bg-[#121214] border border-[#1f1f23] rounded-xl py-20 px-6 flex flex-col items-center justify-center text-center">
              <div className="h-14 w-14 rounded-full bg-[#1e1e22] flex items-center justify-center border border-[#2f2f35]/50 text-slate-500 mb-4 animate-pulse">
                <Play className="h-6 w-6 stroke-[1.5]" />
              </div>
              <h4 className="font-bold text-white text-base">
                No saved items yet
              </h4>
              <p className="text-slate-400 text-xs mt-1.5 max-w-sm">
                Start building your research library by saving videos, thumbnails, or channels
              </p>
              <button
                onClick={() => setActiveSubTab('save_video')}
                className="mt-6 px-5 py-2.5 bg-[#e50914] hover:bg-[#c40811] text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                <span>Save Your First Item</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredLibrary.map(item => (
                <div
                  key={item.id}
                  className="bg-[#121214] border border-[#1f1f23] rounded-xl p-5 flex flex-col justify-between hover:border-[#2f2f35] transition"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <span className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider rounded-md text-white ${
                        item.type === 'video' ? 'bg-[#f4511e]' :
                        item.type === 'thumbnail' ? 'bg-fuchsia-600' :
                        item.type === 'channel' ? 'bg-[#0288d1]' : 'bg-emerald-600'
                      }`}>
                        {item.type}
                      </span>
                      <button
                        onClick={() => handleDeleteItem(item.id, item.title)}
                        className="text-slate-500 hover:text-red-500 p-1 rounded transition"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div>
                      <h4 className="font-bold text-white text-sm tracking-tight line-clamp-1">
                        {item.title}
                      </h4>
                      {item.channelName && (
                        <p className="text-xs text-slate-400 mt-1">
                          Channel: {item.channelName}
                        </p>
                      )}
                    </div>

                    {item.notes && (
                      <p className="text-xs text-slate-400 bg-[#1e1e22]/50 p-2.5 rounded-lg border border-[#2f2f35]/30 italic">
                        "{item.notes}"
                      </p>
                    )}

                    {item.transcriptText && (
                      <pre className="text-[10px] text-slate-300 bg-[#0c0c0e] p-3 rounded-lg border border-[#1f1f23] max-h-24 overflow-y-auto font-mono scrollbar-thin">
                        {item.transcriptText}
                      </pre>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-4 mt-4 border-t border-[#1f1f23] text-[10px]">
                    <span className="text-slate-500">{item.timestamp}</span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e50914] font-bold hover:underline truncate max-w-[200px]"
                    >
                      {item.url}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Save Video SubTab */}
      {activeSubTab === 'save_video' && (
        <form onSubmit={handleSaveVideo} className="bg-[#121214] border border-[#1f1f23] rounded-xl p-6 max-w-3xl mx-auto space-y-4">
          <div>
            <h3 className="font-bold text-white text-base">Save a YouTube Video</h3>
            <p className="text-xs text-slate-400 mt-1">
              Paste a YouTube URL to save it to your research library. AI will auto-fill video details!
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">YouTube URL *</label>
            <input
              type="url"
              required
              value={videoUrl}
              onChange={e => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Video Title</label>
              <input
                type="text"
                value={videoTitle}
                onChange={e => setVideoTitle(e.target.value)}
                placeholder="Enter video title"
                className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Channel Name</label>
              <input
                type="text"
                value={videoChannel}
                onChange={e => setVideoChannel(e.target.value)}
                placeholder="Enter channel name"
                className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tags (comma-separated)</label>
            <input
              type="text"
              value={videoTags}
              onChange={e => setVideoTags(e.target.value)}
              placeholder="competitor, tutorial, inspiration"
              className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Notes</label>
            <textarea
              value={videoNotes}
              onChange={e => setVideoNotes(e.target.value)}
              placeholder="What makes this video interesting? What can you learn from it?"
              rows={3}
              className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914] resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl text-xs transition shadow-md"
          >
            Save Video
          </button>
        </form>
      )}

      {/* Bulk Save Section */}
      {activeSubTab === 'bulk_save' && (
        <form onSubmit={handleBulkSave} className="bg-[#121214] border border-[#1f1f23] rounded-xl p-6 max-w-3xl mx-auto space-y-4">
          <div>
            <h3 className="font-bold text-white text-base">Bulk Save Videos</h3>
            <p className="text-xs text-slate-400 mt-1">
              Paste a list of YouTube URLs (mixed with titles or other text). We'll extract the URLs automatically.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Paste your list</label>
            <textarea
              required
              rows={8}
              value={bulkList}
              onChange={e => setBulkList(e.target.value)}
              placeholder="How To Make Explainer Videos - https://www.youtube.com/watch?v=abc123&#10;Watch Me Create a Channel - https://www.youtube.com/watch?v=def456&#10;..."
              className="w-full p-3 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914] font-mono leading-relaxed resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#121214] border border-[#1f1f23] hover:border-[#2f2f35] text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-2 shadow"
          >
            <Search className="h-4 w-4" />
            <span>Extract URLs</span>
          </button>
        </form>
      )}

      {/* Save Thumbnail Tab */}
      {activeSubTab === 'save_thumbnail' && (
        <form onSubmit={handleSaveThumbnail} className="bg-[#121214] border border-[#1f1f23] rounded-xl p-6 max-w-3xl mx-auto space-y-4">
          <div>
            <h3 className="font-bold text-white text-base">Save a Thumbnail for Inspiration</h3>
            <p className="text-xs text-slate-400 mt-1">
              Paste a YouTube video URL to save its thumbnail for design inspiration.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">YouTube Video URL *</label>
            <input
              type="url"
              required
              value={thumbUrl}
              onChange={e => setThumbUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Video Title</label>
              <input
                type="text"
                value={thumbTitle}
                onChange={e => setThumbTitle(e.target.value)}
                placeholder="Video title"
                className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Channel Name</label>
              <input
                type="text"
                value={thumbChannel}
                onChange={e => setThumbChannel(e.target.value)}
                placeholder="Channel name"
                className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tags (comma-separated)</label>
            <input
              type="text"
              value={thumbTags}
              onChange={e => setThumbTags(e.target.value)}
              placeholder="bold text, bright colors, face close-up"
              className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Notes</label>
            <textarea
              value={thumbNotes}
              onChange={e => setThumbNotes(e.target.value)}
              placeholder="Why is this thumbnail inspiring? What design elements stand out?"
              rows={3}
              className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914] resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl text-xs transition shadow-md"
          >
            Save Thumbnail
          </button>
        </form>
      )}

      {/* Save Channel SubTab */}
      {activeSubTab === 'save_channel' && (
        <form onSubmit={handleSaveChannel} className="bg-[#121214] border border-[#1f1f23] rounded-xl p-6 max-w-3xl mx-auto space-y-4">
          <div>
            <h3 className="font-bold text-white text-base">Save a YouTube Channel</h3>
            <p className="text-xs text-slate-400 mt-1">
              Paste a YouTube channel URL to track competitors or inspiration channels.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Channel URL *</label>
            <input
              type="url"
              required
              value={channelUrl}
              onChange={e => setChannelUrl(e.target.value)}
              placeholder="https://www.youtube.com/@channelname"
              className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Channel Name</label>
            <input
              type="text"
              value={channelName}
              onChange={e => setChannelName(e.target.value)}
              placeholder="Channel name"
              className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tags (comma-separated)</label>
            <input
              type="text"
              value={channelTags}
              onChange={e => setChannelTags(e.target.value)}
              placeholder="competitor, inspiration, similar niche"
              className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Notes</label>
            <textarea
              value={channelNotes}
              onChange={e => setChannelNotes(e.target.value)}
              placeholder="What makes this channel interesting? Why are you tracking them?"
              rows={3}
              className="w-full p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914] resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#e50914] hover:bg-[#c40811] text-white font-bold rounded-xl text-xs transition shadow-md"
          >
            Save Channel
          </button>
        </form>
      )}

      {/* Get Transcript SubTab */}
      {activeSubTab === 'get_transcript' && (
        <form onSubmit={handleGetTranscript} className="bg-[#121214] border border-[#1f1f23] rounded-xl p-6 max-w-3xl mx-auto space-y-4">
          <div>
            <h3 className="font-bold text-white text-base">Get Video Transcript</h3>
            <p className="text-xs text-slate-400 mt-1">
              Paste a YouTube URL to extract the full video transcript with timestamps.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="url"
              required
              value={transcriptUrl}
              onChange={e => setTranscriptUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="flex-1 p-2.5 bg-[#09090b] border border-[#1f1f23] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#e50914]"
            />
            <button
              type="submit"
              disabled={isExtracting}
              className="px-5 py-2.5 bg-[#e50914] hover:bg-[#c40811] disabled:opacity-50 text-white font-semibold rounded-xl text-xs transition flex items-center justify-center gap-2 whitespace-nowrap min-w-[130px]"
            >
              <FileText className="h-4 w-4" />
              <span>{isExtracting ? 'Extracting...' : 'Get Transcript'}</span>
            </button>
          </div>

          {extractedTranscript && (
            <div className="p-4 bg-[#09090b] border border-[#1f1f23] rounded-xl space-y-2.5 animate-fade-in font-mono text-xs">
              <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">Extracted Script Timeline</span>
              <pre className="whitespace-pre-wrap leading-relaxed text-slate-300 max-h-[250px] overflow-y-auto pr-2 scrollbar-thin">
                {extractedTranscript}
              </pre>
            </div>
          )}
        </form>
      )}

    </div>
  );
}
