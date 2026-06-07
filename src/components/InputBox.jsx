import React from 'react'

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectedCurrency,
  amountDisabled = false,
  currencyDisabled = false,
  className = "",
}) {
  return (
    <div className={`bg-green-100 flex p-3 rounded-lg text-sm ${className}`}>
      
      {/* Left side - Amount */}
      <div className="w-1/2">
        <label className="text-gray-500 mb-2 inline-block text-xs">{label}</label>
        <input
          type="number"
          className="outline-none w-full bg-transparent text-black text-lg py-1.5"
          placeholder="Amount"
          value={amount}
          onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
          disabled={amountDisabled}
        />
      </div>

      {/* Right side - Currency */}
      <div className="w-1/2 flex flex-col items-end justify-center">
        <label className="text-gray-500 mb-2 text-xs">Currency type</label>
        <select
          className="bg-gray-100 rounded-lg px-2 py-1 cursor-pointer outline-none text-sm"
          value={selectedCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisabled}
        >
          {currencyOptions.map((option) => (
            <option key={option} value={option}>{option}</option>  
          ))}
        </select>
      </div>

    </div>
  )
}

export default InputBox