import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Settings, FolderOpen, Clock, Star, Edit, Camera, LogOut, HardDrive, Share2 } from 'lucide-react'
import GlassCard from '../ui/GlassCard.jsx'
import { useNavigate } from 'react-router-dom'

function Profile() {
  const [activeTab, setActiveTab] = useState('profile')
  const [user, setUser] = useState(null)
  const [userType, setUserType] = useState('user')
  const navigate = useNavigate()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    const userTypeData = localStorage.getItem('userType')
    if (userData) {
      setUser(JSON.parse(userData))
      setUserType(userTypeData || 'user')
    } else {
      navigate('/auth')
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('userType')
    localStorage.removeItem('token')
    navigate('/auth')
  }

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-slate-400">Loading...</div>
      </div>
    )
  }

  const transferHistory = [
    { id: 1, source: 'Project Alpha', items: 'Package x2', date: '2 days ago', status: 'Completed' },
    { id: 2, source: 'Media Bundle', items: 'Archive', date: '1 week ago', status: 'Completed' },
    { id: 3, source: 'Design Assets', items: 'Full set', date: '2 weeks ago', status: 'Completed' }
  ]

  const sharedCollections = [
    { id: 1, name: 'Project Alpha', rating: 4.8, type: 'Documents', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop' },
    { id: 2, name: 'Media Bundle', rating: 4.6, type: 'Media', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop' },
    { id: 3, name: 'Design Assets', rating: 4.9, type: 'Images', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop' }
  ]

  const partnerStats = {
    totalOrders: 156,
    totalRevenue: 12500,
    averageRating: 4.8,
    totalFoods: 24
  }

  const tabs = userType === 'partner' ? [
    { id: 'profile', name: 'Account', icon: User },
    { id: 'dashboard', name: 'Overview', icon: HardDrive },
    { id: 'orders', name: 'Transfers', icon: Clock },
    { id: 'settings', name: 'Settings', icon: Settings }
  ] : [
    { id: 'profile', name: 'Account', icon: User },
    { id: 'orders', name: 'Transfers', icon: Clock },
    { id: 'favorites', name: 'Shared', icon: FolderOpen },
    { id: 'settings', name: 'Settings', icon: Settings }
  ]

  return (
    <div className="px-4 lg:px-8 py-6 max-w-5xl mx-auto">
      <div className="relative h-48 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl mb-6 overflow-hidden border border-slate-800">
        <div className="absolute inset-0 bg-slate-900/20" />
        <div className="relative h-full flex items-end p-6">
          <div className="flex items-end gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-slate-800 border-2 border-slate-700 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="absolute bottom-0 right-0 p-1.5 rounded-full bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-colors">
                <Camera size={14} className="text-slate-400" />
              </button>
            </div>
            <div className="mb-2">
              <h1 className="text-2xl font-bold text-slate-200">{user.name}</h1>
              <p className="text-slate-500">{user.email}</p>
              <div className="flex items-center gap-4 mt-3 text-sm text-slate-400">
                {userType === 'partner' ? (
                  <>
                    <span className="flex items-center gap-1"><Share2 size={14} /> {partnerStats.totalFoods} items</span>
                    <span className="flex items-center gap-1"><Star size={14} /> {partnerStats.averageRating}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {partnerStats.totalOrders} transfers</span>
                  </>
                ) : (
                  <>
                    <span className="flex items-center gap-1"><Clock size={14} /> 45 transfers</span>
                    <span className="flex items-center gap-1"><FolderOpen size={14} /> 12 shared</span>
                    <span className="flex items-center gap-1"><HardDrive size={14} /> 156 GB used</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'bg-slate-800/50 text-slate-500 border border-slate-700 hover:bg-slate-700/50'
            }`}
          >
            <tab.icon size={18} />
            {tab.name}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold text-slate-200 mb-4">Account Info</h3>
            <div className="space-y-4">
              <div>
                <label className="text-slate-500 text-sm">Name</label>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="text"
                    value={user.name}
                    readOnly
                    className="flex-1 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-200 text-sm"
                  />
                  <button className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50">
                    <Edit size={16} className="text-slate-400" />
                  </button>
                </div>
              </div>
              <div>
                <label className="text-slate-500 text-sm">Email</label>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="email"
                    value={user.email}
                    readOnly
                    className="flex-1 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-200 text-sm"
                  />
                  <button className="p-2 rounded-lg bg-slate-700/50 hover:bg-slate-600/50">
                    <Edit size={16} className="text-slate-400" />
                  </button>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold text-slate-200 mb-4">Usage</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/30">
                <span className="text-slate-500">Storage used</span>
                <span className="font-semibold text-slate-200">156 GB</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/30">
                <span className="text-slate-500">Transfers</span>
                <span className="font-semibold text-slate-200">45</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800/30">
                <span className="text-slate-500">Shared items</span>
                <span className="font-semibold text-slate-200">12</span>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {activeTab === 'dashboard' && userType === 'partner' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <GlassCard className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-500 text-sm">Transfers</p>
                  <p className="text-xl font-bold text-slate-200">{partnerStats.totalOrders}</p>
                </div>
                <div className="p-2.5 rounded-lg bg-blue-500/20">
                  <Clock size={20} className="text-blue-400" />
                </div>
              </div>
            </GlassCard>
            <GlassCard className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-500 text-sm">Revenue (₹399/user)</p>
                  <p className="text-xl font-bold text-slate-200">₹{399 * partnerStats.totalOrders}</p>
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/20">
                  <Star size={20} className="text-emerald-400" />
                </div>
              </div>
            </GlassCard>
            <GlassCard className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-500 text-sm">Rating</p>
                  <p className="text-xl font-bold text-slate-200">{partnerStats.averageRating}</p>
                </div>
                <div className="p-2.5 rounded-lg bg-amber-500/20">
                  <Star size={20} className="text-amber-400" />
                </div>
              </div>
            </GlassCard>
            <GlassCard className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-500 text-sm">Items</p>
                  <p className="text-xl font-bold text-slate-200">{partnerStats.totalFoods}</p>
                </div>
                <div className="p-2.5 rounded-lg bg-purple-500/20">
                  <FolderOpen size={20} className="text-purple-400" />
                </div>
              </div>
            </GlassCard>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/partner-dashboard')}
              className="px-5 py-2.5 rounded-lg bg-slate-700/50 border border-slate-600 hover:bg-slate-600/50 text-slate-200 text-sm font-medium"
            >
              Manage Items
            </button>
            <button
              onClick={() => navigate('/partner-dashboard')}
              className="px-5 py-2.5 rounded-lg bg-slate-700/50 border border-slate-600 hover:bg-slate-600/50 text-slate-200 text-sm font-medium"
            >
              Analytics
            </button>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-4">
          {transferHistory.map((order) => (
            <GlassCard key={order.id} className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-slate-200">{order.source}</h3>
                  <p className="text-slate-500 text-sm">{order.items}</p>
                  <p className="text-slate-600 text-xs">{order.date}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2.5 py-1 rounded-md text-xs ${
                    order.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' :
                    order.status === 'Processing' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {activeTab === 'favorites' && userType === 'user' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sharedCollections.map((item) => (
            <GlassCard key={item.id} variant="file" className="p-5">
              <div className="aspect-video rounded-lg bg-slate-800 mb-4 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-medium text-slate-200 mb-1">{item.name}</h3>
              <p className="text-slate-500 text-sm mb-3">{item.type}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-amber-400 fill-current" />
                  <span className="text-sm text-slate-400">{item.rating}</span>
                </div>
                <button className="px-3 py-1.5 rounded-lg bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 text-sm">
                  Open
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="space-y-6">
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold text-slate-200 mb-4">Notifications</h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <span className="text-slate-300">Transfer updates</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded bg-slate-800 border-slate-600" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-slate-300">Promotions</span>
                <input type="checkbox" className="w-4 h-4 rounded bg-slate-800 border-slate-600" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-slate-300">SMS alerts</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded bg-slate-800 border-slate-600" />
              </label>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold text-slate-200 mb-4">Account</h3>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 p-4 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 transition-colors"
            >
              <LogOut size={20} />
              Sign out
            </button>
          </GlassCard>
        </div>
      )}
    </div>
  )
}

export default Profile
