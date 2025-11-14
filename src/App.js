import React, { useState } from 'react';
import { CheckSquare, Square, Palette, FileText, Image, Layout, Download, Plus, Trash2, Eye } from 'lucide-react';

export default function CreatiwiseProjectManager() {
  const [activeTab, setActiveTab] = useState('checklist');
  
  // Project checklist with all tasks
  const [checklist, setChecklist] = useState([
    { id: 1, task: 'Visit Creatiwise.com and analyze current branding', done: false, category: 'Research' },
    { id: 2, task: 'Research competitors: Design Pickle, Superside, Kimp.io', done: false, category: 'Research' },
    { id: 3, task: 'Analyze reference logos provided in brief', done: false, category: 'Research' },
    { id: 4, task: 'Create color palette with harmony', done: false, category: 'Design' },
    { id: 5, task: 'Sketch logo concepts (icon + typography)', done: false, category: 'Design' },
    { id: 6, task: 'Design final logo in Illustrator/CorelDraw', done: false, category: 'Design' },
    { id: 7, task: 'Create logo variations (color, B&W, reversed)', done: false, category: 'Design' },
    { id: 8, task: 'Design mockups (business card, letterhead, website)', done: false, category: 'Mockups' },
    { id: 9, task: 'Create brand guide document', done: false, category: 'Documentation' },
    { id: 10, task: 'Design one-page presentation', done: false, category: 'Documentation' },
    { id: 11, task: 'Final review - ensure originality', done: false, category: 'Review' },
    { id: 12, task: 'Export all files in required formats', done: false, category: 'Delivery' }
  ]);

  const [brandNotes, setBrandNotes] = useState({
    currentColors: '',
    typography: '',
    styleKeywords: 'Sleek, Modern, Sharp, Exclusive',
    competitors: 'Design Pickle, Superside, Kimp.io',
    observations: ''
  });

  const [colorPalettes, setColorPalettes] = useState([
    { 
      id: 1, 
      name: 'Primary Palette', 
      colors: ['#2563eb', '#1e40af', '#1e3a8a', '#f8fafc', '#0f172a'] 
    },
    { 
      id: 2, 
      name: 'Modern Tech', 
      colors: ['#8b5cf6', '#6366f1', '#3b82f6', '#ffffff', '#1f2937'] 
    },
    { 
      id: 3, 
      name: 'Creative Bold', 
      colors: ['#ec4899', '#f59e0b', '#10b981', '#f3f4f6', '#111827'] 
    }
  ]);

  const [newPalette, setNewPalette] = useState({ 
    name: '', 
    colors: ['#000000', '#ffffff', '#cccccc'] 
  });

  // Mockup ideas list
  const mockupIdeas = [
    'Business card with logo',
    'Letterhead design',
    'Website header',
    'Social media profile image',
    'App icon mockup',
    'T-shirt/merchandise',
    'Signage mockup'
  ];

  // Reference logos from the brief
  const referenceLogos = [
    {
      name: 'Collekt',
      features: [
        'Circular gradient icon', 
        'Modern sans-serif typography', 
        'Purple/Orange gradient', 
        'Clean and minimal'
      ]
    },
    {
      name: 'Startech',
      features: [
        'Abstract spiral/pinwheel icon', 
        'Blue/Purple gradient', 
        'Dynamic movement', 
        'Tech-forward design'
      ]
    },
    {
      name: 'OLA Cabs',
      features: [
        'Concentric pattern icon', 
        'Yellow accent color', 
        'Black & white base', 
        'App icon variations shown'
      ]
    }
  ];

  // Toggle task completion
  const toggleTask = (id) => {
    setChecklist(checklist.map(item => {
      if (item.id === id) {
        return { ...item, done: !item.done };
      }
      return item;
    }));
  };

  const addColorToPalette = () => {
    setNewPalette({ 
      ...newPalette, 
      colors: [...newPalette.colors, '#888888'] 
    });
  };

  const updatePaletteColor = (idx, color) => {
    const updated = [...newPalette.colors];
    updated[idx] = color;
    setNewPalette({ ...newPalette, colors: updated });
  };

  const savePalette = () => {
    if (newPalette.name && newPalette.colors.length > 0) {
      setColorPalettes([
        ...colorPalettes, 
        { id: Date.now(), ...newPalette }
      ]);
      setNewPalette({ name: '', colors: ['#000000', '#ffffff', '#cccccc'] });
    }
  };

  const deletePalette = (id) => {
    setColorPalettes(colorPalettes.filter(p => p.id !== id));
  };

  // Calculate overall progress
  const completedTasks = checklist.filter(item => item.done).length;
  const totalTasks = checklist.length;
  const progress = Math.round((completedTasks / totalTasks) * 100);

  const categories = ['Research', 'Design', 'Mockups', 'Documentation', 'Review', 'Delivery'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-slate-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">
                Creatiwise Logo Redesign
              </h1>
              <p className="text-slate-600 text-lg">Complete Design Project Manager</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">{progress}%</div>
              <div className="text-sm text-slate-500">Complete</div>
            </div>
          </div>
          
          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-full transition-all duration-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl shadow-lg mb-6 border border-slate-200 overflow-hidden">
          <div className="flex overflow-x-auto">
            {[
              { id: 'checklist', label: 'Checklist', icon: CheckSquare },
              { id: 'research', label: 'Brand Research', icon: FileText },
              { id: 'colors', label: 'Color Palettes', icon: Palette },
              { id: 'mockups', label: 'Mockup Ideas', icon: Image },
              { id: 'presentation', label: 'Presentation Guide', icon: Layout }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon size={20} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-200">
          
          {/* Checklist Tab Content */}
          {activeTab === 'checklist' && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Project Checklist</h2>
              
              {categories.map(category => {
                const categoryTasks = checklist.filter(item => item.category === category);
                const categoryDone = categoryTasks.filter(t => t.done).length;
                
                return (
                  <div key={category} className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold text-slate-700">{category}</h3>
                      <span className="text-sm text-slate-500">
                        {categoryDone}/{categoryTasks.length} completed
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      {categoryTasks.map(item => {
                        const isDone = item.done;
                        
                        return (
                          <div
                            key={item.id}
                            onClick={() => toggleTask(item.id)}
                            className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                              isDone
                                ? 'bg-green-50 border-green-300'
                                : 'bg-white border-slate-200 hover:border-blue-300'
                            }`}
                          >
                            {isDone ? (
                              <CheckSquare className="text-green-600 flex-shrink-0" size={24} />
                            ) : (
                              <Square className="text-slate-400 flex-shrink-0" size={24} />
                            )}
                            <span className={`text-lg ${isDone ? 'line-through text-slate-500' : 'text-slate-700'}`}>
                              {item.task}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Research Tab Content */}
          {activeTab === 'research' && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Brand Research Notes</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Current Website Colors (from Creatiwise.com)
                  </label>
                  <textarea
                    value={brandNotes.currentColors}
                    onChange={(e) => setBrandNotes({...brandNotes, currentColors: e.target.value})}
                    className="w-full p-4 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                    rows="3"
                    placeholder="Note the colors used on their website..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Typography & Fonts
                  </label>
                  <textarea
                    value={brandNotes.typography}
                    onChange={(e) => setBrandNotes({...brandNotes, typography: e.target.value})}
                    className="w-full p-4 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                    rows="3"
                    placeholder="What fonts are they using? Style preferences..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Brand Style Keywords (from brief)
                  </label>
                  <input
                    type="text"
                    value={brandNotes.styleKeywords}
                    onChange={(e) => setBrandNotes({...brandNotes, styleKeywords: e.target.value})}
                    className="w-full p-4 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                    placeholder="Sleek, Modern, Sharp, Exclusive"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Competitor Analysis
                  </label>
                  <textarea
                    value={brandNotes.competitors}
                    onChange={(e) => setBrandNotes({...brandNotes, competitors: e.target.value})}
                    className="w-full p-4 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                    rows="4"
                    placeholder="Design Pickle, Superside, Kimp.io - What makes them unique?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    General Observations & Ideas
                  </label>
                  <textarea
                    value={brandNotes.observations}
                    onChange={(e) => setBrandNotes({...brandNotes, observations: e.target.value})}
                    className="w-full p-4 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                    rows="5"
                    placeholder="Your creative observations and logo ideas..."
                  />
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Quick Links:</h3>
                <ul className="space-y-1 text-blue-700">
                  <li>• Visit: creatiwise.com</li>
                  <li>• Competitor: designpickle.com</li>
                  <li>• Competitor: superside.com</li>
                  <li>• Competitor: kimp.io</li>
                </ul>
              </div>
            </div>
          )}

          {/* Color Palettes Tab Content */}
          {activeTab === 'colors' && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Color Palettes</h2>
              
              <div className="grid gap-6 mb-8">
                {colorPalettes.map(palette => (
                  <div key={palette.id} className="border-2 border-slate-200 rounded-lg p-6 hover:border-blue-300 transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-slate-800">{palette.name}</h3>
                      <button
                        onClick={() => deletePalette(palette.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                    <div className="flex gap-3 flex-wrap">
                      {palette.colors.map((color, idx) => (
                        <div key={idx} className="text-center">
                          <div
                            className="w-20 h-20 rounded-lg shadow-md border-2 border-slate-200 mb-2"
                            style={{ backgroundColor: color }}
                          />
                          <div className="text-xs font-mono text-slate-600">{color}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 bg-slate-50">
                <h3 className="text-xl font-semibold text-slate-800 mb-4">Create New Palette</h3>
                
                <input
                  type="text"
                  value={newPalette.name}
                  onChange={(e) => setNewPalette({...newPalette, name: e.target.value})}
                  placeholder="Palette Name"
                  className="w-full p-3 border-2 border-slate-200 rounded-lg mb-4 focus:border-blue-500 focus:outline-none"
                />

                <div className="flex gap-3 flex-wrap mb-4">
                  {newPalette.colors.map((color, idx) => (
                    <div key={idx} className="text-center">
                      <input
                        type="color"
                        value={color}
                        onChange={(e) => updatePaletteColor(idx, e.target.value)}
                        className="w-20 h-20 rounded-lg cursor-pointer border-2 border-slate-300"
                      />
                      <div className="text-xs font-mono text-slate-600 mt-2">{color}</div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={addColorToPalette}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
                  >
                    <Plus size={20} />
                    Add Color
                  </button>
                  <button
                    onClick={savePalette}
                    className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    <Download size={20} />
                    Save Palette
                  </button>
                </div>
              </div>

              <div className="mt-6 p-4 bg-amber-50 border-2 border-amber-200 rounded-lg">
                <h3 className="font-semibold text-amber-900 mb-2">Color Harmony Tips:</h3>
                <ul className="space-y-1 text-amber-800 text-sm">
                  <li>• Use complementary colors for contrast</li>
                  <li>• Analogous colors create harmony</li>
                  <li>• Include neutral colors (white, black, gray)</li>
                  <li>• Ensure colors match Creatiwise.com branding</li>
                  <li>• Test accessibility (contrast ratios)</li>
                </ul>
              </div>
            </div>
          )}

          {/* Mockup Ideas Tab Content */}
          {activeTab === 'mockups' && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Mockup Ideas</h2>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {mockupIdeas.map((idea, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg">
                    <Eye className="text-purple-600 flex-shrink-0" size={24} />
                    <span className="text-slate-700 font-medium">{idea}</span>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-green-50 border-2 border-green-200 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-3">Mockup Resources:</h3>
                <ul className="space-y-2 text-green-800">
                  <li>• <strong>Mockup generators:</strong> Placeit.net, Smartmockups.com</li>
                  <li>• <strong>Free mockups:</strong> Freepik, Mockup World, GraphicBurger</li>
                  <li>• <strong>Photoshop:</strong> Use smart objects for realistic mockups</li>
                  <li>• <strong>Show variety:</strong> Digital and physical mockups</li>
                  <li>• <strong>Quality:</strong> High resolution, professional presentation</li>
                </ul>
              </div>
            </div>
          )}

          {/* Presentation Guide Tab Content */}
          {activeTab === 'presentation' && (
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">One-Page Presentation Guide</h2>
              
              <div className="mb-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-300 rounded-lg">
                <h3 className="text-xl font-semibold text-purple-900 mb-4">📌 Reference Logos (From Brief)</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {referenceLogos.map((logo, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-lg border-2 border-purple-200">
                      <h4 className="font-bold text-purple-800 mb-2">{logo.name}</h4>
                      <ul className="space-y-1 text-sm text-slate-700">
                        {logo.features.map((feature, i) => (
                          <li key={i}>• {feature}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-purple-800 text-sm font-medium">
                  💡 Notice the patterns: Gradient icons, modern typography, dynamic shapes, tech-forward aesthetics
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="p-6 bg-slate-50 border-2 border-slate-200 rounded-lg">
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">Presentation Structure:</h3>
                  <ol className="space-y-3 text-slate-700">
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</span>
                      <div>
                        <strong>Header:</strong> Project title, your name, date
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">2</span>
                      <div>
                        <strong>Logo Display:</strong> Large, centered final logo (color version)
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">3</span>
                      <div>
                        <strong>Logo Variations:</strong> Show B&W, reversed, small sizes
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">4</span>
                      <div>
                        <strong>Color Palette:</strong> Display with hex codes
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">5</span>
                      <div>
                        <strong>Typography:</strong> Font names and usage
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">6</span>
                      <div>
                        <strong>Mockups:</strong> 3-4 realistic application examples
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">7</span>
                      <div>
                        <strong>Design Rationale:</strong> Brief explanation of your concept
                      </div>
                    </li>
                  </ol>
                </div>

                <div className="p-6 bg-purple-50 border-2 border-purple-200 rounded-lg">
                  <h3 className="font-semibold text-purple-900 mb-3">Brand Guide Checklist:</h3>
                  <ul className="space-y-2 text-purple-800">
                    <li>✓ Logo construction grid/spacing rules</li>
                    <li>✓ Minimum size specifications</li>
                    <li>✓ Clear space requirements</li>
                    <li>✓ Correct and incorrect usage examples</li>
                    <li>✓ Color values (HEX, RGB, CMYK)</li>
                    <li>✓ Typography hierarchy</li>
                    <li>✓ Background usage guidelines</li>
                  </ul>
                </div>

                <div className="p-6 bg-red-50 border-2 border-red-200 rounded-lg">
                  <h3 className="font-semibold text-red-900 mb-3">⚠️ Critical Requirements:</h3>
                  <ul className="space-y-2 text-red-800">
                    <li>❌ Do NOT copy logos from free resource websites</li>
                    <li>✓ Create 100% original design</li>
                    <li>✓ Design in Illustrator or CorelDraw (vector)</li>
                    <li>✓ Match Creatiwise.com branding style</li>
                    <li>✓ Ensure logo is: Sleek, Modern, Sharp, Exclusive</li>
                    <li>✓ Include icon + typography combination</li>
                  </ul>
                </div>

                <div className="p-6 bg-blue-50 border-2 border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-3">Deliverables Checklist:</h3>
                  <ul className="space-y-2 text-blue-800">
                    <li>□ Logo files (.AI or .CDR source file)</li>
                    <li>□ Logo exports (.PNG, .SVG, .PDF)</li>
                    <li>□ Brand guide document (PDF)</li>
                    <li>□ Mockup images (high resolution)</li>
                    <li>□ One-page presentation (PDF/Image)</li>
                    <li>□ Color palette reference</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 text-center text-slate-500 text-sm">
          <p>💡 Tip: Save your work regularly and export in multiple formats</p>
        </div>
      </div>
    </div>
  );
}