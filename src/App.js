import React, { useState, useRef } from 'react';
import './App.css';

const RUNES = {
  // Units (1-9)
  1: "M827 6473 c-3 -5 -7 -65 -8 -134 -1 -68 -6 -160 -10 -203 -8 -72 -7 -97 5 -85 10 10 27 186 28 294 1 77 5 115 12 115 6 0 30 -5 54 -10 40 -10 87 0 66 13 -18 10 -142 19 -147 10z",
  2: "M1276 6438 c-3 -13 -7 -75 -10 -138 -3 -63 -9 -152 -12 -197 -5 -56 -3 -83 4 -83 5 0 13 33 16 73 4 39 9 100 13 135 l5 62 54 0 c29 0 56 5 59 10 3 6 1 11 -4 11 -6 1 -15 3 -21 4 -5 1 -29 3 -51 4 l-42 1 6 65 c6 61 -7 102 -17 53z",
  3: "M1709 6398 c0 -13 -2 -34 -5 -48 -2 -14 -6 -101 -9 -194 -3 -119 -2 -167 6 -159 6 6 12 73 15 154 2 79 7 164 10 187 l5 44 46 -61 c41 -56 63 -74 63 -53 0 17 -79 119 -104 136 -25 16 -26 16 -27 -6z",
  4: "M2139 6398 c-1 -7 -9 -110 -13 -183 -3 -44 -8 -114 -12 -156 -4 -49 -3 -78 4 -82 12 -8 19 30 28 160 l6 101 64 64 c57 57 77 88 57 88 -4 0 -31 -23 -60 -52 l-53 -52 0 51 c0 29 -4 55 -10 58 -5 3 -10 5 -11 3z",
  5: "M2567 6363 c-2 -4 -5 -55 -6 -113 -1 -58 -6 -147 -11 -199 -9 -93 -4 -134 11 -94 4 11 11 77 14 145 l8 126 69 56 c38 32 68 63 65 69 -4 14 -143 23 -150 10z m103 -28 c0 -8 -82 -67 -86 -62 -12 11 8 66 24 69 17 4 62 -2 62 -7z",
  6: "M2991 6258 c0 -51 -3 -148 -7 -215 -4 -79 -3 -123 3 -123 6 0 13 45 16 103 4 56 9 153 13 215 6 98 5 112 -9 112 -13 0 -16 -15 -16 -92z M3118 6274 c-3 -68 3 -106 15 -87 9 14 16 124 10 141 -12 29 -22 7 -25 -54z",
  7: "M3426 6218 c-16 -295 -17 -328 -8 -328 13 0 22 80 28 245 3 77 7 146 9 153 3 9 19 12 47 10 l43 -3 3 -67 c2 -38 7 -68 11 -68 13 0 17 28 17 95 l-1 60 -72 3 -71 3 -6 -103z",
  8: "M3855 6238 c-3 -35 -5 -83 -4 -108 1 -25 -1 -97 -6 -160 -5 -82 -4 -112 3 -105 14 13 36 190 30 245 l-4 40 49 -5 c49 -6 90 1 84 13 -3 4 -1 33 2 65 5 40 3 61 -5 68 -9 7 -13 -7 -19 -56 l-7 -65 -49 0 -49 0 0 65 c0 83 -16 85 -25 3z",
  9: "M4299 6183 c0 -48 -2 -99 -4 -113 -12 -105 -16 -240 -7 -240 6 0 13 15 16 33 4 27 15 180 16 225 0 10 14 13 50 11 28 -2 54 1 59 7 6 5 11 43 13 84 l3 75 -72 3 -73 3 -1 -88z m114 58 c7 -1 10 -104 3 -112 -3 -2 -25 -3 -51 -1 l-46 4 2 52 c1 28 4 54 5 57 3 5 60 5 87 0z",

  // Tens (10-90)
  10: "M683 5347 c-9 -14 4 -19 64 -26 54 -6 58 -8 57 -31 -12 -255 -12 -393 -2 -376 10 18 31 415 22 425 -8 9 -136 16 -141 8z",
  20: "M1250 5245 l0 -76 -71 7 c-51 5 -70 4 -65 -4 4 -6 34 -14 67 -18 l61 -7 -4 -138 c-4 -123 0 -157 15 -131 5 7 19 271 21 381 1 35 -3 56 -11 58 -10 4 -13 -15 -13 -72z",
  30: "M1628 5207 c-90 -94 -81 -102 21 -20 l33 27 -7 -182 c-5 -124 -4 -182 3 -182 6 0 13 24 16 53 9 90 15 377 8 376 -4 -1 -37 -33 -74 -72z",
  40: "M2000 5258 c0 -9 27 -49 61 -89 44 -53 59 -78 55 -93 -3 -12 -5 -68 -6 -126 -2 -139 -2 -136 10 -124 6 6 13 104 17 222 6 196 5 212 -11 212 -15 0 -16 -7 -11 -57 l7 -58 -61 65 c-38 41 -60 59 -61 48z",
  50: "M2425 5241 c-7 -12 36 -73 86 -124 l28 -29 -4 -144 c-4 -123 -2 -144 10 -144 10 0 15 10 15 33 0 90 11 381 15 387 9 15 -22 26 -81 29 -37 1 -65 -2 -69 -8z m116 -34 c4 -5 5 -17 4 -26 -2 -9 -4 -25 -5 -36 -1 -16 -8 -12 -40 24 -22 24 -37 47 -34 52 6 10 67 -1 75 -14z",
  60: "M2860 5135 c0 -50 4 -85 10 -85 6 0 10 35 10 85 0 50 -4 85 -10 85 -6 0 -10 -35 -10 -85z M2987 5203 c-5 -8 -21 -280 -22 -378 0 -22 5 -41 10 -43 6 -1 13 48 17 125 4 71 9 162 11 205 4 71 -3 112 -16 91z",
  70: "M3286 5182 c-4 -7 -9 -111 -7 -146 2 -41 20 0 22 51 1 29 6 57 9 63 4 6 27 10 51 8 42 -3 44 -4 43 -33 -1 -16 -5 -112 -9 -212 -5 -122 -4 -183 3 -183 9 0 22 186 26 384 l1 70 -67 2 c-37 2 -69 0 -72 -4z",
  80: "M3719 5143 c-2 -16 -2 -53 1 -83 l5 -55 58 -9 57 -8 -1 -72 c0 -39 -4 -97 -8 -129 -6 -52 0 -89 13 -76 9 9 30 393 23 422 -12 44 -22 31 -20 -25 2 -74 -4 -88 -35 -88 -67 0 -72 6 -72 81 0 68 -14 95 -21 42z",
  90: "M4155 5130 c-5 -7 -10 -46 -13 -86 l-5 -73 64 -3 64 -3 -4 -137 c-2 -97 0 -138 8 -138 7 0 11 25 12 68 0 37 2 83 3 102 14 156 16 259 8 264 -6 3 -37 9 -70 12 -43 5 -61 3 -67 -6z m121 -35 c4 -8 3 -36 -1 -61 l-6 -45 -52 3 -52 3 1 40 c2 78 0 75 54 75 36 0 52 -4 56 -15z",

  // Hundreds (100-900)
  100: "M735 4223 c-3 -27 -10 -75 -15 -109 -6 -33 -10 -108 -10 -167 0 -120 -6 -112 98 -123 39 -4 62 -3 62 4 0 13 -17 19 -84 27 l-58 8 7 136 c3 75 9 164 13 199 4 35 5 65 1 68 -4 2 -10 -17 -14 -43z",
  200: "M1167 4153 c-3 -49 -11 -142 -17 -207 -8 -83 -8 -122 -1 -129 8 -8 11 -7 12 4 1 7 2 19 4 24 1 6 3 29 3 52 l2 42 72 3 c48 2 73 7 76 16 3 10 -12 13 -69 11 -53 -1 -73 2 -71 10 9 43 14 261 5 261 -6 0 -13 -39 -16 -87z",
  300: "M1610 4183 c-1 -46 -8 -154 -14 -203 -23 -189 -15 -223 39 -170 81 77 119 124 105 128 -7 3 -37 -20 -68 -52 -29 -31 -56 -56 -59 -56 -2 0 -2 28 1 63 15 152 19 314 7 321 -7 5 -11 -5 -11 -31z",
  400: "M2042 4163 c1 -27 -13 -181 -31 -323 -4 -36 -6 -71 -4 -77 11 -28 22 -10 28 42 4 30 10 55 14 55 3 0 21 -25 39 -55 36 -60 49 -72 63 -58 6 6 2 17 -9 29 -10 10 -21 26 -25 34 -4 8 -16 29 -27 45 -38 58 -42 77 -34 170 11 134 10 158 -4 162 -8 3 -12 -4 -10 -24z",
  500: "M2480 4110 c0 -69 -28 -349 -36 -362 -14 -22 19 -37 87 -37 61 0 69 2 69 19 0 10 -5 22 -11 25 -5 4 -30 34 -55 68 l-44 61 7 143 c4 105 3 143 -5 143 -8 0 -12 -21 -12 -60z m40 -307 c14 -20 31 -43 38 -50 11 -11 5 -13 -39 -13 l-52 0 7 38 c3 20 6 43 6 50 0 22 14 13 40 -25z",
  600: "M2890 4081 c0 -32 -7 -94 -16 -137 -15 -71 -15 -217 0 -232 10 -9 26 11 22 26 -12 35 -7 170 7 234 8 38 14 76 12 85 -2 10 -4 33 -4 51 -2 58 -21 34 -21 -27z M2996 3865 c-10 -27 -7 -173 4 -180 12 -7 12 -6 13 103 0 82 -5 107 -17 77z",
  700: "M3340 4037 c0 -41 -9 -106 -20 -148 -20 -76 -26 -184 -11 -207 5 -9 27 -12 71 -10 l64 3 7 35 c20 102 20 110 6 110 -10 0 -16 -17 -20 -50 -3 -28 -9 -55 -12 -60 -3 -6 -26 -10 -49 -10 -42 0 -44 2 -50 33 -6 33 3 98 24 167 13 45 13 210 0 210 -6 0 -10 -31 -10 -73z",
  800: "M3770 4042 c0 -27 -3 -77 -7 -112 -5 -50 -3 -62 7 -58 16 5 19 20 22 127 2 60 -1 85 -9 88 -9 3 -13 -10 -13 -45z M3763 3843 c-4 -10 -11 -21 -16 -24 -5 -4 -6 -13 -2 -20 5 -7 7 -41 6 -76 -2 -39 2 -63 8 -63 6 0 11 17 12 38 2 70 11 85 53 89 l38 4 -7 -71 c-13 -128 20 -65 39 75 0 6 -24 12 -54 15 -44 4 -54 8 -52 22 4 23 -17 33 -25 11z",
  900: "M4195 3948 c-12 -199 -14 -308 -4 -314 5 -3 41 -8 79 -10 l70 -5 0 80 c0 44 -4 82 -8 85 -4 2 -34 6 -65 8 l-58 3 7 100 c4 55 7 105 7 110 0 35 -4 55 -12 55 -5 0 -12 -51 -16 -112z m117 -201 c4 -7 8 -31 8 -54 l0 -43 -55 0 -55 0 0 61 0 61 48 -7 c26 -4 50 -12 54 -18z",

  // Thousands (1000-9000)
  1000: "M740 3145 c0 -5 -1 -48 -1 -95 -1 -47 -5 -107 -9 -135 -9 -49 -18 -124 -19 -156 -1 -13 -13 -15 -68 -15 -44 1 -67 -3 -70 -11 -3 -9 7 -12 34 -9 21 1 53 -1 72 -6 18 -5 37 -6 42 -1 19 19 46 376 31 413 -6 14 -11 21 -12 15z",
  2000: "M1168 3114 c-4 -4 -2 -16 4 -27 6 -13 8 -41 3 -76 -4 -31 -10 -78 -13 -106 l-7 -50 -57 3 c-31 2 -65 -1 -74 -6 -13 -7 1 -11 56 -17 l73 -7 -6 -57 c-3 -31 -7 -62 -8 -70 -2 -7 1 -15 8 -18 13 -5 20 36 29 157 3 47 9 103 14 125 13 57 12 118 -3 139 -7 9 -16 14 -19 10z",
  3000: "M1607 3083 c-3 -4 -8 -42 -11 -83 -3 -41 -10 -113 -16 -160 -5 -47 -7 -92 -4 -102 17 -53 -46 6 -96 92 -5 8 -12 12 -15 8 -11 -11 4 -45 38 -87 18 -22 39 -49 47 -60 8 -11 22 -22 30 -23 12 -2 16 17 21 107 4 61 12 152 18 204 7 56 8 98 2 104 -5 5 -11 5 -14 0z",
  4000: "M2032 3048 c1 -18 1 -79 0 -134 l-2 -101 -70 -74 c-38 -41 -69 -77 -70 -81 -1 -23 31 0 80 57 30 35 56 63 57 61 2 -1 -2 -29 -8 -60 -11 -59 -7 -92 10 -82 21 14 32 446 11 446 -5 0 -9 -15 -8 -32z",
  5000: "M2479 2993 c-1 -32 -2 -62 -3 -68 -1 -5 -6 -40 -10 -77 -5 -38 -12 -68 -16 -68 -4 0 -38 -29 -75 -64 -87 -85 -86 -100 12 -104 39 -1 74 1 76 6 3 4 8 55 12 112 4 58 11 121 16 140 5 19 9 65 9 102 0 84 -20 103 -21 21z m-25 -265 c-1 -13 -3 -38 -3 -55 l-1 -33 -55 0 c-30 0 -55 2 -55 4 0 8 100 106 108 106 5 0 8 -10 6 -22z",
  6000: "M2745 2728 c-5 -27 -3 -84 4 -141 1 -5 5 -6 11 -2 11 7 10 175 -2 175 -4 0 -10 -15 -13 -32z M2892 2898 c-6 -68 -14 -159 -17 -203 -3 -44 -8 -92 -11 -107 -4 -21 -2 -28 10 -28 11 0 16 9 16 28 0 15 7 112 15 217 15 211 5 285 -13 93z",
  7000: "M3332 2933 c-7 -23 -11 -45 -10 -50 1 -4 -4 -53 -10 -108 -7 -55 -14 -120 -15 -145 l-2 -45 -40 0 -40 0 -5 69 c-4 52 -8 66 -16 55 -11 -14 -13 -134 -2 -144 10 -10 92 -13 109 -4 12 6 18 31 23 101 4 51 11 123 17 160 6 36 9 86 7 110 l-3 43 -13 -42z",
  8000: "M3754 2823 l-9 -118 -58 0 c-70 -1 -73 -5 -79 -98 -3 -56 -2 -65 9 -54 8 7 15 31 17 53 2 21 4 45 5 52 1 8 19 12 55 12 l54 0 -5 -65 c-4 -52 -2 -65 10 -65 11 0 15 16 16 73 1 85 12 254 17 280 4 21 -5 47 -16 47 -4 0 -11 -53 -16 -117z",
  9000: "M4200 2898 c-1 -47 -11 -147 -19 -188 l-7 -35 -60 0 -59 0 -6 -50 c-3 -27 -6 -65 -5 -84 l1 -35 70 -11 c74 -13 90 -7 79 27 -2 9 2 89 11 177 18 189 19 231 5 231 -5 0 -10 -15 -10 -32z m-52 -258 c22 0 23 -3 20 -57 l-3 -58 -45 0 -45 0 -3 49 c-4 64 2 80 31 72 12 -3 32 -6 45 -6z",
};

function App() {
  const [inputValue, setInputValue] = useState('');
  const [number, setNumber] = useState(null);
  const [error, setError] = useState('');
  const svgRef = useRef(null);

  const decomposeNumber = (n) => {
    const components = [];
    if (Math.floor(n / 1000) > 0) components.push(Math.floor(n / 1000) * 1000);
    if (Math.floor((n % 1000) / 100) > 0) components.push(Math.floor((n % 1000) / 100) * 100);
    if (Math.floor((n % 100) / 10) > 0) components.push(Math.floor((n % 100) / 10) * 10);
    if (n % 10 > 0) components.push(n % 10);
    return components;
  };

  const getPathStartingPoint = (pathData) => {
    if (!pathData) return { x: 0, y: 0 };
    const match = pathData.match(/M\s*(-?\d+)\s*(-?\d+)/);
    return match ? { x: parseInt(match[1]), y: parseInt(match[2]) } : { x: 0, y: 0 };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const n = parseInt(inputValue, 10);
    if (isNaN(n) || n < 1 || n > 9999) {
      setError('Please enter a number between 1 and 9999');
      setNumber(null);
      return;
    }
    setNumber(n);
    setError('');
  };

  const downloadSVG = () => {
    if (!svgRef.current || !number) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgRef.current);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cistercian-${number}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const components = number !== null ? decomposeNumber(number) : [];
  const anchorX = 1000;
  const anchorY = 1000;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Cistercian Numerals</h1>
          <p className="text-slate-500 mt-2">Generate medieval monastic runes</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1 ml-1">Enter Number (1-9999)</label>
            <div className="flex gap-2">
              <input 
                type="number" 
                value={inputValue} 
                onChange={(e) => setInputValue(e.target.value)} 
                className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-lg"
                placeholder="e.g. 1992"
              />
              <button 
                type="submit" 
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-lg shadow-indigo-200"
              >
                Generate
              </button>
            </div>
          </div>
          {error && <p className="text-red-500 text-sm font-medium ml-1">✕ {error}</p>}
        </form>

        {number && (
          <div className="mt-10 flex flex-col items-center animate-in fade-in zoom-in duration-300">
            <div className="p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 relative group">
              <svg
                ref={svgRef}
                width="240" 
                height="240"
                viewBox="800 500 400 1000" 
                className="drop-shadow-sm"
              >
                <g transform="translate(0, 2000) scale(1, -1)" fill="currentColor" className="text-slate-900">
                  {components.map((comp) => {
                    const pathData = RUNES[comp];
                    if (!pathData) return null;
                    const start = getPathStartingPoint(pathData);
                    let translateX = anchorX - start.x;
                    let translateY = anchorY - start.y;
                    
                    if (comp >= 100 && comp <= 900) translateY -= 100;
                    if (comp >= 10 && comp <= 90) translateX -= 120;

                    return (
                      <path 
                        key={comp} 
                        d={pathData} 
                        transform={`translate(${translateX}, ${translateY})`} 
                      />
                    );
                  })}
                </g>
              </svg>
            </div>
            
            <div className="mt-6 text-center">
              <span className="text-slate-400 text-xs uppercase tracking-widest font-bold">Current Rune</span>
              <p className="text-4xl font-black text-slate-800">{number}</p>
            </div>

            <button 
              onClick={downloadSVG}
              className="mt-6 flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-800 transition-colors py-2 px-4 rounded-lg hover:bg-indigo-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12 a2 2 0 002-2v-1M7 10l5 5m0 0l5-5m-5 5V3" />
              </svg>
              Download SVG
            </button>
          </div>
        )}
      </div>
      
      <footer className="mt-8 text-slate-400 text-sm">
        Aligning stems for historical accuracy
      </footer>
    </div>
  );
}

export default App;