import { Button } from '@/components/ui/button.jsx'

const PersonManager = ({
  people,
  activePerson,
  onSetActivePerson,
  onAddPerson,
  onRemovePerson,
  onToggleActive
}) => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
        👥 人物管理
      </h3>
      
      {/* 人物列表 */}
      <div className="space-y-2 mb-4">
        {people.map((person) => (
          <div 
            key={person.id}
            className={`p-3 border rounded-lg transition-all cursor-pointer ${
              activePerson === person.id 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-slate-200 hover:border-slate-300'
            }`}
            onClick={() => onSetActivePerson(person.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div 
                  className="w-4 h-4 rounded-full border-2 border-white shadow-sm" 
                  style={{ backgroundColor: person.color }}
                ></div>
                <span className="font-medium text-sm">{person.name}</span>
                {activePerson === person.id && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                    編輯中
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-1">
                {/* 顯示/隱藏切換 */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onToggleActive(person.id)
                  }}
                  className={`text-xs px-2 py-1 rounded transition-colors ${
                    person.active 
                      ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                  title={person.active ? '點擊隱藏' : '點擊顯示'}
                >
                  {person.active ? '👁️' : '🙈'}
                </button>
                
                {/* 刪除按鈕 */}
                {people.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onRemovePerson(person.id)
                    }}
                    className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                    title="刪除人物"
                  >
                    🗑️
                  </button>
                )}
              </div>
            </div>
            
            {/* 人物資訊 */}
            <div className="mt-2 text-xs text-slate-500">
              <div className="flex items-center justify-between">
                <span>ID: {person.id}</span>
                <span className={person.active ? 'text-green-600' : 'text-gray-400'}>
                  {person.active ? '顯示中' : '已隱藏'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* 新增人物按鈕 */}
      <div className="space-y-2">
        <Button 
          onClick={onAddPerson}
          disabled={people.length >= 3}
          className="w-full"
          variant={people.length >= 3 ? "secondary" : "default"}
        >
          {people.length >= 3 ? '已達上限 (3人)' : `➕ 新增人物 (${people.length}/3)`}
        </Button>
        
        {people.length >= 3 && (
          <p className="text-xs text-slate-500 text-center">
            最多支援 3 個人物同時編輯
          </p>
        )}
      </div>
      
      {/* 快速切換 */}
      <div className="mt-4 pt-3 border-t">
        <h4 className="text-sm font-medium mb-2 text-slate-700">快速切換</h4>
        <div className="grid grid-cols-3 gap-1">
          {[1, 2, 3].map(num => {
            const person = people.find(p => p.id === num)
            return (
              <button
                key={num}
                onClick={() => person && onSetActivePerson(person.id)}
                disabled={!person}
                className={`text-xs py-2 rounded transition-colors ${
                  person 
                    ? activePerson === person.id
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    : 'bg-slate-50 text-slate-400 cursor-not-allowed'
                }`}
                title={person ? `切換到 ${person.name}` : '無人物'}
              >
                {num}
              </button>
            )
          })}
        </div>
        <p className="text-xs text-slate-500 mt-1 text-center">
          按鍵盤 1-3 快速切換
        </p>
      </div>
      
      {/* 統計資訊 */}
      <div className="mt-4 pt-3 border-t">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-50 p-2 rounded text-center">
            <div className="font-medium text-slate-700">{people.length}</div>
            <div className="text-slate-500">總人物</div>
          </div>
          <div className="bg-green-50 p-2 rounded text-center">
            <div className="font-medium text-green-700">{people.filter(p => p.active).length}</div>
            <div className="text-green-600">顯示中</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PersonManager
