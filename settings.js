/* My Moto Log - THIS FAMILY'S SETTINGS.
   Everything that changes from one family's copy to the next is in this file (the icon label is in manifest.webmanifest).
   The other files are the same for every family, so a fix lands for all of them.
   The only person's name in the app's files is the title's first name below. */
(function (root) {
  root.MML_SETTINGS = {
    family: 'hcm',

    /* the title on the home page: "<name>'s Moto Log", shown from the first open with nothing to type.
       A name typed on a phone (tap the title) is kept on that phone and wins over this one. */
    name: 'Hayden',
    /* the landing page: the letters, drawn as flat black shapes (lettering B, drawn to match this family's own picture) */
    letters: 'HCM',
    mark: '<svg class="mark" viewBox="0 0 300 100" role="img" aria-label="HCM"><path fill="#0b0b0b" fill-rule="evenodd" d="M9.6 0L33.6 0L33.6 38.5L66.4 38.5L66.4 0L89.6 0L89.6 100L66.4 100L66.4 60L33.6 60L33.6 100L9.6 100ZM181.9 26C176.56 9.35 160.03 0 142.6 0C115.8 0 96.2 23.37 96.2 49.5C96.2 75.29 115.66 100 142.6 100C159.95 100 176.67 90.7 182 74L162.3 66.3C158.17 73.04 152.05 78.6 143.6 78.6C128.02 78.6 119.4 63.93 119.4 49.5C119.4 35.58 127.89 21.6 142.9 21.6C151.01 21.6 158.57 26 161.7 33.8ZM187.6 0L210.6 0L238.9 47.8L265.8 0L290.4 0L247.8 78.7L231.3 78.7L210.6 45.6L210.6 100L187.6 100ZM290.4 22.4L290.4 100L266.5 100L266.5 63.4Z"/></svg>',

    /* where this copy keeps things on the phone. Every family's copy has its own names,
       so two copies on the same web address never see, change or clear each other's log or files.
       Once a copy is in use, its names must never change, or its log would be left behind. */
    storageKey: 'hcmMotoLog.v1',
    cachePrefix: 'hcm-moto-log-',
    /* backup files: the file name starts with backupName. This copy takes only backups marked as its own. */
    backupName: 'hcm-moto-log-backup',
    takesUnmarkedBackups: false,
    /* photos: this copy's own photo store on the phone. No other copy uses this name, and it never changes once in use. */
    photoStore: 'hcm-moto-log-photos',

    /* THE BIKES. More than one bike shows the pill at the top right of the log page.
       Each bike keeps its own hours, next due, history, own intervals and own reminders.
       id:   the bike's name inside the saved log. Once in use it must never change.
       pill: what the pill shows, and how saved messages name the bike ("Saved to the 65.").
       bike: the bike line a new log starts with (each phone can edit its own).
       maker: as used in "{maker}'s manual" and "{maker}'s checklist". */
    bikes: [
      {
        id: '85', pill: '85',
        bike: '2022 KTM 85 SX, small wheel',
        maker: 'KTM',
        /* Source: KTM Owner's Manual 2022, 85 SX, Art. no. 3214408en (02/2022),
           chapter 9 "Service schedule", printed pages 31-32. One schedule for both wheel sizes.
           This bike: 85 SX 17/14, small wheel, model code F6001V8.
           The same schedule, character for character, as in the TKM and KPM copies.
           every: the smallest hour column with a periodic mark for that item.
           race:  the item also carries the manual's "after every race" mark.
           shop:  the manual's wrench symbol = have an authorized workshop do it.
           page:  printed page in the manual.
           Left out on purpose: one-time first checks, the dealer-only "KTM Dealer.net" entry. */
        schedule: {
    source: "KTM owner's manual 2022 85 SX, Art. no. 3214408en (02/2022), pages 31-32",
    services: [
      { id: "10", hours: 10, name: "10-hour service", covers: ["10", "20", "40"] },
      { id: "20", hours: 20, name: "20-hour service", covers: ["20", "40"] },
      { id: "40", hours: 40, name: "40-hour service", covers: ["40"] }
    ],
    groups: ["Engine", "Brakes", "Wheels and tires", "Frame and suspension", "Chain and controls", "Finish"],
    items: [
      /* every 10 h */
      { t: "Change the spark plug and spark plug connector", every: 10, g: 0, shop: 1, page: 31 },
      { t: "Minor engine service: check the inlet membrane and the clutch. In difficult conditions: change the piston, check the cylinder and Z dimension", every: 10, race: 1, g: 0, shop: 1, page: 32 },

      /* every 20 h */
      { t: "Change the gear oil", every: 20, g: 0, shop: 1, page: 31 },
      { t: "Clean the air filter and air filter box", every: 20, race: 1, g: 0, shop: 1, page: 31 },
      { t: "Check all hoses (fuel, cooling, bleeder, drainage) and sleeves for cracks, leaks and routing", every: 20, race: 1, g: 0, shop: 1, page: 31 },
      { t: "Check the antifreeze and coolant level", every: 20, race: 1, g: 0, page: 31 },
      { t: "Check the idle speed", every: 20, race: 1, g: 0, shop: 1, page: 32 },
      { t: "Intermediate engine service: change the piston, check the cylinder and Z dimension, check the exhaust control", every: 20, g: 0, shop: 1, page: 32 },

      { t: "Check the front brake linings", every: 20, race: 1, g: 1, page: 31 },
      { t: "Check the rear brake linings", every: 20, race: 1, g: 1, page: 31 },
      { t: "Check the brake discs", every: 20, g: 1, page: 31 },
      { t: "Check the brake lines for damage and leakage", every: 20, race: 1, g: 1, page: 31 },
      { t: "Change the foot brake cylinder sealing cup", every: 20, race: 1, g: 1, shop: 1, page: 31 },
      { t: "Check the rear brake fluid level", every: 20, race: 1, g: 1, page: 31 },
      { t: "Check the free travel of the foot brake lever", every: 20, race: 1, g: 1, page: 31 },
      { t: "Check the front brake fluid level", every: 20, race: 1, g: 1, page: 31 },
      { t: "Check the free travel of the hand brake lever", every: 20, race: 1, g: 1, page: 31 },
      { t: "Change the rear brake fluid", every: 20, g: 1, shop: 1, page: 32 },

      { t: "Check the tire condition", every: 20, race: 1, g: 2, page: 31 },
      { t: "Check tire pressure", every: 20, race: 1, g: 2, page: 31 },
      { t: "Check the wheel bearing for play", every: 20, race: 1, g: 2, shop: 1, page: 31 },
      { t: "Check the wheel hubs", every: 20, race: 1, g: 2, shop: 1, page: 31 },
      { t: "Check the rim run-out", every: 20, g: 2, shop: 1, page: 31 },
      { t: "Check the spoke tension", every: 20, race: 1, g: 2, page: 31 },

      { t: "Check the frame", every: 20, race: 1, g: 3, shop: 1, page: 31 },
      { t: "Check the link fork", every: 20, race: 1, g: 3, shop: 1, page: 31 },
      { t: "Check the fork bearing for play", every: 20, g: 3, shop: 1, page: 31 },
      { t: "Check the shock absorber heim joint for play", every: 20, g: 3, shop: 1, page: 31 },
      { t: "Check the steering head bearing play", every: 20, g: 3, page: 31 },

      { t: "Check the chain, rear sprocket, engine sprocket and chain guide", every: 20, race: 1, g: 4, page: 31 },
      { t: "Check the chain tension", every: 20, race: 1, g: 4, page: 31 },
      { t: "Grease all moving parts (hand lever, chain, ...) and check for smooth operation", every: 20, race: 1, g: 4, shop: 1, page: 31 },
      { t: "Check the cables for damage and for routing without kinks", every: 20, race: 1, g: 4, shop: 1, page: 31 },
      { t: "Check that the throttle cables are undamaged, routed without sharp bends, and set correctly", every: 20, race: 1, g: 4, page: 31 },
      { t: "Check the fluid level of the hydraulic clutch", every: 20, race: 1, g: 4, page: 31 },

      { t: "Check the tightness of the easily accessible, safety-relevant screws and nuts", every: 20, race: 1, g: 5, shop: 1, page: 32 },
      { t: "Final check: check the vehicle for operating safety and take a test ride", every: 20, race: 1, g: 5, shop: 1, page: 32 },

      /* every 40 h */
      { t: "Major engine service, engine out: change the connecting rod, conrod bearing and crank pin; check the transmission and shift mechanism; change all engine bearings", every: 40, g: 0, shop: 1, page: 32 },
      { t: "Check/set the carburetor components", every: 40, g: 0, shop: 1, page: 32 },
      { t: "Change the glass fiber yarn filling of the main silencer", every: 40, g: 0, shop: 1, page: 31 },
      { t: "Service the fork", every: 40, g: 3, shop: 1, page: 32 },
      { t: "Perform the shock absorber service", every: 40, g: 3, shop: 1, page: 32 }
    ],
    /* calendar only, no hour interval (page 32) */
    /* specs and the checks before riding: read from this bike's own manual as page pictures, each value with its printed page (STOP-L) */
    specs: {
      source: "KTM owner's manual 2022 85 SX, Art. no. 3214408en (02/2022)",
      rows: [
        { k: "Tire pressure, offroad", v: ["Front 1.0 bar (15 psi)", "Rear 1.0 bar (15 psi)"], p: "118" },
        { k: "Tires, 85 SX 17/14", v: ["Front 70/100 - 17 M/C 40M TT", "Rear 90/100 - 14 M/C 49M TT"], p: "118" },
        { k: "Fuel", v: ["Super unleaded (98 octane)", "ROZ 98 / RON 98 / PON 94"], p: "117, 123", note: "ROZ and RON are the European octane rating; US pumps show PON, a lower number." },
        { k: "Fuel mix", v: ["1:40 with 2-stroke engine oil"], p: "117" },
        { k: "2-stroke oil", v: ["JASO FD, fully synthetic"], p: "122" },
        { k: "Fuel tank", v: ["approx. 5.2 l (1.37 US gal)"], p: "117" },
        { k: "Gear oil", v: ["Engine oil (15W/50)", "0.50 l (0.53 qt.)"], p: "117" },
        { k: "Spark plug", v: ["NGK BR9 ECMVX", "Electrode gap 0.60 mm (0.0236 in)"], p: "114" }
      ]
    },
    before: { page: "26", items: [
      "Check the gear oil level",
      "Check the front brake fluid level",
      "Check the rear brake fluid level",
      "Check the front brake linings",
      "Check the rear brake linings",
      "Check that the brake system is functioning properly",
      "Check the coolant level",
      "Check for chain dirt accumulation",
      "Check the chain, rear sprocket, engine sprocket, and chain guide",
      "Check the chain tension",
      "Check the tire condition",
      "Check tire pressure",
      "Check the spoke tension",
      "Clean the dust boots of the fork legs",
      "Bleed the fork legs",
      "Check the air filter",
      "Check the settings of all controls and ensure that they can be operated smoothly",
      "Check all screws, nuts, and hose clamps regularly for tightness",
      "Check the fuel level"
    ] },
    yearly: [
      "Change the front brake fluid",
      "Change the rear brake fluid",
      "Change the hydraulic clutch fluid",
      "Lubricate the steering head bearing",
      "Check/set the carburetor components"
    ],
    fourYearly: ["Change the coolant"],
    sand: "Riding in sand: change the piston every 10 operating hours."
  }
      },
      {
        id: '65', pill: '65',
        bike: '2023 KTM 65 SX',
        maker: 'KTM',
        /* Source: KTM Owner's Manual 2023, 65 SX, Art. no. 3214635en (19.05.2022), model code F6001W6,
           chapter 9 "Service schedule", printed pages 26-27 (9.2 Required work, 9.3 Recommended work).
           Read from the page pictures; nothing is carried over from the 85.
           The page's hour columns: After 10 operating hours (one-time), Every 20, Every 40, Every 80.
           every: the smallest "Every ..." hour column with a periodic mark for that item.
           shop:  the manual's wrench symbol = have an authorized workshop do it.
           page:  printed page in the manual.
           covers: from the page. Every item marked at 20 is also marked at 40 and at 80, except
                   "Check the gear oil level" (at 40 and 80 the gear oil is changed instead).
                   Every item marked at 40 is also marked at 80.
           This manual's schedule has no "after every race" column and no sand note, so this bike has neither.
           Left out on purpose: the one-time marks (the whole "After 10 operating hours" column; "Service the fork"
           after 10 hours; "Perform the shock absorber service" after 20 hours) and the dealer-only "KTM Dealer.net" entry. */
        schedule: {
        source: "KTM owner's manual 2023 65 SX, Art. no. 3214635en (19.05.2022), pages 26-27",
        services: [
          { id: "20", hours: 20, name: "20-hour service", covers: ["20", "40", "80"] },
          { id: "40", hours: 40, name: "40-hour service", covers: ["40", "80"] },
          { id: "80", hours: 80, name: "80-hour service", covers: ["80"] }
        ],
        groups: ["Engine", "Brakes", "Wheels and tires", "Frame and suspension", "Chain and controls", "Finish"],
        items: [
        /* every 20 h */
        { t: "Change the spark plug and spark plug connector", every: 20, g: 0, shop: 1, page: 26 },
        { t: "Check the gear oil level (20-hour service only: at the 40 and the 80 the gear oil is changed)", every: 20, g: 0, page: 26 },
        { t: "Check the clutch", every: 20, g: 0, shop: 1, page: 26 },
        { t: "Check all hoses (fuel, cooling, bleeder, drainage) and sleeves for cracking, leaks and incorrect routing", every: 20, g: 0, shop: 1, page: 26 },
        { t: "Check the antifreeze and coolant level", every: 20, g: 0, page: 26 },
        { t: "Clean the air filter and air filter box", every: 20, g: 0, shop: 1, page: 27 },
        { t: "Change the glass fiber yarn filling of the main silencer", every: 20, g: 0, shop: 1, page: 27 },
        { t: "Check the idle speed", every: 20, g: 0, shop: 1, page: 27 },
        { t: "Minor engine service: check the cylinder and piston, the inlet membrane, and the exhaust control for function and smooth operation", every: 20, g: 0, shop: 1, page: 27 },
        { t: "Check the front brake linings", every: 20, g: 1, page: 26 },
        { t: "Check the rear brake linings", every: 20, g: 1, page: 26 },
        { t: "Check the brake discs", every: 20, g: 1, page: 26 },
        { t: "Check the brake lines for damage and leakage", every: 20, g: 1, page: 26 },
        { t: "Change the foot brake cylinder sealing cup", every: 20, g: 1, shop: 1, page: 26 },
        { t: "Check the rear brake fluid level", every: 20, g: 1, page: 26 },
        { t: "Check the free travel of the foot brake lever", every: 20, g: 1, page: 26 },
        { t: "Check the front brake fluid level", every: 20, g: 1, page: 26 },
        { t: "Check the free travel of the hand brake lever", every: 20, g: 1, page: 26 },
        { t: "Check the tire condition", every: 20, g: 2, page: 26 },
        { t: "Check tire pressure", every: 20, g: 2, page: 26 },
        { t: "Check the wheel bearing for play", every: 20, g: 2, shop: 1, page: 26 },
        { t: "Check the wheel hubs", every: 20, g: 2, shop: 1, page: 26 },
        { t: "Check the rim run-out", every: 20, g: 2, shop: 1, page: 26 },
        { t: "Check the spoke tension", every: 20, g: 2, page: 26 },
        { t: "Check the frame", every: 20, g: 3, shop: 1, page: 26 },
        { t: "Check the link fork", every: 20, g: 3, shop: 1, page: 26 },
        { t: "Check the fork bearing for play", every: 20, g: 3, shop: 1, page: 26 },
        { t: "Check the shock absorber heim joint for play", every: 20, g: 3, shop: 1, page: 26 },
        { t: "Check the steering head bearing play", every: 20, g: 3, page: 26 },
        { t: "Check the chain, rear sprocket, engine sprocket, and chain guide", every: 20, g: 4, page: 26 },
        { t: "Check the chain tension", every: 20, g: 4, page: 26 },
        { t: "Grease all moving parts (hand lever, chain, ...) and check for smooth operation", every: 20, g: 4, shop: 1, page: 26 },
        { t: "Check the fluid level of the hydraulic clutch", every: 20, g: 4, page: 26 },
        { t: "Check the cables for damage and routing without sharp bends", every: 20, g: 4, shop: 1, page: 26 },
        { t: "Check that the throttle cables are undamaged, routed without sharp bends, and set correctly", every: 20, g: 4, page: 26 },
        { t: "Check the tightness of the easily accessible, safety-relevant screws and nuts", every: 20, g: 5, shop: 1, page: 27 },
        { t: "Final check: check the vehicle for safe operation and take a test ride", every: 20, g: 5, shop: 1, page: 27 },
        /* every 40 h */
        { t: "Change the gear oil", every: 40, g: 0, shop: 1, page: 26 },
        { t: "Check/adjust the carburetor components", every: 40, g: 0, shop: 1, page: 27 },
        { t: "Service the fork", every: 40, g: 3, shop: 1, page: 27 },
        /* every 80 h */
        { t: "Major engine service, engine out: change the spring of the exhaust control, the piston, the connecting rod, conrod bearing and crank pin, and the crankshaft bearing; check the transmission and shift mechanism; change all engine bearings", every: 80, g: 0, shop: 1, page: 27 },
        { t: "Perform the shock absorber service", every: 80, g: 3, shop: 1, page: 27 }
        ],
        /* calendar columns (page 27): every 12 months, every 48 months */
        /* specs and the checks before riding: read from this bike's own manual as page pictures, each value with its printed page (STOP-L) */
        specs: {
          source: "KTM owner's manual 2023 65 SX, Art. no. 3214635en (19.05.2022)",
          rows: [
            { k: "Tire pressure, offroad", v: ["Front 1.0 bar (15 psi)", "Rear 1.0 bar (15 psi)"], p: "106" },
            { k: "Tires", v: ["Front 60/100 - 14 M/C 30M TT", "Rear 80/100 - 12 41M TT"], p: "107" },
            { k: "Fuel", v: ["Super unleaded (95 octane)", "ROZ 95"], p: "105, 110", note: "ROZ and RON are the European octane rating; US pumps show PON, a lower number." },
            { k: "Fuel mix", v: ["1:60 with 2-stroke engine oil"], p: "105" },
            { k: "2-stroke oil", v: ["JASO FD, fully synthetic"], p: "109" },
            { k: "Fuel tank", v: ["approx. 3.5 l (3.7 qt.)"], p: "105" },
            { k: "Gear oil", v: ["Engine oil (15W/50)", "0.50 l (0.53 qt.)"], p: "105" },
            { k: "Spark plug", v: ["NGK LR 8 B", "Electrode gap 0.60 mm (0.0236 in)"], p: "102" }
          ]
        },
        before: { page: "21", items: [
          "Check the gear oil level",
          "Check the front brake fluid level",
          "Check the rear brake fluid level",
          "Check the front brake linings",
          "Check the rear brake linings",
          "Check that the brake system is functioning properly",
          "Check the coolant level",
          "Check the chain for dirt",
          "Check the chain, rear sprocket, engine sprocket, and chain guide",
          "Check the chain tension",
          "Check the tire condition",
          "Check tire pressure",
          "Check the spoke tension",
          "Clean the dust boots of the fork legs",
          "Bleed the fork legs",
          "Check the air filter",
          "Check the settings of all controls and ensure that they can be operated smoothly",
          "Check all screws, nuts, and hose clamps regularly for tightness",
          "Check the fuel level"
        ] },
        yearly: ["Change the front brake fluid", "Change the rear brake fluid", "Change the hydraulic clutch fluid", "Lubricate the steering head bearing", "Check/adjust the carburetor components"],
        fourYearly: ["Change the coolant"],
        sand: ""
        }
      }
    ]
  };
})(typeof self !== 'undefined' ? self : this);
