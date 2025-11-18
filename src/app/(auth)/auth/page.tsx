import { Button } from '@/components/ui/button'
import ConnectWallet from '@/components/wallet/connect-wallet'
import { Blocks, BookKey, ScanSearch, SquareMousePointer, TimerIcon } from 'lucide-react'
import Image from 'next/image'
import { ReactNode, Suspense } from 'react'

export default function AuthPage() {
  return (
    <div className='h-screen flex'>
      <div className="flex-1 h-full flex flex-col justify-center items-center lg:px-0 px-6">
        <div className='max-w-sm mx-auto w-full flex-1 flex items-center'>
          <div className='w-full'>
            <div className='mb-6 text-center'>
              <div className='h-20 w-20 relative mx-auto mb-4'>
                <Image width={1000} height={1000} className='w-full h-full object-cover' alt='auth' src={'/images/logo.png'} />
              </div>
              <h1 className='text-3xl font-bold'>Welcome Back</h1>
              <p className=''>
                Please connect to continue!
              </p>
            </div>
            <Suspense fallback={<Button>Loading...</Button>}>
              <ConnectWallet btnClassName="w-full" btnSize="lg" />
            </Suspense>
          </div>
        </div>
        <div className='text-xs font-mono italic mb-12 max-w-sm mx-auto w-full'>
          Your privacy is fully protected. Our system cannot see, read, or collect your private key or any sensitive data.
        </div>
      </div>
      <div className="flex-1 hidden h-full bg-black md:flex items-center relative lg:px-0 px-6">
        <div className="rounded-full h-[200px] z-30 w-[200px] bg-slate-500 opacity-50 absolute top-0 leading-0 blur-3xl"></div>
        <div className="rounded-full h-[300px] z-30 w-[300px] bg-slate-300 opacity-50 absolute top-0 leading-0 blur-3xl"></div>
        <div className='absolute left-0 right-0 top-0 bottom-0 z-0'>
          <Image width={1000} height={1000} className='w-full opacity-80 h-full object-cover' alt='auth' src={'/images/auth-ill/lg.png'} />
        </div>
        <div className='max-w-lg mx-auto space-y-2 bg-white/10 p-4 rounded text-white backdrop-blur-lg relative z-10'>
          <TextItem
            icon={<ScanSearch />}
            text={`Full Control — “All your blockchain assets, unified in one powerful dashboard.”`} />
          <div className="border-t border-slate-100/10 pb-1" />
          <TextItem
            icon={<TimerIcon />}
            text={`Real-Time Monitoring — “Track every movement of your assets instantly, without delays.”`}
          />
          <div className="border-t border-slate-100/10 pb-1" />
          <TextItem
            icon={<BookKey />}
            text={`Secure by Design — “Your assets stay protected with enterprise-grade security.”`}
          />
          <div className="border-t border-slate-100/10 pb-1" />
          <TextItem
            text={`Cross-Chain Flexibility — “Manage multiple chains effortlessly from one interface.”`}
            icon={<Blocks />}
          />
          <div className="border-t border-slate-100/10 pb-1" />
          <TextItem
            text={`Accurate Insights — “Get precise analytics to understand your true asset performance.”`}
            icon={<SquareMousePointer />}
          />
        </div>
      </div>
    </div>
  )
}

const TextItem = ({ icon, text }: { icon: ReactNode, text: string }) => {
  return (
    <div className='flex gap-2'>
      <div className='w-12 h-12 flex items-center justify-center bg-green-100/10 rounded'>
        {icon}
      </div>
      <div className='flex-1'>
        {text}
      </div>
    </div>
  )
}
