import { useState } from 'react'
import { InputBox } from './components'

import useCurrencyinfo from './hooks/useCurrency'



function App() {

  const [amount, setAmount] = useState(0)
  const [from , setFrom] = useState('usd')
  const [to , setTo] = useState('inr')
  const [convertedAmount, setConvertedAmount] = useState(0)
  
  const currencyInfo = useCurrencyinfo(from)

  const options =Object.keys(currencyInfo)
  // swap two variable values
  const swap = () => {
    
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)

  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])
  }
  
  return (
    <>
     <div className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat'
  style={{
    backgroundImage: `url('https://images.unsplash.com/photo-1616261167032-b16d2df8333b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTh8fHN0b2NrJTIwbWFya2V0fGVufDB8fDB8fHww')`
  }}>
        <div className='w-full'>
          <div className='w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-lg bg-white/30'>
            <form onSubmit={(e) => {
              e.preventDefault()
              convert()
            }}>
              <div className='w-full mb-1'>
                <InputBox
                  label="From"
                  amount={amount}
                  currencyOptions={options}
                  onCurrencyChange={(currency) => setFrom(currency)}
                  selectedCurrency={from}
                  onAmountChange={(amount) => setAmount(amount)}
                />
              </div>
              <div className='relative w-full h-0.5'>
                <button 
                type='button'
                onClick={swap}
                className='absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-800 text-white rounded-lg p-1 text-lg cursor-pointer'>swap</button>
              </div>
              <div className='w-full mt-1'>
                <InputBox
                  label="To"
                  amount={convertedAmount}
                  currencyOptions={options}
                  onCurrencyChange={(currency) => setTo(currency)}
                  selectedCurrency={to}
                />
              </div>
              <button type='submit' className='w-full bg-blue-500 text-white p-2 rounded-lg mt-2'>Convert {from.toUpperCase()} to {to.toUpperCase()}</button>
            </form>
          </div>
        </div>
      </div>
      
       
    </>
  )
}

export default App
