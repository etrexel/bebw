// --------------------------------------------------------------------------
  // 3. AUTO-PLAY MUSIC PLAYER
  // --------------------------------------------------------------------------
  music: {
    // Attempt to autoplay immediately when the page loads.
    // Note: If the browser blocks unmuted autoplay before the first click,
    // an authentic 2007 "Click Anywhere to Blast Profile Song" trigger activates
    // on the user's very first mouse click or keypress!
    autoPlay: true,
    defaultVolume: 0.25,
    loopPlaylist: true,

    // Add your own .mp3, .wav, or .ogg files to `assets/audio/` and list them here!
    tracks: [
      {
        title: "Unplugged Controller (Gbox Edition)",
        artist: "Late Night Banter",
        src: "assets/audio/gbox-lofi.mp3",
        plays: "420,069"
      },
      {
        title: "Crawling in My Skin [8-Bit Chiptune Mix]",
        artist: "Linkin Park (Silvermoon 8-Bit Tribute)",
        src: "assets/audio/crawling-8bit.wav",
        plays: "1,337,420"
      },
      {
        title: "Crying in the Sunwell (Ft. DJ Mana Tap)",
        artist: "Blood Elf Bath Water",
        src: "assets/audio/silvermoon-emo-2007.wav",
        plays: "694,208"
      },
      {
        title: "Soaking in Eversong Tears [8-Bit Remix]",
        artist: "xX_SilvermoonSceneKid_Xx",
        src: "assets/audio/eversong-nights.wav",
        plays: "133,799"
      }
    ]
  },