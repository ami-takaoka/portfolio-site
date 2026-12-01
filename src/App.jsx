// カラースウォッチ用の一覧
// className は Tailwind がクラスを検出できるよう、完成したクラス名で書く
const colors = [
  { name: 'background', hex: '#FAF9F6', label: 'メイン背景', className: 'bg-background' },
  { name: 'background-sub', hex: '#F1ECE4', label: 'サブ背景', className: 'bg-background-sub' },
  { name: 'surface', hex: '#FFFFFF', label: 'カード背景', className: 'bg-surface' },
  { name: 'ink', hex: '#292522', label: 'メイン文字', className: 'bg-ink' },
  { name: 'ink-muted', hex: '#6C6660', label: 'サブ文字', className: 'bg-ink-muted' },
  { name: 'accent-black', hex: '#171614', label: 'アクセントブラック', className: 'bg-accent-black' },
  { name: 'line', hex: '#E7E1D8', label: '境界線', className: 'bg-line' },
  { name: 'accent', hex: '#B49A75', label: '補助アクセント', className: 'bg-accent' },
]

function App() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="bg-surface border border-line p-10 rounded-2xl shadow-lg text-center">
        <p className="font-display text-display text-ink">
          Coffee &amp; Code
        </p>
        <h1 className="text-hero text-ink">
          Git Coffee
        </h1>
        <p className="mt-4 text-ink-muted">
          Web Development & Quality Research
        </p>
        <button className="mt-6 bg-accent-black text-surface px-6 py-3 rounded-lg hover:bg-ink">
          Welcome
        </button>

        {/* Typography preview */}
        <div className="mt-10 space-y-3 text-left">
          <h2 className="text-section">セクション見出し Section</h2>
          <h3 className="text-subheading">サブ見出し Subheading</h3>
          <h4 className="text-card">カード見出し Card Title</h4>
          <p className="text-body">本文テキストです。読みやすさを重視した行間で表示します。</p>
          <p className="text-caption text-ink-muted">補足テキスト Caption</p>
          <nav className="font-heading text-nav">About / Works / Contact</nav>
        </div>

        {/* Color swatches */}
        <div className="mt-10 p-6 bg-background-sub rounded-xl text-left">
          <h2 className="text-subheading">Color Palette</h2>
          <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {colors.map((color) => (
              <li key={color.name}>
                <div className={`h-16 rounded-lg border border-line ${color.className}`} />
                <p className="mt-2 font-heading text-nav">{color.name}</p>
                <p className="text-caption text-ink-muted">{color.hex}</p>
                <p className="text-caption text-ink-muted">{color.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
