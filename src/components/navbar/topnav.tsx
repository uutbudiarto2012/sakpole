import { Suspense } from "react"
import ConnectWallet from "../wallet/connect-wallet"
import { Button } from "../ui/button"

export default function Topnav() {

  return (
    <nav className="h-[60px] sticky top-0 z-30">
      <div className="px-2 flex items-center h-full">
        <div className="flex-1">LOGO</div>
        <Suspense fallback={<Button>Loading...</Button>}>
          <ConnectWallet />
        </Suspense>
      </div>
    </nav>
  )
}
