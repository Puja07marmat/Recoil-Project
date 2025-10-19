// import { RecoilRoot, useRecoilState, useRecoilValue } from 'recoil'
// import { networkAtom ,jobsAtom, messagingAtom, notificationsAtom} from "./atoms"

// import {totalNotificationSelector} from "./atoms"


// function App() {
//   return <RecoilRoot>
//            <MainApp/>
//         </RecoilRoot>

// }
// function MainApp () {
//     const networkNotificationCount = useRecoilValue(networkAtom)
//     const jobsAtomCount = useRecoilValue(jobsAtom)
//     const [messagingAtomCount] = useRecoilState(messagingAtom)
//     const notificationsAtomCount = useRecoilValue(notificationsAtom)
//     const totalNotificationCount = useRecoilValue(totalNotificationSelector)
//     //not use useMemo here
//     // const totalNotificationCount =  networkNotificationCount + jobsAtomCount + messagingAtomCount +  notificationsAtomCount;

//     //  use useMemo here slitely optimal
//     //  const totalNotificationCount = useMemo(()=>{
//     //   return networkNotificationCount + jobsAtomCount + messagingAtomCount +  notificationsAtomCount;

//     //  },[networkNotificationCount , jobsAtomCount , messagingAtomCount , notificationsAtomCount])

    
//   return (
//     <>
//       <button>Home</button>

//       <button>My network ({networkNotificationCount >=100 ? "99+": networkNotificationCount})</button>
//       <button>Jobs ({jobsAtomCount})</button>
//       <button>Messaging ({messagingAtomCount})</button>
//       <button>Notifications ({notificationsAtomCount})</button>

//       <button>Me ({totalNotificationCount })</button>
//     </>
//   )
// }
// export default App

import './App.css'
import { RecoilRoot, useRecoilState, useRecoilValue} from 'recoil'
import { notifications, totalNotificationSelector } from './atoms'
import { useEffect } from 'react'
import axios from 'axios'

function App() {
  return <RecoilRoot>
    <MainApp />
  </RecoilRoot>
}

function MainApp() {
  const [networkCount, setNetworkCount] = useRecoilState(notifications)
  const totalNotificationCount = useRecoilValue(totalNotificationSelector);

  useEffect(() => {
    // fetch
    axios.get("https://sum-server.100xdevs.com/notifications")
      .then(res => {
        setNetworkCount(res.data)
      })
  }, [])

  return (
    <>
      <button>Home</button>
      
      <button>My network ({networkCount.networks >= 100 ? "99+" : networkCount.networks})</button>
      <button>Jobs {networkCount.jobs}</button>
      <button>Messaging ({networkCount.messaging})</button>
      <button>Notifications ({networkCount.notifications})</button>

      <button>Me ({totalNotificationCount})</button>
    </>
  )
}

export default App