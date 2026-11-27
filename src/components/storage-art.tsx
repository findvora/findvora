export function StorageArt({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 380"
      className={compact ? "storage-art compact" : "storage-art"}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path fill="#203e40" d="M35 291V64q0-31 31-31h418q34 0 34 34v224z" />
      <path fill="#284a49" d="M72 76h416v184H72z" />
      <path
        stroke="#42645a"
        strokeWidth="2"
        d="M72 121h416M72 169h416M72 217h416M141 76v184m70-184v184m70-184v184m70-184v184m70-184v184"
      />
      <path fill="#172f32" d="M10 336h540v15H10z" />
      <path fill="#b88e61" d="M79 171h404v163H79z" />
      <path fill="#cba579" d="M94 183h184v142H94zm193 0h180v142H287z" />
      <path fill="#413a2b" d="M107 195h157v115H107zm193 0h154v115H300z" />
      <path fill="#f1dfbd" d="M67 158h428v17H67z" />
      <path fill="#b3946d" d="M103 264h164v8H103zm194 10h159v8H297z" />
      <path
        fill="#81a785"
        d="M112 233h59l-4 31h-51zm65-11h73l-4 42h-65zm133 55h57l-5 28h-48z"
      />
      <path stroke="#d5e1ae" strokeWidth="3" d="M125 241h30m38-9h41m87 52h30" />
      <path fill="#e6c484" d="M115 285h60l-5 21h-51zm64 0h72l-4 21h-64z" />
      <path
        stroke="#eadbaf"
        strokeWidth="7"
        fill="none"
        d="M325 179v51q0 14 15 14h25q12 0 12-12v-13h49"
      />
      <path fill="#9fcb9e" d="M385 263a21 21 0 0 1 42 0zm-18 7h76v5h-76z" />
      <path fill="#e8d3aa" d="M102 114h52l-6 44h-39z" />
      <path
        stroke="#a9d39a"
        strokeWidth="3"
        fill="none"
        d="M127 115q5-25-10-38m11 29q8-22 27-31m-26 21q-2-22 8-35"
      />
      <path
        fill="#aad396"
        d="M117 81q-13 2-19-11 14-4 19 11m20-16q1-14 14-17 3 11-14 17m14 13q7-13 20-9-2 12-20 9"
      />
      <path fill="#dae3c3" d="M402 122h40l-4 36h-32zm6-8h28v8h-28z" />
      <path
        stroke="#e4cfa3"
        strokeWidth="5"
        fill="none"
        d="M211 159h103m-51-1v-30q0-15 15-15 12 0 12 12"
      />
      <path
        stroke="#98c49a"
        strokeWidth="2"
        fill="none"
        d="M48 202v100m-5-95 5-5 5 5m-10 90 5 5 5-5m54 61h344m-339-5-5 5 5 5m334-10 5 5-5 5"
      />
      <circle cx="470" cy="70" r="9" fill="#e0bf80" />
      <path
        stroke="#e0bf80"
        strokeWidth="2"
        d="M470 51v7m0 24v7m-19-19h7m24 0h7"
      />
    </svg>
  );
}
