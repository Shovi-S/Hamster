import React from 'react'

export default function App() {

  // Toggle hidden state for the upgrade options
  const [hidden, setHidden] = React.useState(false);
  function toggleHidden() {
    setHidden(!hidden);
  }
  const [hidden2, setHidden2] = React.useState(false);
  function toggleHidden2() {
    setHidden2(!hidden2);
  }
  const [hidden3, setHidden3] = React.useState(false);
  function toggleHidden3() {
    setHidden3(!hidden3);
  }
  const [hidden4, setHidden4] = React.useState(false);
  function toggleHidden4() {
    setHidden4(!hidden4);
  }

  // Coin upgrade options first level
  const [upgrades, setUpgrades] = React.useState(1000)
  const [coinEarned, setCoinEarned] = React.useState(1);
  function upgradeCoins1() {
    if (coins >= 1) {
      setCoins(prev => prev - 1000);
      setCoinEarned(prev => prev + 1);
    }
  }

  // Coin upgrade options second level
  function upgradeCoins2() {
    if (coins >= 2000) {
      setCoins(prev => prev - 2000);
      setCoinEarned(prev => prev + 2);
    }
  }

  // Coin upgrade options third level
  function upgradeCoins3() {
    if (coins >= 3000) {
      setCoins(prev => prev - 3000);
      setCoinEarned(prev => prev + 3);
    }
  }

  // State for coins
  const [coins, setCoins] = React.useState(0);
  function CoinPlus() {
    setCoins(prev => prev + coinEarned);

    if (energy === 0) {
      alert('Not enough energy!');
    } else if (energy > 0) {
      setEnergy(prev => prev - coinEarned);
    }
  }

  // Energy state
  const [energy, setEnergy] = React.useState(6500);

  // Energy regeneration every 5 seconds
  React.useEffect(() => {
    const interval = setInterval(() => {
      setEnergy(prev => (prev < 6500 ? prev + 1 : prev));
    }, 5000);
    return () => clearInterval(interval);
  }, [energy]);

  // Energy boost function
  function energyBoost() {
    if (coins >= 500) {
      setCoins(prev => prev - 500);
      setEnergy(prev => prev + 1000);
    }
  }

  // Admin code
  function adminCode() {
    const code = prompt('Enter admin code:');
    if (code === 'Shovi') {
      alert('Admin code accepted! You have been granted 10000 coins.');
      setCoins(prev => prev + 100000);
    } else {
      alert('Invalid admin code!');
    }
  }

  // Coin per hour calculation
  const [coinPerHour, setCoinPerHour] = React.useState(0);
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCoins(prev => prev + coinPerHour);
    }, 3600000);
    return () => clearInterval(interval);
  }, [coinPerHour]);

  // Coin per hour upgrade first level
  function coinPerHourUpgrade1() {
    if (coins >= 1000) {
      setCoins(prev => prev - 1000);
      setCoinPerHour(prev => prev + 100);
    }
  }

  // Coin per hour upgrade second level
  function coinPerHourUpgrade2() {
    if (coins >= 2000) {
      setCoins(prev => prev - 2000);
      setCoinPerHour(prev => prev + 200);
    }
  }

  // Coin per hour upgrade third level
  function coinPerHourUpgrade3() {
    if (coins >= 3000) {
      setCoins(prev => prev - 3000);
      setCoinPerHour(prev => prev + 300);
    }
  }

  // Coin earned animation
  React.useEffect(() => {
    if (hidden4) {
      const timeout = setTimeout(() => {
        setHidden4(false);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [hidden4]);

  // Coin earned animation positioning randomization
  React.useEffect(() => {
    if (hidden4) {
      const coinEarnedElement = document.querySelector('.coin_earned');
      if (coinEarnedElement) {
        const randomX = Math.floor(Math.random() * 100) ;
        const randomY = Math.floor(Math.random() * 100) ; 
        coinEarnedElement.style.transform = `translate(${randomX}px, ${randomY}px)`;
      }
    }
  }, [hidden4]);

  return (
    <>
      <div className="min-h-screen bg-[#1f1f1f] flex items-center justify-center">
        <div className="w-90 bg-[#2a2d33] rounded-3xl p-5 text-white shadow-2xl">
          {/* Header */}
          <h1 className="text-center text-lg mb-4">Hamster Kombat</h1>

          {/* Stats */}
          <div className="flex justify-between text-xs mb-4 relative">
            <div onClick={toggleHidden} className="bg-[#3a3f46] px-3 cursor-pointer py-2 rounded-xl text-center" >
              <p className="text-yellow-400">Coin per tap</p>
              <p>+{coinEarned}</p>
            </div>
            <div style={{ display: hidden ? 'block' : 'none' }} className='w-55 hidden p-3 top-14 rounded-xl bg-[#3a3d44] z-10 absolute'>
              <p className='text-red-600 flex w-1 absolute right-3.5 items-center justify-end rounded-xl cursor-pointer font-bold' onClick={toggleHidden}>X</p>
              <div onClick={upgradeCoins1} className='flex cursor-pointer items-center justify-start gap-2 h-full p-2 w-43 bg-[#25272a] rounded-xl'>
                <p className='text-yellow-400 border-r pr-3 border-gray-500'>Lvl 1 </p>
                <div className='flex gap-5'>
                  <p>+1 🪙</p>
                  <p>-1000 🪙</p>
                </div>
              </div>
              <div onClick={upgradeCoins2} className='flex mt-3 items-center justify-start gap-2 h-full p-2 w-43 bg-[#25272a] rounded-xl'>
                <p className='text-yellow-400 border-r pr-3 border-gray-500'>Lvl 2 </p>
                <div className='flex gap-5'>
                  <p>+2 🪙</p>
                  <p>-2000 🪙</p>
                </div>
              </div>
              <div onClick={upgradeCoins3} className='flex mt-3 items-center justify-start gap-2 h-full p-2 w-43 bg-[#25272a] rounded-xl'>
                <p className='text-yellow-400 border-r pr-3 border-gray-500'>Lvl 3 </p>
                <div className='flex gap-5'>
                  <p>+3 🪙</p>
                  <p>-3000 🪙</p>
                </div>
              </div>
            </div>
            <div className="bg-[#3a3f46] px-3 py-2 rounded-xl text-center" onDoubleClick={adminCode}>
              <p className="text-blue-400">Admin code</p>
              <p>Enter code :0</p>
            </div>
            <div className="bg-[#3a3f46] px-3 py-2 rounded-xl text-center">
              <p className="text-green-400">Profit per hour</p>
              <p>{coinPerHour.toLocaleString()}</p>
            </div>
          </div>

          {/* Coins */}
          <div className="text-center text-3xl font-bold mb-6">
            🪙 {coins.toLocaleString()}
          </div>

          {/* Hamster */}
          <div className="flex justify-center mb-6 relative">
            <div className="w-48 h-48 rounded-full bg-linear-to-b from-indigo-500 to-indigo-800 flex items-center justify-center shadow-lg transition-transform duration-150 active:scale-90 cursor-pointer" onClick={CoinPlus}>
              <img onClick={toggleHidden4} src="https://hamster-kombat-telegram-mini-app-clone.vercel.app/assets/main-character-Be_Quxuq.png" alt="hamster" className="w-68 h-48 " />
            </div>
            <p style={{ display: hidden4 ? 'block' : 'none' }}  className='absolute coin_earned'> +{coinEarned}</p>
          </div>

          {/* Energy */}
          <div className="flex justify-between text-sm mb-4 relative">
            <span>⚡ {energy} / {6500}</span>
            <button onClick={toggleHidden2} className="text-blue-400" >
              Boost
            </button>
            <div style={{ display: hidden2 ? 'block' : 'none' }} className='w-55 p-3 -top-25 right-0 rounded-xl bg-[#3a3d44] absolute'>
              <p className='text-red-600 flex w-1 absolute right-3.5 items-center justify-end rounded-xl cursor-pointer font-bold' onClick={toggleHidden2}>X</p>
              <div>
                <p className='text-yellow-400 border-b pb-2 border-gray-500'>Energy Boost </p>
                <div onClick={energyBoost} className='flex bg-[#25272a] p-2 gap-5 mt-3 rounded-xl cursor-pointer'>
                  <p>+1000 ⚡</p>
                  <p>-500 🪙</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom nav */}
          <div className="flex justify-between bg-[#3a3f46] relative rounded-2xl p-3 text-xs text-gray-300">
            <div onClick={toggleHidden3} className="flex flex-col cursor-pointer items-center">
              <span>🔁</span>
              <span>Exchange</span>
            </div>
            <div style={{ display: hidden3 ? 'block' : 'none' }} className='w-55 p-3 -top-47 left-0 rounded-xl bg-[#3a3d44] absolute'>
              <p className='text-red-600 flex w-1 absolute right-3.5 items-center justify-end rounded-xl cursor-pointer font-bold' onClick={toggleHidden3}>X</p>
              <div>
                <p className='text-yellow-400 border-b pb-2 border-gray-500'>Exchange coin per hour </p>
                <div onClick={coinPerHourUpgrade1} className='flex bg-[#25272a] p-2 gap-5 mt-3 rounded-xl cursor-pointer'>
                  <p>1000 🪙 = +100 🪙 per hour</p>
                </div>
                <div onClick={coinPerHourUpgrade2} className='flex bg-[#25272a] p-2 rounded-xl gap-5 mt-3 cursor-pointer'>
                  <p>2000 🪙 = +200 🪙 per hour</p>
                </div>
                <div onClick={coinPerHourUpgrade3} className='flex bg-[#25272a] p-2 rounded-xl gap-5 mt-3 cursor-pointer'>
                  <p>3000 🪙 = +300 🪙 per hour</p>
                </div>
              </div>
              
            </div>
            <div className="flex flex-col items-center opacity-50">
              <span>⛏️</span>
              <span>Mine</span>
            </div>
            <div className="flex flex-col items-center opacity-50">
              <span>👥</span>
              <span>Friends</span>
            </div>
            <div className="flex flex-col items-center opacity-50">
              <span>💼</span>
              <span>Earn</span>
            </div>
            <div className="flex flex-col items-center">
              <span>🪙</span>
              <span>Airdrop</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}