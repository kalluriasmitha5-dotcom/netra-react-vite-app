import { useState, useEffect } from 'react'
import Header from './assets/Header'
import { initialRovers } from './rovers'
import Kpi from './assets/Kpi'
import Dashboard from './Dashboard'
import './App.css'
import Alerts from './Alerts'
import Dispatch from './Dispatch'
import RoverCRUD from './RoverCRUD'


function App() {

  const [rovers, setRovers] = useState(initialRovers);

     // Simulate rover telemetry
    useEffect(() => {
      const timer = setInterval(() => {
          setRovers(previousRovers => {
              return previousRovers.map(rover => ({
                  ...rover,
                  battery: Math.max(0, rover.battery - Math.random() * 0.2 ),
                  temperature: rover.temperature + (Math.random() - 0.5) * 0.5
              }));
          });
      }, 2000);

      // Cleanup interval
      return () => clearInterval(timer);

    }, []);

    

  
  return (
    <>
      <Header></Header>
      <main className='page'>
         
          <>

              <Kpi rovers={rovers}></Kpi>
              <Dashboard></Dashboard>
              <Alerts rovers={rovers}></Alerts>     
              <RoverCRUD rovers={rovers} setRovers={setRovers}></RoverCRUD>      
          </>

         
      </main>

      <footer>
        &copy; 2026 NETRA  All Rights Reserved by Dr.Velmurugan A K
   </footer>
    </>
  )
}

export default App
