import { Button } from '@/components/ui/button.jsx'

const ControlPanel = ({
  canvasSize,
  setCanvasSize,
  backgroundType,
  setBackgroundType,
  showFace,
  setShowFace,
  showHands,
  setShowHands
}) => {
  const presetSizes = [
    { width: 1024, height: 768, label: '1024×768' },
    { width: 768, height: 1024, label: '768×1024' },
    { width: 1024, height: 1024, label: '1024×1024' },
    { width: 512, height: 768, label: '512×768' }
  ]

  const handleSizeChange = (newSize) => {
    setCanvasSize(newSize)
  }

  const handleCustomSizeChange = (dimension, value) => {
    const numValue = parseInt(value) || 0
    if (numValue >= 256 && numValue <= 2048) {
      setCanvasSize(prev => ({
        ...prev,
        [dimension]: numValue
      }))
    }
  }

  return (
    <div className="space-y-6">
      {/* 畫布設定 */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          📐 畫布設定
        </h3>
        
        {/* 預設尺寸 */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            預設尺寸
          </label>
          <div className="grid grid-cols-2 gap-2">
            {presetSizes.map((size) => (
              <Button
                key={size.label}
                onClick={() => handleSizeChange(size)}
                variant={
                  canvasSize.width === size.width && canvasSize.height === size.height
                    ? "default"
                    : "outline"
                }
                className="text-xs h-8"
              >
                {size.label}
              </Button>
            ))}
          </div>
        </div>

        {/* 自訂尺寸 */}
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              寬度: {canvasSize.width}px
            </label>
            <input
              type="range"
              min="256"
              max="2048"
              step="32"
              value={canvasSize.width}
              onChange={(e) => handleCustomSizeChange('width', e.target.value)}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>256px</span>
              <span>2048px</span>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              高度: {canvasSize.height}px
            </label>
            <input
              type="range"
              min="256"
              max="2048"
              step="32"
              value={canvasSize.height}
              onChange={(e) => handleCustomSizeChange('height', e.target.value)}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>256px</span>
              <span>2048px</span>
            </div>
          </div>
        </div>
      </div>

      {/* 背景設定 */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          🎨 背景設定
        </h3>
        
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="background"
              value="grid"
              checked={backgroundType === 'grid'}
              onChange={(e) => setBackgroundType(e.target.value)}
              className="text-blue-600"
            />
            <span className="text-sm">網格背景</span>
            <div className="ml-auto w-8 h-6 bg-gradient-to-br from-slate-100 to-slate-200 border rounded flex items-center justify-center">
              <div className="w-4 h-4 border border-slate-300 opacity-50"></div>
            </div>
          </label>
          
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="background"
              value="black"
              checked={backgroundType === 'black'}
              onChange={(e) => setBackgroundType(e.target.value)}
              className="text-blue-600"
            />
            <span className="text-sm">黑色背景</span>
            <div className="ml-auto w-8 h-6 bg-black border rounded"></div>
          </label>
        </div>
        
        <p className="text-xs text-slate-500 mt-2">
          {backgroundType === 'grid' ? '網格背景有助於精確定位' : '黑色背景突出骨架線條'}
        </p>
      </div>

      {/* 姿勢模板 */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          🤸 姿勢模板
        </h3>
        
        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={() => window.dispatchEvent(new CustomEvent('loadPoseTemplate', { 
              detail: { template: 'tpose' } 
            }))}
            variant="outline"
            className="text-xs h-12 flex flex-col items-center gap-1"
          >
            <span>🤸‍♂️</span>
            <span>T-Pose</span>
          </Button>
          
          <Button
            onClick={() => window.dispatchEvent(new CustomEvent('loadPoseTemplate', { 
              detail: { template: 'walking' } 
            }))}
            variant="outline"
            className="text-xs h-12 flex flex-col items-center gap-1"
          >
            <span>🚶‍♂️</span>
            <span>走路</span>
          </Button>
          
          <Button
            onClick={() => window.dispatchEvent(new CustomEvent('loadPoseTemplate', { 
              detail: { template: 'running' } 
            }))}
            variant="outline"
            className="text-xs h-12 flex flex-col items-center gap-1"
          >
            <span>🏃‍♂️</span>
            <span>跑步</span>
          </Button>
          
          <Button
            onClick={() => window.dispatchEvent(new CustomEvent('loadPoseTemplate', { 
              detail: { template: 'sitting' } 
            }))}
            variant="outline"
            className="text-xs h-12 flex flex-col items-center gap-1"
          >
            <span>🪑</span>
            <span>坐姿</span>
          </Button>
        </div>
        
        <p className="text-xs text-slate-500 mt-2">
          點擊模板應用到當前編輯的人物
        </p>
      </div>

      {/* 顯示選項 */}
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          👁️ 顯示選項
        </h3>
        
        <div className="space-y-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showFace}
              onChange={(e) => setShowFace(e.target.checked)}
              className="rounded text-blue-600"
            />
            <span className="text-sm">面部關鍵點</span>
            <div className="ml-auto w-4 h-4 bg-yellow-400 rounded-full"></div>
          </label>
          
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showHands}
              onChange={(e) => setShowHands(e.target.checked)}
              className="rounded text-blue-600"
            />
            <span className="text-sm">手部關鍵點</span>
            <div className="ml-auto w-4 h-4 bg-purple-400 rounded-full"></div>
          </label>
        </div>
      </div>

      {/* 操作說明 */}
      <div className="bg-blue-50 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">💡 操作說明</h4>
        <ul className="text-xs text-blue-800 space-y-1">
          <li>• 拖拽關鍵點調整姿勢</li>
          <li>• 支援 BODY_25 格式</li>
          <li>• 即時生成骨架圖</li>
          <li>• 創建多人場景</li>
        </ul>
      </div>
    </div>
  )
}

export default ControlPanel
