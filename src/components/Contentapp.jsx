import React from 'react'

export default function Contentapp() {
  return (
    <>
    <>
  <section className="mt-stack-lg px-container-padding max-w-7xl mx-auto">
    <div className="flex justify-between items-end mb-stack-md">
      <div>
        <h2 className="font-headline-lg text-white mb-2">Trending Now</h2>
        <p className="text-on-surface-variant font-body-md">
          Most played tracks across the globe
        </p>
      </div>
      <button className="text-primary hover:underline font-label-sm">
        VIEW ALL
      </button>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-gutter">
      {/* Song Card */}
      <div className="glass-panel p-4 rounded-2xl group cursor-pointer bloom-primary transition-all duration-300">
        <div className="relative aspect-square mb-4 overflow-hidden rounded-xl">
          <img
            alt="Song Cover"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            data-alt="Abstract vibrant album cover with ethereal purple swirling smoke and neon digital patterns on dark background"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoo7G8wQ11KCoya1_yMPZm7bQCGk2fz-Nt0DrCnaXN4iHxZHcoU8VfPSmsfw_L3MTBy1RaGtdxRSi-hQ8l1xTcgPOEl7sdUA36tDDMdNJcyDxx99VXF9WzQXdWHQfCA1TvE_eCv9PqA8TLZWpx88RllkE4rpaRH5d7GnzrfvGLrN4k0Kbfz6TWNcuxM-O3DbpZffrvFn_M9c8d6D1HjXqiMCtKCnj-DD0BfOWPuZ4d_BsWFREhK_P5oG1kWW4GYP17P2lztfNSW4w"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
            <span
              className="material-symbols-outlined text-white text-5xl"
              data-weight="fill"
            >
              play_circle
            </span>
          </div>
        </div>
        <h3 className="font-headline-md text-white truncate">Heeriye</h3>
        <p className="text-on-surface-variant font-body-md truncate">
          Arijit Singh, Jasleen Royal
        </p>
      </div>
      {/* Repeat Song Cards */}
      <div className="glass-panel p-4 rounded-2xl group cursor-pointer bloom-primary transition-all duration-300">
        <div className="relative aspect-square mb-4 overflow-hidden rounded-xl">
          <img
            alt="Song Cover"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            data-alt="Cinematic macro shot of glowing glass spheres with neon pink lighting and bokeh background effects"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqiysuvqO9MxHmSN9ieN6F1DjfrkMHgGpK7nRg6R96dE-Yz5RWdvuuFWqokiCOwRcDG1K_LUWVlRxrrj6GL7AqcIQraKpB_6ww4IzPP5pj88E_xwrCWtcwjvwiJTC5z_PoZ3AUY_Jz8ZNIFTkvzfTJvqw3RL_X46dM7ZT1NRqTX1kdFrgmUpQPLZ0iCw1hymmbbA8b-dXraCeeSFCdg9bQ7EQR7xSqsBErSSXqkRVcql-U-DFPNBEH3WTaFSQoWLw6EBv_b_gC8cU"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
            <span
              className="material-symbols-outlined text-white text-5xl"
              data-weight="fill"
            >
              play_circle
            </span>
          </div>
        </div>
        <h3 className="font-headline-md text-white truncate">Tum Kya Mile</h3>
        <p className="text-on-surface-variant font-body-md truncate">
          Shreya Ghoshal, Arijit Singh
        </p>
      </div>
      <div className="glass-panel p-4 rounded-2xl group cursor-pointer bloom-primary transition-all duration-300">
        <div className="relative aspect-square mb-4 overflow-hidden rounded-xl">
          <img
            alt="Song Cover"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            data-alt="Minimalist geometric shapes floating in a dark void illuminated by electric blue laser light beams"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUcEkSI9ygLbEHt4BDhsr7a-RSDbQ2iNxuRcG5PiCpTx_QxdwGCkqkfjbxb2oTYUmgr2Y97yjhVdbFg5j4PXAi_D4kV6FllOBV10pT9lMJPfrwrjlKMon9iQvpi8ZXd39psZ5_A8qlkQwbi2B47FtkuSlv0xymvicvHnsxm_v3VCm8f-M_aJnmya_LK_4gJ89x3M7ebmZBGyUBaw78V2ua8L7Ru5_4i_iWtMjQa2XTGSHCUEpJqX9PHXygWS68Q4-fTJitMA2VclE"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
            <span
              className="material-symbols-outlined text-white text-5xl"
              data-weight="fill"
            >
              play_circle
            </span>
          </div>
        </div>
        <h3 className="font-headline-md text-white truncate">Satranga</h3>
        <p className="text-on-surface-variant font-body-md truncate">
          Arijit Singh
        </p>
      </div>
      <div className="glass-panel p-4 rounded-2xl group cursor-pointer bloom-primary transition-all duration-300">
        <div className="relative aspect-square mb-4 overflow-hidden rounded-xl">
          <img
            alt="Song Cover"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            data-alt="Atmospheric shot of a studio microphone in silhouette against a neon magenta and violet studio light"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ68oZZn4qKHTTLel1Rbbx_h9ESFrlni4m7ULYNw6vUHIWZOjO10JCfPgcoVZwPaGdjz_0_m8NFzhhhJ3eo0IB5qAjVwQX5YboelFkQIDmkOkZJDU29fkwkYswSL0siSnKUboyAxC1Mo8tRC0rq2hPULCvBbiEfOzN20bK0kmNgbshPfr0i_IdYNzsjLeX4QLwRUirgxO0Azx-SwYMLIfMaiB13mZXk13D8bwlS6BjrlJWYB_XzubdYnIx5ev3xSKJwx_ondhEvGE"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
            <span
              className="material-symbols-outlined text-white text-5xl"
              data-weight="fill"
            >
              play_circle
            </span>
          </div>
        </div>
        <h3 className="font-headline-md text-white truncate">Chaleya</h3>
        <p className="text-on-surface-variant font-body-md truncate">
          Anirudh Ravichander
        </p>
      </div>
      <div className="glass-panel p-4 rounded-2xl group cursor-pointer bloom-primary transition-all duration-300">
        <div className="relative aspect-square mb-4 overflow-hidden rounded-xl">
          <img
            alt="Song Cover"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            data-alt="Artistic blurred view of city lights at night with a dreamy deep blue and fuchsia color palette"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYQUMI7kVOIKmOxbnMkrxcmTLiMBdP7enMhX_hpm6ygUb7EDPrgwIk20WdK4d3HOqeuuygQUTMbCbBUSwbjHb2miynkV3FmK0kH2AakGAA5aRpS5O6hoaFSC-CNp_srcdM0hPt0hmI1MY40d8rFLrf0enUSopj071KMEy1dL58CSDQuc26RxDngMuGH92E9v664ASle499rpta26M9oxuWL8Cb1dPinuOyT1U0t66W6b0u-t_NGztJoVl5XwnJoKrTItYGt6aCML8"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
            <span
              className="material-symbols-outlined text-white text-5xl"
              data-weight="fill"
            >
              play_circle
            </span>
          </div>
        </div>
        <h3 className="font-headline-md text-white truncate">O Maahi</h3>
        <p className="text-on-surface-variant font-body-md truncate">
          Pritam, Arijit Singh
        </p>
      </div>
    </div>
  </section>
  {/* Top Artists */}
  <section className="mt-stack-lg px-container-padding max-w-7xl mx-auto">
    <h2 className="font-headline-lg text-white mb-stack-md">Top Artists</h2>
    <div className="flex gap-10 overflow-x-auto pb-6 no-scrollbar">
      {/* Artist Circle */}
      <div className="flex flex-col items-center flex-shrink-0 group cursor-pointer">
        <div className="w-40 h-40 rounded-full border-2 border-transparent group-hover:border-primary-container p-1 transition-all duration-500">
          <img
            alt="Shreya Ghoshal"
            className="w-full h-full object-cover rounded-full"
            data-alt="Professional studio headshot of a beautiful Indian woman singer with elegant lighting and soft background"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVyw6QRezbfMeRzibX2pexxKZ-zzS70RMHdtCV8spbWPQ3ljMUqe5H4GT3CQDSum4luCQqPG7DLcy6vot5TxmPpYLj6B0pYW8qlBbjQk23RzHroNL6Pkx36wK_7Qez7kZV_MxuEQ38PVu3cX6X4nBAnFFTYyBG6QDnkeWhyg33fbkrVo-dXV_IVqXzxgHHVM80NuFjljtrMl6ZgvdV4EnuIeLMM9vJP_z738wtLxJTCzFu_gMm8G38852-3Ma1Qj9kUBjTR99nDZ4"
          />
        </div>
        <span className="mt-4 font-headline-md text-white group-hover:text-primary-container transition-colors">
          Shreya Ghoshal
        </span>
      </div>
      <div className="flex flex-col items-center flex-shrink-0 group cursor-pointer">
        <div className="w-40 h-40 rounded-full border-2 border-transparent group-hover:border-primary-container p-1 transition-all duration-500">
          <img
            alt="Arijit Singh"
            className="w-full h-full object-cover rounded-full"
            data-alt="Portrait of a male singer with a beard, wearing casual musician attire under dramatic blue stage lighting"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDvJJb8AC20l0Rj4FI3cF6_f7yt81QxVkla9jM0MbDMxvhaSN7ajI8OvFKxlfHwXWeeJZtWd9xDotxjolXedYbzSh4vHh4V4oCRQhB6C7EetCb4lzARU3RpEqO_ciDwInnJBZ7RV7TA7wA6AUxOLx0_oDawN3bnJhzPcvJLSotpbeW3EsmYdNUqEaPlex81ZsIJ4UzS_vp8o2ZeUgQDucyL9qyR4ZJ5QU7J_t9YtrZpcFoFkLmUpVHyRxwPXgHpJ-_leSFcnfU4OQ"
          />
        </div>
        <span className="mt-4 font-headline-md text-white group-hover:text-primary-container transition-colors">
          Arijit Singh
        </span>
      </div>
      <div className="flex flex-col items-center flex-shrink-0 group cursor-pointer">
        <div className="w-40 h-40 rounded-full border-2 border-transparent group-hover:border-primary-container p-1 transition-all duration-500">
          <img
            alt="Sonu Nigam"
            className="w-full h-full object-cover rounded-full"
            data-alt="Expressive portrait of a charismatic Indian male performer with stage makeup and vibrant purple backlighting"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAu6bd7ibpam38XC9t8ZC4qORIGbaB1b9jkCJXnTOwBYuN9IP2TeG1TRFlo4xpSmb-ybBpcAdXPRrmfb0dNZ_zyLz6YagowB3yr75dJgyB5BjHQIICBQr4i0DXb9NEFKIAP4BUGx4vTRhtyv6usYUDvGkcSP5pa_WODmV9cQcdi-FhYSbVBcdjJJ9vx_W2DbpHbhXC2isOs_l2awA3aB1VsbBSYhVf92oFYvotQMKYNuCWL4q6CaXQhZeq-OwJCT3ea3w1dpBIDiGE"
          />
        </div>
        <span className="mt-4 font-headline-md text-white group-hover:text-primary-container transition-colors">
          Sonu Nigam
        </span>
      </div>
      <div className="flex flex-col items-center flex-shrink-0 group cursor-pointer">
        <div className="w-40 h-40 rounded-full border-2 border-transparent group-hover:border-primary-container p-1 transition-all duration-500">
          <img
            alt="Sunidhi Chauhan"
            className="w-full h-full object-cover rounded-full"
            data-alt="Glamorous portrait of a woman singer with powerful expression and stylish clothing in a cinematic studio setting"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAx1uaJm6vGViVZKqcMfyoFonw5Ccb3Z5SUVrBUayz4flSnbOKGlMQ2ML_BmNa_lw_zBJkApnvXYPaPdwmjtM8X0GB-V04WDFPFcwoR5gPHaOZUQNTk2Ja6DRVu8X8J2_ArTqsl0Lvq388hKQyH0wSwklLA339cXGhFnqG2SkPkT_rOXt5O8RmQMAHsTJGFT5v63e3sTLVA4dqVVpwk4GF7qekeynP90ERBcAx4uSogLslHUJkQ5MBEnGbIbvjx1SIQTra2VDfhdes"
          />
        </div>
        <span className="mt-4 font-headline-md text-white group-hover:text-primary-container transition-colors">
          Sunidhi Chauhan
        </span>
      </div>
      <div className="flex flex-col items-center flex-shrink-0 group cursor-pointer">
        <div className="w-40 h-40 rounded-full border-2 border-transparent group-hover:border-primary-container p-1 transition-all duration-500">
          <img
            alt="AR Rahman"
            className="w-full h-full object-cover rounded-full"
            data-alt="Distinguished portrait of a legendary music composer sitting at a piano with soft golden ambient light"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVH4cocvdX6BtWhepRybpLbCyiWiems6OBLg2OZSUL9Y_vBZ00CIS6VEsw5Q0JUqsqcm7qP7tedrcPiIupFe51ULeOv7Mcey4pHdYrA2N5KolnsRVmE7G0bbp5z7ilMcfLoqc0L6mk2j6q00EtZU7f09OgBX5tg8mzL5H-FsxmBWHv3EZCFlIQ7y4d5-bYs4k5Hv2JSOvA2PYHplL3mwBxyoYQF9KT2vdfOoiB52apblZ0-M7Tzdm6cgpb9OxlJU7HUvof6nnvVP4"
          />
        </div>
        <span className="mt-4 font-headline-md text-white group-hover:text-primary-container transition-colors">
          AR Rahman
        </span>
      </div>
      <div className="flex flex-col items-center flex-shrink-0 group cursor-pointer">
        <div className="w-40 h-40 rounded-full border-2 border-transparent group-hover:border-primary-container p-1 transition-all duration-500">
          <img
            alt="Sid Sriram"
            className="w-full h-full object-cover rounded-full"
            data-alt="Close-up of a soulful male vocalist singing with eyes closed under electric cyan stage lights"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbBvkGtkOOrDLBxqOiT9f2HYeeqd7UWPB0IStYxbnXhR89U0T74QEu5zR58hNDjh1zY7ZXtvl477SP3qdyEczrGBT65G4Zgqq8NtglIwVxU_gf6Zl7eNz6Ur5Qpn5UrOctUjV2X-qRyVzW4EeouwehP0zck3SkbXEryYohiGZVihAtWmnA5TCx-3stIjI2DepqRuR34lsHBvZc18oHjcgFcM6IWVj06GTNBBJ60klpZjhQiJypYEtQAdbhq-ngAQdErLNRf61nb8I"
          />
        </div>
        <span className="mt-4 font-headline-md text-white group-hover:text-primary-container transition-colors">
          Sid Sriram
        </span>
      </div>
    </div>
  </section>
</>
<>
  <section className="mt-stack-lg px-container-padding max-w-7xl mx-auto">
    <h2 className="font-headline-lg text-white mb-stack-md">
      Explore Your Mood
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[600px]">
      <div className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group cursor-pointer">
        <img
          alt="Romantic"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          data-alt="Close up of two people holding hands in a sunlit field with warm bokeh and romantic soft focus"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQhowabmT1sKpoGsckk-dcYizsczqbVUy-BwDkD5PPSH6swZDkPAJxcP8hDcs5q-wWjy6TrbSeGp74XTBk85T-LBidUndc1NaVXSntPcfN0JHSJyNb7RZ5lHzvAnQ3oJ1jodNYKxrhdivsI2SM2mFBb44xFSbpHujXg3Pl7SHyjt1N-M0HSgz32LceBWqEx6OuMuOM8xzWwYbcdu8MukY4fzWYalQXe40Jx0SIMLyCvdEWBVrCLgrP-i-njO2Dqia_ocwMNRLe2VY"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 to-transparent" />
        <div className="absolute bottom-8 left-8">
          <h3 className="font-display-xl text-white">Romantic</h3>
          <p className="text-white/80 font-body-lg">
            Soulful melodies for your heart
          </p>
        </div>
      </div>
      <div className="md:col-span-2 relative rounded-3xl overflow-hidden group cursor-pointer">
        <img
          alt="Party"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          data-alt="Energetic crowd at a music festival with colorful laser lights and confetti in the air"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqJSrqHfHzIlzm_OS-qxOI7cgf0ZqsNM8Y732Gt26pp-TEXRvTLL4J05bR-DV1mJ8wf0Pi17-W65GwH9Bwvp1IQY6wkoG7YmDMtKFxjtIzm4I-EPG2GgHg6RtBVCr_Zkf2jI1Vf8qOwR-xq2g7FRDQwLfgFXzJmI_f16SmT9xPfoQigVgvCLjO4Tub2znONcn_ToKJ17BSO2LA9y6DO0a42-N_IRATCUM7eH942C4upZVzV0KSNVNrGCeoBM6qu1jx0v4G7xAYbOw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <h3 className="font-headline-lg text-white">Party Hits</h3>
          <p className="text-white/80 font-body-md">
            Bass boosted and high energy
          </p>
        </div>
      </div>
      <div className="relative rounded-3xl overflow-hidden group cursor-pointer">
        <img
          alt="Sad"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          data-alt="Moody image of rain drops on a window with blurry city lights at dusk"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhUooTKgv-VL1iOO93jFLlxMKmKuFqzn9CBvEDLWkM4_f7S7mbQ1Kn3T0LZORW-GppPBpiWj126-vJGOdZkVnQPgYyxkGZ2yWcdVONreOVnNxjKKzKBZWwEFCyETmJqO67zHgkvC-0NhOGRYxwXIOkZPu_HgD4pWC04lvBSprEmZZKaZC0OodZEBNAqZGoOk7TLSVRmzXPhD64Nysa5BJZ_vRlZF_SP6EmtGlpISxJNh8zxrzK10DBf-j-6GceGBBRvlFMHjsC0GA"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <h3 className="font-headline-md text-white">Broken Soul</h3>
        </div>
      </div>
      <div className="relative rounded-3xl overflow-hidden group cursor-pointer">
        <img
          alt="Happy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          data-alt="Cheerful abstract art with bright yellow and orange splashes of color"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXudwmLkeV2C57dC6GQtnZgmgStONuNswSOkwveLSf3beQ2KaCU-EK769GauM295JAZ8ODtSVO_mB85brKSOwf1ROft3OosHduVgm0as0qgRothEW1VKUTbzHe7O3EFD6wtWpzsT04Yx3OZ6ZwYgMNsuXOFbK3T9Eb2zCsykhlAFSJKrtuFftU3CplSz19dlaqI1RVu1Irj-3Z9hyNe_YaU2VmNiEaDuYXARHLdMBCs7T7eUx50Gv2XhpNyetW3mIol0enFkZPu_s"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/80 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <h3 className="font-headline-md text-white">Feel Good</h3>
        </div>
      </div>
    </div>
  </section>
  {/* Featured Albums Carousel Feel */}
  <section className="mt-stack-lg px-container-padding max-w-7xl mx-auto overflow-hidden">
    <h2 className="font-headline-lg text-white mb-stack-md">Featured Albums</h2>
    <div className="flex gap-8 py-4 px-2">
      <div className="w-[300px] flex-shrink-0 glass-panel p-2 rounded-3xl transform hover:-translate-y-4 hover:rotate-2 transition-all duration-500">
        <img
          alt="Album 1"
          className="w-full aspect-square object-cover rounded-2xl mb-4"
          data-alt="Vivid 3D render of a futuristic music album cover with iridescent textures and chrome accents"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB97n9eDQ3HrrNmUd0efRWVWblxqNzNjS8PKwml4rBulWYypbdKM1P3sGfqa4_JpbPQehWSBFuvcGRzjpEghQklliF5A6ocBy1mDGqlpC-uVMHMG6zc33tHNJe5naXEn2vgso-8CpLqNSDkxYPV0awhDLEluwfNRGGtZxomq97HJOx1ehHK4aJtGx445U0qCPEXyIG3U5gjzqRugOVEEKi0-f0pmvTrMIG23pTLMdoAS6CyazIkWsJLREkoW8XzVxgzecBw34p8krU"
        />
        <div className="px-2 pb-2">
          <h4 className="text-white font-headline-md">Animal</h4>
          <p className="text-on-surface-variant font-body-md">
            Manan Bhardwaj, Vishal Mishra
          </p>
        </div>
      </div>
      <div className="w-[300px] flex-shrink-0 glass-panel p-2 rounded-3xl transform hover:-translate-y-4 hover:-rotate-2 transition-all duration-500">
        <img
          alt="Album 2"
          className="w-full aspect-square object-cover rounded-2xl mb-4"
          data-alt="Minimalist album art featuring a floating glass geometric structure with neon pink core and dark background"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUZjkxaFWQyeRi6V_UvfWCqzVK1lsE4tRqnEVv6v-JF9hZIs21ZBxNEUT0Jk-zYDM8PzSFPTNvKFBscmBxmGswP7VbaCYXhznWcX7G-1s2nIPGZsWIC2F45phWpBYRvwy4ZD_fLG-r4PuvCt074k3RIyuiDvAtu-7K5eYG7c2yfeD0eafmDbAIw8vxcgypQATeXRUKPtlHnkwi4dJpG7E-idr5OzUHjVv6GT-wa_fpcS6vY0ofV_UQpQORZKWH4dDm-nZxIeKcNdQ"
        />
        <div className="px-2 pb-2">
          <h4 className="text-white font-headline-md">Rocky Aur Rani</h4>
          <p className="text-on-surface-variant font-body-md">Pritam</p>
        </div>
      </div>
      <div className="w-[300px] flex-shrink-0 glass-panel p-2 rounded-3xl transform hover:-translate-y-4 hover:rotate-1 transition-all duration-500">
        <img
          alt="Album 3"
          className="w-full aspect-square object-cover rounded-2xl mb-4"
          data-alt="Surreal digital artwork of a cosmic ocean with neon purple waves under a giant glowing moon"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfoj1rZ1aSF-ZNr3p1JlKO4W84TCNYmYVdZ-RGJx1WAMBmYbI2oK5KoM7NzqjnLLFj9nWAPG4WtqQXQ8lCBpim5iR4ydSIEMES1YpE8IjN2Q96mm9yqyMeCyWezUVfqejOA3v5ZwIwWEXUlLfaTuGoR4oKB6i1drD1YCJS6Yl614PlcpRY3R_r1Hh4LS5tz2cUYNDnFZ-krxuR8B1r7R5HTjCJw9OAQ1FbjlpsuJH1KXiN6Fgy3vQ3OlVUrT22xF_HPpQTIcz57cs"
        />
        <div className="px-2 pb-2">
          <h4 className="text-white font-headline-md">Brahmāstra</h4>
          <p className="text-on-surface-variant font-body-md">
            Pritam, Arijit Singh
          </p>
        </div>
      </div>
    </div>
  </section>
</>

    </>
  )
}


