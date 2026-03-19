import { useState, useEffect, useCallback, useMemo } from "react"
import { Outlet } from "react-router-dom"
import { Circle, TrendingUp, Zap, Clock } from "lucide-react"
import Navbar from "./Navbar"
import Sidebar from "./Sidebar.jsx"
import axios from "axios"


const Layout = ({ user, onLogout }) => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null)

     try {
      const token = localStorage.getItem("token")
      if (!token) throw new Error("No auth token found")

      const { data } = await axios.get("http://localhost:4000/api/tasks/gp", {
        headers: { Authorization:`Bearer ${token}` }
      })

       const arr = Array.isArray(data) ? data : 
        Array.isArray(data?.tasks) ? data.tasks :
        Array.isArray(data?.data) ? data.data : []

      setTasks(arr)
    } catch (err) {
      console.error(err)
      setError(err.message || "Could not load tasks.")
       if (err.response?.status === 401) onLogout()
    }finally {
      setLoading(false)
    }
    }, [onLogout])



    useEffect(() => { fetchTasks() }, [fetchTasks])

    const stats = useMemo(() => {
    const completedTasks = tasks.filter(t => 
      t.completed === true ||
      t.completed === 1 ||
      (typeof t.completed === "string" && t.completed.toLowerCase() === "yes")
    ).length

     const totalCount = tasks.length
     const pendingCount = totalCount - completedTasks
     const completionPercentage = totalCount ? 
      Math.round((completedTasks / totalCount) * 100) : 0

     return {
      totalCount,
      completedTasks,
      pendingCount,
      completionPercentage
    }
  }, [tasks])

  const StatCard = ({ title, value, icon }) => (
    <div className="p-2 sm:p-3 rounded-xl bg-[#fdfdfd] shadow-sm border border-[#dbeafe] hover:shadow-md transition-all duration-300 hover:border-[#bfdbfe] group">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-linear-to-r from-[#6366f1] to-[#3b82f6] group-hover:from-[#3b82f6] group-hover:to-[#6366f1]">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-lg sm:text-xl font-bold bg-linear-to-r from-[#6366f1] to-[#2563eb] bg-clip-text text-transparent">
            {value}
          </p>
          <p className="text-xs text-[#6b7280] font-medium ">{title}</p>
        </div>
      </div>
    </div>
  )

   if (loading) return (
    <div className="min-h-screen bg-[#f9fafb] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#3b82f6]"></div>
    </div>
  )

   if (error) return (
    <div className="min-h-screen bg-[#f9fafb] p-6 flex items-center justify-center">
      <div className="bg-[#FEF2F2] text-[#DC2626] p-4 rounded-xl border border-[#FEE2E2] max-w-md">
        <p className="font-medium mb-2">Error loading tasks</p>
        <p className="text-sm">{error}</p>
        <button
          onClick={fetchTasks}
          className="mt-4 px-4 py-2 bg-[#FEE2E2] text-[#B91C1C] rounded-lg text-sm font-medium hover:bg-[#FECACA] transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  )




    return (
        <div className=' min-h-screen bg-[#ffffff]'>
         <Navbar user={user} onLogout={onLogout} />
         <Sidebar user={user} tasks={tasks} />

          <div className="ml-0 xl:ml-64 lg:ml-64 md:ml-16 pt-16 p-3 sm:p-4 md:p-4 transition-all duration-300">
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
                  <div className="xl:col-span-2 space-y-3 sm:space-y-4">
                      <Outlet context={{ tasks, refreshTasks: fetchTasks }} />
                    </div>

                    <div className="xl:col-span-1 space-y-4 sm:space-y-6">
            <div className="bg-[#FFFFFF] rounded-xl p-4 sm:p-5 shadow-sm border border-[#F3E8FF]">
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-[#1F2937] flex items-center gap-2">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#6355f7]" />
                Performance Metrics
              </h3>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
                <StatCard 
                  title="Total Tasks" 
                  value={stats.totalCount} 
                  icon={<Circle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#3B82F6]" />} 
                />
                <StatCard 
                  title="Completed" 
                  value={stats.completedTasks} 
                  icon={<Circle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#22C55E]" />} 
                />
                <StatCard 
                  title="Pending" 
                  value={stats.pendingCount} 
                  icon={<Circle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#3B82F6]" />} 
                />
                <StatCard
                  title="Completion Rate"
                  value={`${stats.completionPercentage}%`}
                  icon={<Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#3B82F6]" />}
                />
              </div>

               <hr className="my-3 sm:my-4 border-[#dbeafe]" />

              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center justify-between text-[#374151]">
                  <span className="text-xs sm:text-sm font-medium flex items-center gap-1.5">
                    <Circle className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#3b82f6] fill-[#3b82f6]" />
                    Task Progress
                  </span>
                  <span className="text-xs bg-[#dbeafe] text-[#1d4ed8] px-1.5 py-0.5 sm:px-2 rounded-full">
                    {stats.completedTasks}/{stats.totalCount}
                  </span>
                </div>
                <div className="relative pt-1">
                  <div className="flex gap-1.5 items-center">
                    <div className="flex-1 h-2 sm:h-3 bg-[#dbeafe] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-linear-to-r from-[#3b82f6] to-[#2563eb] transition-all duration-500"
                        style={{ width: `${stats.completionPercentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#ffffff] rounded-xl p-4 sm:p-5 shadow-sm border border-[#dbeafe]">
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-[#1f2937] flex items-center gap-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#3b82f6]" />
                Recent Activity
              </h3>
              <div className="space-y-2 sm:space-y-3">
                {tasks.slice(0, 3).map((task) => (
                  <div
                    key={task._id || task.id}
                    className="flex items-center justify-between p-2 sm:p-3 hover:bg-[#eff6ff] rounded-lg transition-colors duration-200 border border-transparent hover:border-purple-100"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#374151] break-all whitespace-normal">
                        {task.title}
                      </p>
                      <p className="text-xs text-[#6b7280] mt-0.5">
                        {task.createdAt ? new Date(task.createdAt).toLocaleDateString() : "No date"}
                      </p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full shrink-0 ml-2 ${
                      task.completed ? 'bg-[#dcfce7] text-[#15803d]' : 'bg-[#dbeafe] text-[#1d4ed8]'
                    }`}>
                      {task.completed ? "Done" : "Pending"}
                    </span>
                  </div>
                ))}
                {tasks.length === 0 && (
                  <div className="text-center py-4 sm:py-6 px-2">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full bg-[#dbeafe] flex items-center justify-center">
                      <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-[#dbeafe]" />
                    </div>
                    <p className="text-sm text-[#6b7280]">No recent activity</p>
                    <p className="text-xs text-[#9ca3af] mt-1">Tasks will appear here</p>
                  </div>
                )}
              </div>
            </div>

              </div>
                 </div>
                </div>
        

        </div>
    )
}

export default Layout