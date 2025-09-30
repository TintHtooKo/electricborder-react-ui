
import './App.css'
import ElectricBorder from './components/ElectricBorder.tsx'
function App() {

  return (
    <>
      <ElectricBorder
        color="#3fec00"
        speed={0.5}
        chaos={0.5}
        thickness={1}
        style={{ borderRadius: 16 }}
      >
        <div className=' h-[500px] flex items-center justify-center p-3'>
            A glowing, animated border wrapper.
        </div>
      </ElectricBorder>
    </>
  )
}

export default App
