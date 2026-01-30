import { Badge } from '@/components/ui/badge'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'


export const Route = createFileRoute('/')({
  component: App,
})

function App() {

      const [sum, setSum] = useState(0)

      function increment() {
        setSum(sum+1)
      }

      function decrement() {
        setSum(sum-1)
      }

  return (
    <div className="flex justify-center items-center min-h-[50vh] p-6">
      <div className="relative w-full max-w-[320px] bg-white rounded-[20px] shadow-[0_4px_20px_rgba(0,0,0,0.08)] p-6 flex flex-col items-center">
        <Badge className="absolute top-0 left-0 -translate-x-0.5 -translate-y-0.5 bg-[#EF4444] text-white font-bold text-sm px-3 py-1.5 rounded-full z-10">
          -20%
        </Badge>

        <img
          src="/img/apple.png" alt="Apple AirPods Pro 2" className="w-[180px] h-[180px] object-contain my-6"/>
        <h2 className="text-[#333333] font-medium text-base text-center mb-3">
          Apple AirPods Pro 2
        </h2>

        <div className="flex justify-center items-center gap-2 mb-5">
          <span className="text-[#333333] font-bold text-xl">$199</span>
          <span className="text-[#B0B0B0] text-base line-through">$249</span>
        </div>

        <div className="flex w-full max-w-[200px] rounded-[12px] overflow-hidden bg-[#F0F0F0] border border-[#E5E5E5]">
          <button
            type="button"
            onClick={decrement}
            className="cursor-pointer flex-1 py-3 text-[#333333] font-medium text-xl hover:bg-[#E5E5E5] transition-colors"
          >
            -
          </button>
          <div className="min-w-[52px] py-3 bg-white flex items-center justify-center text-[#333333] font-medium text-base border-x border-[#E5E5E5]">
            {sum}
          </div>
          <button
            type="button"
            onClick={increment}
            className="cursor-pointer flex-1 py-3 text-[#333333] font-medium text-xl hover:bg-[#E5E5E5] transition-colors"
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}
