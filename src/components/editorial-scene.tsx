import Image from "next/image";

export type Scene =
  | "home"
  | "organization"
  | "kitchen"
  | "small-space"
  | "under-sink"
  | "plumbing"
  | "apartment";
type SceneImage = { src: string; alt: string; width: number; height: number };
function media(
  file: string,
  alt: string,
  width = 1200,
  height = 900,
): SceneImage {
  return { src: `/media/${file}.webp`, alt, width, height };
}
export const approvedSceneImages: Partial<Record<Scene, SceneImage>> = {
  home: media(
    "editorial-home",
    "Sunlit kitchen with open under-sink cabinets and storage on both sides of the drain",
    1800,
    1350,
  ),
  organization: media(
    "editorial-home-organization",
    "Open sink cabinet with baskets and shelves arranged around a drain pipe",
  ),
  kitchen: media(
    "editorial-kitchen-solutions",
    "Open pantry shelves with labeled jars and woven baskets",
  ),
  "small-space": media(
    "editorial-small-space",
    "Compact kitchen with open shelves and a clear work surface",
  ),
  "under-sink": media(
    "guide-under-sink",
    "Cleaning supplies and towels grouped on shelves on either side of a sink drain",
  ),
  plumbing: media(
    "guide-plumbing",
    "Exposed sink trap between two removable storage racks",
  ),
  apartment: media(
    "guide-apartment",
    "Small apartment kitchen with open shelves and a freestanding storage cart",
  ),
};

export function EditorialScene({
  scene,
  priority = false,
}: {
  scene: Scene;
  priority?: boolean;
}) {
  const image = approvedSceneImages[scene];
  return (
    <div className={`editorial-scene scene-${scene}`}>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          preload={priority}
          loading={priority ? undefined : "lazy"}
          sizes="(max-width: 700px) 100vw, 55vw"
        />
      ) : (
        <svg viewBox="0 0 640 440" aria-hidden="true">
          <path fill="var(--scene-wall,#e9e0d2)" d="M0 0h640v440H0z" />
          <path fill="#f3eadb" d="M0 344h640v96H0z" />
          {scene === "home" || scene === "apartment" ? (
            <>
              <path fill="#faf5e8" d="M83 64h209v200H83z" />
              <path fill="#d0dbca" d="M95 77h185v174H95z" />
              <path
                stroke="#faf5e8"
                strokeWidth="8"
                d="M187 77v174M95 167h185"
              />
              <path fill="#a8b5a2" d="M76 273h436v113H76z" />
              <path fill="#e5c4a1" d="M62 261h464v16H62z" />
              <path
                stroke="#60775d"
                strokeWidth="2"
                d="M169 278v104m118-104v104m118-104v104"
              />
              <path
                stroke="#365c48"
                strokeWidth="4"
                strokeLinecap="round"
                d="M106 299h22m75 0h22m95 0h22m95 0h22"
              />
              {scene === "home" ? (
                <>
                  <path fill="#9e7157" d="M371 226h65l-7 35h-51z" />
                  <path
                    fill="#60775d"
                    d="M401 225q-42-43-14-67 13 14 16 35 13-46 37-39 7 31-39 71"
                  />
                </>
              ) : (
                <>
                  <path fill="#ad8063" d="M354 218h51v43h-51z" />
                  <path fill="#cab089" d="M419 235h67v26h-67z" />
                  <path
                    stroke="#fff1d9"
                    strokeWidth="4"
                    d="M430 243h44m-44 8h44"
                  />
                </>
              )}
            </>
          ) : scene === "under-sink" || scene === "plumbing" ? (
            <>
              <path fill="#b49273" d="M113 107h414v289H113z" />
              <path fill="#f3e4ce" d="M128 127h384v241H128z" />
              <path fill="#cbb290" d="M90 95h460v19H90z" />
              <path
                fill="none"
                stroke="#657865"
                strokeWidth="16"
                d={
                  scene === "plumbing"
                    ? "M317 96v111q0 46 44 46h53q37 0 37-36v-29h57"
                    : "M326 102v83q0 31 32 31h32q30 0 30-30v-22h83"
                }
              />
              <path
                fill="#a8b5a2"
                d="M146 276h132l-12 73H158zm153 14h125l-11 59H310z"
              />
              {scene === "under-sink" && (
                <path fill="#8c5d45" d="M178 226h27v50h-27zm37 16h28v34h-28z" />
              )}
              {scene === "plumbing" && (
                <path
                  fill="none"
                  stroke="#926a4c"
                  strokeDasharray="6 5"
                  strokeWidth="2"
                  d="M119 268h410M291 125v247"
                />
              )}
            </>
          ) : scene === "small-space" ? (
            <>
              <path fill="#a8b5a2" d="M109 254h420v121H109z" />
              <path fill="#c5a487" d="M98 244h442v17H98z" />
              <path
                stroke="#627d65"
                strokeWidth="3"
                d="M249 263v110m140-110v110"
              />
              <path
                stroke="#987a5f"
                strokeWidth="12"
                d="M129 120h256m-256 78h256"
              />
              <path
                fill="#e5bf9e"
                d="M151 142h116v50H151zM280 143h78v49h-78z"
              />
              <path fill="#f8eedc" d="M175 73h63v42h-63zm85 14h80v28h-80z" />
            </>
          ) : (
            <>
              <path
                stroke="#987a5f"
                strokeWidth="14"
                d="M102 138h436M102 243h436M102 346h436"
              />
              {scene === "kitchen" ? (
                <>
                  <path
                    fill="#a8b5a2"
                    d="M147 60h55v71h-55zm77 15h57v56h-57zm79-26h67v82h-67z"
                  />
                  <path fill="#ba8e69" d="M349 188h148v48H349z" />
                  <path fill="#f7eee0" d="M137 221a64 36 0 0 1 128 0v15H137z" />
                  <path
                    fill="#9e7157"
                    d="M155 294h95v45h-95zm120 0h91v45h-91zm116 0h88v45h-88z"
                  />
                </>
              ) : (
                <>
                  <path fill="#a8b5a2" d="M154 88h189l-9 43H163z" />
                  <path fill="#f9eee0" d="M396 76h71v55h-71z" />
                  <path
                    fill="#84775f"
                    d="M160 191h105l-6 45h-91zm137 0h104l-6 45h-91z"
                  />
                  <path fill="#a8b5a2" d="M159 280h194l-7 59H167z" />
                  <path fill="#ba8e69" d="M386 289h86l-7 50h-72z" />
                  {scene === "organization" && (
                    <path
                      stroke="#f7edde"
                      strokeWidth="3"
                      d="M180 209h57m79 0h57m-142 90h55"
                    />
                  )}
                </>
              )}
            </>
          )}
        </svg>
      )}
    </div>
  );
}
export const guideScenes: Partial<Record<string, Scene>> = {
  "under-sink-organization": "under-sink",
  "organize-under-sink-around-pipes": "plumbing",
  "small-apartment-kitchen-organization": "apartment",
};
