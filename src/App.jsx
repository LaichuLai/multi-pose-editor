import { useState, useEffect } from 'react'
import MultiPoseEditor from './components/MultiPoseEditor.jsx'
import ControlPanel from './components/ControlPanel.jsx'
import PersonManager from './components/PersonManager.jsx'
import './App.css'

function App() {
  const [people, setPeople] = useState([
    { id: 1, name: '人物 1', active: true, color: '#ef4444' }
  ])
  const [activePerson, setActivePerson] = useState(1)
  const [canvasSize, setCanvasSize] = useState({ width: 1024, height: 768 })
  const [backgroundType, setBackgroundType] = useState('grid') // 'grid' or 'black'
  const [showFace, setShowFace] = useState(false)
  const [showHands, setShowHands] = useState(false)
  const [poseData, setPoseData] = useState({})

  const handlePoseChange = (personId, newPoseData) => {
    setPoseData(prev => ({
      ...prev,
      [personId]: newPoseData
    }))
  }

  const handleAddPerson = () => {
    if (people.length >= 3) return
    
    const colors = ['#ef4444', '#3b82f6', '#10b981']
    const newId = Math.max(...people.map(p => p.id)) + 1
    const newPerson = {
      id: newId,
      name: `人物 ${newId}`,
      active: true,
      color: colors[people.length % colors.length]
    }
    
    setPeople(prev => [...prev, newPerson])
    setActivePerson(newId)
  }

  const handleRemovePerson = (personId) => {
    if (people.length <= 1) return
    
    setPeople(prev => prev.filter(p => p.id !== personId))
    setPoseData(prev => {
      const newData = { ...prev }
      delete newData[personId]
      return newData
    })
    
    // 如果刪除的是當前活躍人物，切換到第一個人物
    if (activePerson === personId) {
      const remainingPeople = people.filter(p => p.id !== personId)
      if (remainingPeople.length > 0) {
        setActivePerson(remainingPeople[0].id)
      }
    }
  }

  const handleTogglePersonActive = (personId) => {
    setPeople(prev => prev.map(p => 
      p.id === personId ? { ...p, active: !p.active } : p
    ))
  }

  const handleDownloadJSON = () => {
    try {
      const activePeople = people.filter(p => p.active)
      const exportData = {
        canvas_size: canvasSize,
        background_type: backgroundType,
        people: activePeople.map(person => ({
          id: person.id,
          name: person.name,
          color: person.color,
          pose_data: poseData[person.id] || null
        }))
      }

      const dataStr = JSON.stringify(exportData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json;charset=utf-8' })
      
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `multi_pose_${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.json`
      
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
      
      console.log('多人姿勢 JSON 檔案下載成功')
    } catch (error) {
      console.error('下載 JSON 時發生錯誤:', error)
      alert('下載失敗，請檢查瀏覽器設定')
    }
  }

  const handleDownloadImage = () => {
    try {
      const canvas = document.querySelector('canvas')
      if (!canvas) {
        alert('找不到畫布元素，請稍後再試')
        return
      }

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.href = url
          link.download = `multi_skeleton_${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.png`
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          URL.revokeObjectURL(url)
          console.log('多人骨架圖下載成功')
        } else {
          alert('圖片生成失敗，請稍後再試')
        }
      }, 'image/png', 1.0)
    } catch (error) {
      console.error('下載骨架圖時發生錯誤:', error)
      alert('下載失敗，請檢查瀏覽器設定')
    }
  }

  const handleReset = () => {
    setPeople([{ id: 1, name: '人物 1', active: true, color: '#ef4444' }])
    setActivePerson(1)
    setPoseData({})
    window.dispatchEvent(new CustomEvent('resetAllPoses'))
  }

  // 監聽下載事件
  useEffect(() => {
    const handleDownloadJSONEvent = () => handleDownloadJSON()
    const handleDownloadImageEvent = () => handleDownloadImage()

    window.addEventListener('downloadJSON', handleDownloadJSONEvent)
    window.addEventListener('downloadImage', handleDownloadImageEvent)

    return () => {
      window.removeEventListener('downloadJSON', handleDownloadJSONEvent)
      window.removeEventListener('downloadImage', handleDownloadImageEvent)
    }
  }, [poseData, people, canvasSize, backgroundType])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* 頂部導航 */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                多人體骨架編輯器
              </h1>
              <p className="text-sm text-slate-600">
                支援最多 3 個人物的姿勢編輯，1024×768 高解析度輸出
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleReset}
                className="px-3 py-1 text-sm border border-slate-300 rounded hover:bg-slate-50 transition-colors flex items-center gap-1"
                title="重置所有姿勢"
              >
                🔄 重置
              </button>
              <button 
                onClick={handleDownloadJSON}
                className="px-3 py-1 text-sm border border-slate-300 rounded hover:bg-slate-50 transition-colors flex items-center gap-1"
                title="下載多人姿勢 JSON"
              >
                💾 JSON
              </button>
              <button 
                onClick={handleDownloadImage}
                className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors flex items-center gap-1"
                title="下載多人骨架圖"
              >
                📥 下載圖片
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 主要內容區域 */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* 左側控制面板 */}
          <div className="lg:col-span-1 space-y-6">
            {/* 人物管理 */}
            <PersonManager
              people={people}
              activePerson={activePerson}
              onSetActivePerson={setActivePerson}
              onAddPerson={handleAddPerson}
              onRemovePerson={handleRemovePerson}
              onToggleActive={handleTogglePersonActive}
            />
            
            {/* 畫布設定 */}
            <ControlPanel
              canvasSize={canvasSize}
              setCanvasSize={setCanvasSize}
              backgroundType={backgroundType}
              setBackgroundType={setBackgroundType}
              showFace={showFace}
              setShowFace={setShowFace}
              showHands={showHands}
              setShowHands={setShowHands}
            />
          </div>

          {/* 編輯器區域 */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-lg shadow-lg">
              <div className="p-4 border-b">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                      ⚙️ 多人姿勢編輯器
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      當前編輯: {people.find(p => p.id === activePerson)?.name || '無'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">
                      {canvasSize.width}×{canvasSize.height}
                    </span>
                    <span className="text-xs text-slate-500">
                      背景: {backgroundType === 'grid' ? '網格' : '黑色'}
                    </span>
                    <span className="text-xs text-slate-500">
                      人物: {people.filter(p => p.active).length}/{people.length}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <MultiPoseEditor
                  people={people}
                  activePerson={activePerson}
                  canvasSize={canvasSize}
                  backgroundType={backgroundType}
                  showFace={showFace}
                  showHands={showHands}
                  onPoseChange={handlePoseChange}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 狀態顯示 */}
      <div className="fixed bottom-4 left-4 space-y-2">
        {people.filter(p => p.active).map(person => (
          <div 
            key={person.id}
            className="bg-white border border-slate-200 text-slate-700 px-3 py-2 rounded text-sm flex items-center gap-2"
          >
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: person.color }}
            ></div>
            <span>{person.name}</span>
            {poseData[person.id] && <span className="text-green-600">✓</span>}
          </div>
        ))}
      </div>

      {/* 底部資訊 */}
      <footer className="border-t bg-white/50 backdrop-blur-sm mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <div className="text-sm text-slate-600 mb-2">
              <p>支援多人編輯 • 1024×768 高解析度 • 網格/黑色背景 • BODY_25 格式</p>
            </div>
            <div className="flex justify-center items-center gap-6 text-xs text-slate-500">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                <span>人物 1</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                <span>人物 2</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>人物 3</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* 快捷鍵提示 */}
      <div className="fixed bottom-4 right-4 bg-black/80 text-white text-xs p-2 rounded opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
        <div>1-3: 切換人物 | R: 重置 | Ctrl+S: JSON | Ctrl+D: 圖片</div>
      </div>
    </div>
  )
}

export default App
