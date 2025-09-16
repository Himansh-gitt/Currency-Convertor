import { use, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import useCurrencyInfo from './hooks/useCurrencyInfo.js'
import InputBox from './components/InputBox'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom]= useState('usd')
  const [to, setTo]= useState('inr')
  const [convertedAmount, setconvertedAmount]= useState(0)

  const currencyInfo= useCurrencyInfo(from)
  const options= Object.keys(currencyInfo)

  const swap = () =>{
    setFrom(to)
    setTo(from)
    setconvertedAmount(amount)
    setAmount(convertedAmount)
  }

    const convert= ()=>{
      setconvertedAmount(amount * currencyInfo[to])
    }



  return (
  <div 
  className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200"
  style={{
    backgroundImage: `url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo90oS31E009SYQEkqmYGuH6vBBtA5n2zq-g&s)`,
    backgroundSize: "cover",
    backgroundPosition: "center"
  }}
>
  <div className="w-full max-w-md mx-auto rounded-2xl shadow-2xl p-6 bg-white/70 backdrop-blur-md">
    
    <h1 className="text-center text-2xl font-bold text-gray-800 mb-6">
      Currency Converter
    </h1>

    <form 
      onSubmit={(e) => {
        e.preventDefault()
        convert()
      }}
      className="space-y-5"
    >
      {/* From Input */}
      <InputBox
        label="From"
        amount={amount}
        currencyOptions={options}
        onCurrencyChange={(currency) => setFrom(currency)}
        onAmountChange={(amount) => setAmount(amount)}
        selectedCurrency={from}
      />

      {/* Swap Button */}
      <div className="relative flex justify-center">
        <button
          type="button"
          onClick={swap}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-full shadow-md hover:bg-blue-700 transition"
        >
          🔄 Swap
        </button>
      </div>

      {/* To Input */}
      <InputBox
        label="To"
        amount={convertedAmount}
        currencyOptions={options}
        onCurrencyChange={(currency) => setTo(currency)}
        selectedCurrency={to}
        amountDisabled
      />

      {/* Convert Button */}
      <button
        type="submit"
        className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold shadow-md transition"
      >
        Convert {from.toUpperCase()} → {to.toUpperCase()}
      </button>
    </form>
  </div>
</div>

  )
}

export default App
