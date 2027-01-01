'use strict';

// Structured Deep-Dive dossier registry for high-detail Downrange hardware.
// Each dossier attaches to an existing catalog item ID and supplies categorized
// exterior, mechanical/cutaway, cockpit, macro, and film views plus verified
// engineering provenance and fly-family lineage links.
window.DOSSIER_CATEGORIES = [
  { id: 'exterior', label: 'Exterior', short: 'Exterior', icon: 'collection/objects.svg#camera' },
  { id: 'engine', label: 'Engine & Mechanical', short: 'Mechanical', icon: 'collection/objects.svg#engine' },
  { id: 'cockpit', label: 'Cockpit & Interior', short: 'Cockpit', icon: 'collection/objects.svg#seat' },
  { id: 'macro', label: 'Macro Details', short: 'Macro', icon: 'collection/objects.svg#inspect' },
  { id: 'film', label: 'Showcase Film', short: 'Film', icon: '#play' }
];

const plate = (slug, name) => ({
  src: `dossiers/${slug}/${name}.webp`,
  thumb: `dossiers/${slug}/thumb-${name}.webp`
});

const photo = (slug, name) => ({
  src: `dossiers/${slug}/${name}.jpg`,
  thumb: `dossiers/${slug}/thumb-${name}.jpg`
});

window.DOWNRANGE_DOSSIERS = {
  'sts-1': {
    subtitle: 'OV-102 · STS-1 · Build 156',
    score: '7.8 / 10',
    scoreNote: 'Blind review of build 156. Studio plates scored 8.1 and in-game views 7.5.',
    lineage: {
      badge: 'Space Shuttle orbiters',
      links: [
        { id: 'sts-6', label: 'Challenger' },
        { id: 'sts-26', label: 'Discovery' },
        { id: 'sts-135', label: 'Atlantis' },
        { id: 'sts-134', label: 'Endeavour' }
      ]
    },
    specs: [
      { label: 'Mission', value: 'STS-1 · 12–14 April 1981' },
      { label: 'Crew', value: 'Young & Crippen' },
      { label: 'Size', value: '122 × 78 ft' },
      { label: 'Main engines', value: '3 × RS-25' },
      { label: 'Cabin', value: '1,523 live controls' },
      { label: 'Review', value: '7.8 / 10 blind score' }
    ],
    views: [
      {
        id: 'bay-overview',
        category: 'exterior',
        title: 'Columbia in OPF Bay 1',
        caption: 'Payload bay doors open, radiators deployed. On launch morning, 12 April 1981, Columbia was on Pad 39A, so this hangar visit is a sandbox scene.',
        ...photo('sts-1', 'bay-overview')
      },
      {
        id: 'nose-tiles',
        category: 'exterior',
        title: 'Nose cap, tiles and thrusters',
        caption: 'A reinforced carbon-carbon cap meets the black high-temperature tiles. Forward thrusters fire through the ports behind it. The crew hatch hangs open to port.',
        ...photo('sts-1', 'nose-tiles')
      },
      {
        id: 'payload-bay',
        category: 'exterior',
        title: 'Open payload bay and radiators',
        caption: 'Silver radiators line the open doors. STS-1 carried no satellite. The white boxes are the Development Flight Instrumentation that recorded the flight.',
        ...photo('sts-1', 'payload-bay')
      },
      {
        id: 'cutaway',
        category: 'engine',
        title: 'Columbia in section',
        caption: 'Two decks of cabin, the 60-foot payload bay and the main engines, cut just off center. Propellant tanks and internal frames are not modeled.',
        ...photo('sts-1', 'cutaway')
      },
      {
        id: 'engine-cluster',
        category: 'engine',
        title: 'Three main engines, two OMS engines',
        caption: 'The three large bells belong to the RS-25 main engines. The smaller pair beside the top one made the burns into orbit and home again. The body flap sits below.',
        ...photo('sts-1', 'engine-cluster')
      },
      {
        id: 'cutaway-engine',
        category: 'engine',
        title: 'Inside a main engine',
        caption: 'The same cut through the upper RS-25. Follow the copper-colored chamber to the throat, then out through the nozzle. Reinforcing bands wrap the next bell.',
        ...photo('sts-1', 'cutaway-engine')
      },
      {
        id: 'cutaway-cabin',
        category: 'cockpit',
        title: 'Flight deck above, middeck below',
        caption: 'Young and Crippen flew from the upper deck. Lockers line the middeck under it, and the airlock at the back leads to the payload bay.',
        ...photo('sts-1', 'cutaway-cabin')
      },
      {
        id: 'flight-deck',
        category: 'cockpit',
        title: 'Forward flight deck',
        caption: 'The view between the two ejection seats: three green displays, twin attitude indicators and a hand controller for each pilot.',
        ...photo('sts-1', 'flight-deck')
      },
      {
        id: 'commander',
        category: 'cockpit',
        title: 'Commander’s station',
        caption: 'John Young’s seat on the left. A sighting reticle glows in the window above the attitude indicator and the ascent trajectory display.',
        ...photo('sts-1', 'commander')
      },
      {
        id: 'c3',
        category: 'cockpit',
        title: 'Center console, Panel C3',
        caption: 'Autopilot keys on the left, booster and tank separation switches on the right. The layout follows a Rockwell drawing and an October 1980 NASA photograph.',
        ...photo('sts-1', 'c3')
      },
      {
        id: 'r1-r2',
        category: 'cockpit',
        title: 'Power and APU consoles, R1 and R2',
        caption: 'The pilot’s right-hand panels. R1 on top handles electrical power and the cryogenic tanks. R2 below runs the auxiliary power units, hydraulics and main engine power.',
        ...photo('sts-1', 'r1-r2')
      },
      {
        id: 'overhead',
        category: 'cockpit',
        title: 'Overhead Panels O6, O7 and O8',
        caption: 'Computers and star trackers on the left, aft thrusters in the middle, orbital maneuvering engines and forward thrusters on the right.',
        ...photo('sts-1', 'overhead')
      },
      {
        id: 'breakers',
        category: 'cockpit',
        title: 'Overhead breakers, O14 to O16',
        caption: 'One panel for each main electrical bus. Across the whole cabin, all 424 circuit breakers identified for Columbia are fitted.',
        ...photo('sts-1', 'breakers')
      }
    ]
  },

  'lot-cts-v': {
    subtitle: '2019 Cadillac CTS-V · Edwards sandbox conversion',
    specs: [
      { label: 'Engine', value: '416 cu in twin-turbo V8' },
      { label: 'Output', value: '1,200 hp at the crank (estimated)' },
      { label: 'Drivetrain', value: 'Eight-speed automatic · rear-wheel drive' },
      { label: 'Finish', value: 'Crystal White Tricoat' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Crystal White at Edwards',
        caption: 'A mesh grille, vertical running lights and a vented hood give little away about the twin turbos underneath. This fictional sedan lives at the Edwards Exchange in Downrange.',
        ...plate('lot-cts-v', 'front')
      },
      {
        id: 'rear',
        category: 'exterior',
        title: 'Spoiler and quad exhausts',
        caption: 'The low decklid spoiler spans the gap between the vertical taillights. Two pairs of exhaust tips flank the rear diffuser.',
        ...plate('lot-cts-v', 'rear')
      },
      {
        id: 'twin-turbo',
        category: 'engine',
        title: 'A turbocharger on each bank',
        caption: 'Twin top-mounted turbos replace the factory supercharger. The 1,200 hp figure is an estimated crankshaft target for this sandbox build.',
        ...plate('lot-cts-v', 'twin-turbo')
      },
      {
        id: 'brakes',
        category: 'engine',
        title: 'Dark Gold Brembos',
        caption: 'A gold front caliper shows through the spokes of the 19-inch After Midnight wheel. The V badge sits just behind the wheel arch.',
        ...plate('lot-cts-v', 'brakes')
      },
      {
        id: 'driver',
        category: 'cockpit',
        title: 'From the driver’s seat',
        caption: 'The tachometer occupies the center of the cluster. Look through the left side of the steering wheel for the boost readout.',
        ...plate('lot-cts-v', 'driver')
      },
      {
        id: 'cockpit',
        category: 'cockpit',
        title: 'Across the sill',
        caption: 'The open driver’s door frames the front bucket, leather wheel and console shifter for the eight-speed automatic.',
        ...plate('lot-cts-v', 'cockpit')
      }
    ]
  },
  'lot-f100-chassis': {
    subtitle: '1957 Short-Wheelbase Chassis Cab · Pass 32 Cycles Archive',
    score: '9.6 / 10',
    scoreNote: 'Blind photorealism review (9.9 / 10 macro cowl & tire)',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'ford-f-100-flareside-1957-60-tow-pickup-1', label: 'Flareside Pickup' },
        { id: 'lot-f100-styleside', label: 'Styleside Pickup' },
        { id: 'ford-f-100-utility-1957-60-enclosed-body', label: 'Utility Service Body' },
        { id: 'lot-f550-chassis', label: 'F-550 Chassis' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '110 in (short frame)' },
      { label: 'Powerplant', value: '223 cu in Mileage Maker I-6' },
      { label: 'Transmission', value: '3-speed column manual' },
      { label: 'Rear Axle', value: 'Ford 9-inch · leaf springs' },
      { label: 'Review', value: '9.6 / 10 blind score' }
    ],
    views: [
      {
        id: 'hero-white',
        category: 'exterior',
        title: 'Hero White Studio Three-Quarter',
        caption: 'Short-wheelbase 1957 F-100 cab ahead of the exposed C-channel ladder frame, twin-beam grille slots, and steel wheels.',
        ...plate('lot-f100-chassis', 'hero-white')
      },
      {
        id: 'hood-open-front',
        category: 'exterior',
        title: 'Raised Clamshell Hood & Engine Bay',
        caption: 'Full-width hood lifted on stamped steel hinges to reveal the radiator core support, horn, and Ford blue 223 inline-six.',
        ...plate('lot-f100-chassis', 'hood-open-front')
      },
      {
        id: 'engine-223-block',
        category: 'engine',
        title: '223 Mileage Maker Inline-Six Block',
        caption: 'Overhead-valve iron block with cast "FIRING ORDER 1-5-3-6-2-4" intake manifold, oil-bath air cleaner, radiator hoses, battery, and brake master cylinder.',
        ...plate('lot-f100-chassis', 'engine-223-block')
      },
      {
        id: 'ladder-frame-rear',
        category: 'engine',
        title: 'Bare Ladder Frame & 7-Rib Cab Back',
        caption: 'Exposed frame rails behind the stamped seven-rib rear cab wall, showing driveshaft angle, spare carrier, and rear leaf packs.',
        ...plate('lot-f100-chassis', 'ladder-frame-rear')
      },
      {
        id: 'underside-planform',
        category: 'engine',
        title: 'Complete Underside Running Gear',
        caption: 'Full bottom planform tracing the blue bellhousing, single exhaust with muffler, tubular crossmembers, driveshaft, and frame-mounted spare wheel.',
        ...plate('lot-f100-chassis', 'underside-planform')
      },
      {
        id: 'front-ibeam-axle',
        category: 'engine',
        title: 'Forged Front I-Beam Axle & Oil Pan',
        caption: 'Solid dropped I-beam front axle, U-bolt spring plates, stacked leaf springs, shock mounts, and stamped steel oil pan with drain plug.',
        ...plate('lot-f100-chassis', 'front-ibeam-axle')
      },
      {
        id: 'rear-9inch-axle',
        category: 'engine',
        title: 'Ford 9-Inch Rear Axle & Brake Lines',
        caption: 'Differential carrier housing, brass T-fitting with rigid steel brake tubing, angled hydraulic dampers, and drum backing plates.',
        ...plate('lot-f100-chassis', 'rear-9inch-axle')
      },
      {
        id: 'dash-cluster',
        category: 'cockpit',
        title: '1957 Instrument Cluster & Odometer Drums',
        caption: 'Recessed speedometer dial with mechanical odometer drums, fuel and temperature gauges, red GEN/OIL jewel lamps, and painted steel dash brow.',
        ...plate('lot-f100-chassis', 'dash-cluster')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station & Three-Spoke Wheel',
        caption: 'Ribbed steering wheel with Ford gear-and-lightning horn crest, cowl vent pull handle, treaded pedals, and ignition cylinder.',
        ...plate('lot-f100-chassis', 'driver-station')
      },
      {
        id: 'cab-panorama',
        category: 'cockpit',
        title: 'Full Cab Interior & Heater Plenum',
        caption: 'Across-the-cab view taking in the painted dash, glovebox latch, under-dash fresh-air heater housing, defroster ducting, and vinyl bench.',
        ...plate('lot-f100-chassis', 'cab-panorama')
      },
      {
        id: 'cowl-vent',
        category: 'macro',
        title: 'Wrap-Around Windshield & 28-Slot Cowl Vent',
        caption: 'Macro study (9.9 / 10) of the rubber windshield weatherstrip, corner molding seam, wiper spindles, and stamped 28-slot fresh-air cowl grille.',
        ...plate('lot-f100-chassis', 'cowl-vent')
      },
      {
        id: 'firestone-wheel',
        category: 'macro',
        title: 'Firestone Bias-Ply Tire & Lug Studs',
        caption: 'Macro study (9.9 / 10) showing raised Firestone sidewall lettering, zig-zag tread sipes, brass valve stem, painted steel wheel, and lug hardware.',
        ...plate('lot-f100-chassis', 'firestone-wheel')
      }
    ]
  },

  'lot-c10-chassis': {
    subtitle: '1969 Short Chassis Cab · Frost White',
    score: '9.1 / 10',
    scoreNote: 'Second blind review, 31 December 2026. The first scored 7.3.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'lot-d100-chassis', label: 'Dodge D100 Chassis' },
        { id: 'lot-f100-chassis', label: 'Ford F-100 Chassis' },
        { id: 'lot-malibu-sedan', label: 'Chevelle Malibu' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '115 in' },
      { label: 'Powerplant', value: '350 cu in Turbo-Fire V8 · 255 hp gross' },
      { label: 'Drivetrain', value: '3-speed column manual · rear-wheel drive' },
      { label: 'Suspension', value: 'Coil springs front and rear' },
      { label: 'Family', value: 'Base for eight planned bodies' },
      { label: 'Review', value: '9.1 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Frost White',
        caption: 'A CHEVROLET name bar splits the grille, and the blue bowtie sits above it on the hood. The chrome bumper was an option.',
        ...photo('lot-c10-chassis', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Bare Frame & Spare Wheel',
        caption: 'Eight brackets on the rails wait for a body. The spare lies flat under the back of the frame, behind the lamps and plate holder.',
        ...photo('lot-c10-chassis', 'rear-quarter')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '350 Turbo-Fire V8',
        caption: 'The optional four-barrel V8 was rated at 255 hp gross. The brake booster sits on the driver’s side, across from the battery.',
        ...photo('lot-c10-chassis', 'hood-open')
      },
      {
        id: 'underside',
        category: 'engine',
        title: 'Trailing Arms & Coil Springs From Below',
        caption: 'Two long arms hold the rear axle in place on its coil springs. The driveshaft runs back between them in one piece, beside the muffler.',
        ...photo('lot-c10-chassis', 'underside')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Bench Seat & Column Shift',
        caption: 'The three-speed shifter is on the steering column. The AM radio and heater controls sit in the middle of the painted dash.',
        ...photo('lot-c10-chassis', 'driver-station')
      },
      {
        id: 'cluster',
        category: 'cockpit',
        title: 'Speedometer, Fuel & Three Small Gauges',
        caption: 'Battery, temperature and oil pressure line the bottom of the panel. Plain covers fill the two openings this truck doesn’t use.',
        ...photo('lot-c10-chassis', 'cluster')
      }
    ]
  },
  'lot-d100-chassis': {
    subtitle: '1967 Short Chassis Cab · Turquoise and White',
    score: '8.7 / 10',
    scoreNote: 'Second blind review, 31 December 2026. The first scored 7.8.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'dodge-d100-utiline-1967-cape-study', label: 'D100 Utiline Pickup' },
        { id: 'lot-c10-chassis', label: 'Chevrolet C10 Chassis' },
        { id: 'lot-f100-chassis', label: 'Ford F-100 Chassis' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '114 in' },
      { label: 'Powerplant', value: '225 cu in Slant Six' },
      { label: 'Drivetrain', value: '3-speed column manual · rear-wheel drive' },
      { label: 'Suspension', value: 'Leaf springs · I-beam front axle' },
      { label: 'Family', value: 'Base for six planned bodies' },
      { label: 'Review', value: '8.7 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Turquoise & White',
        caption: 'The white grille has four openings, with an amber lamp at each end. DODGE is spelled out along the front of the hood.',
        ...photo('lot-d100-chassis', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Bare Frame Behind the Cab',
        caption: 'Six brackets on the rails wait for a pickup box or service body. The tailpipe exits on the driver’s side.',
        ...photo('lot-d100-chassis', 'rear-quarter')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '225 Slant Six',
        caption: 'The engine leans 30 degrees toward the passenger side. That leaves room for the long intake pipes and air cleaner beside it.',
        ...photo('lot-d100-chassis', 'hood-open')
      },
      {
        id: 'underside',
        category: 'engine',
        title: 'Driveshaft, Leaf Springs & Exhaust',
        caption: 'Leaf springs carry the solid rear axle. The driveshaft and the single exhaust run back from the engine side by side.',
        ...photo('lot-d100-chassis', 'underside')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'White Wheel & Chrome Horn Ring',
        caption: 'The shift lever is on the steering column, and the heater knobs are in the middle of the dash. The round oil gauge beside them is a fictional extra.',
        ...photo('lot-d100-chassis', 'driver-station')
      },
      {
        id: 'cluster',
        category: 'cockpit',
        title: 'Straight-Line Speedometer',
        caption: 'The speedometer runs straight across the panel to 100 mph. Fuel and amps are on its left, with temperature and the oil lamp on its right.',
        ...photo('lot-d100-chassis', 'cluster')
      }
    ]
  },
  'lot-m35a2-chassis': {
    subtitle: '“Deuce-and-a-Half” 6×6 Chassis Cab · Olive Drab',
    score: '9.0 / 10',
    scoreNote: 'First blind review, 1 January 2027.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'm275-tractor-6-6-olive-finish', label: 'M275 Tractor' },
        { id: 'lot-hmmwv-chassis', label: 'HMMWV M998 Chassis' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '154 in to the center of the rear pair' },
      { label: 'Powerplant', value: '478 cu in LDT-465-1C multifuel turbo six' },
      { label: 'Drivetrain', value: '5-speed manual · 2-speed transfer case · 6×6' },
      { label: 'Tires', value: 'Ten, 9.00-20' },
      { label: 'Family', value: 'Base for five planned bodies' },
      { label: 'Review', value: '9.0 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Olive Drab',
        caption: 'A steel mesh guard covers the radiator. The exhaust stack and the engine’s air intake stand on the passenger side.',
        ...photo('lot-m35a2-chassis', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Bare Frame & Dual Rear Wheels',
        caption: 'Eight of the ten tires sit under the back of the frame, in pairs on two driven axles. Ten brackets take a cargo bed, fuel tank or shop van.',
        ...photo('lot-m35a2-chassis', 'rear-quarter')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: 'LDT-465-1C Multifuel Turbo Six',
        caption: 'The Army approved this engine for diesel, gasoline or a mix of the two. The side panels are off for this view.',
        ...photo('lot-m35a2-chassis', 'hood-open')
      },
      {
        id: 'underside',
        category: 'engine',
        title: 'Three Driven Axles From Below',
        caption: 'Driveshafts run from the transfer case to the front and back. The last axle takes its power through the one ahead of it.',
        ...photo('lot-m35a2-chassis', 'underside')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'Placards list the shift speeds, the approved fuels and how to cool the turbo before shutdown. The floor lever works the five-speed gearbox.',
        ...photo('lot-m35a2-chassis', 'driver-station')
      },
      {
        id: 'cluster',
        category: 'cockpit',
        title: 'Seven Gauges & the Starter Handle',
        caption: 'The speedometer stops at 60 mph, with the tachometer beside it. The red handle marked START cranks the engine.',
        ...photo('lot-m35a2-chassis', 'cluster')
      }
    ]
  },
  'lot-p30-chassis': {
    subtitle: '1983 Forward-Control Strip Chassis · Planned Astrovan Base',
    score: '8.9 / 10',
    scoreNote: 'Second blind review, 1 January 2027. The first scored 7.3.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'clark-cortez-apollo-7-crew-transfer', label: 'Apollo Crew Van' },
        { id: 'lot-c10-chassis', label: 'Chevrolet C10 Chassis' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '178 in' },
      { label: 'Powerplant', value: '454 cu in big-block V8' },
      { label: 'Drivetrain', value: 'Automatic · dual rear wheels' },
      { label: 'Fuel tank', value: '40 US gal' },
      { label: 'Family', value: 'Base for four planned bodies, including the Astrovan' },
      { label: 'Review', value: '8.9 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter of the Bare Chassis',
        caption: 'The driver sits beside the engine, just behind the front wheels. The cowl, seat and lamps are a temporary kit for driving the chassis before it gets a body.',
        ...photo('lot-p30-chassis', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Long Frame & Dual Rear Wheels',
        caption: 'The rails run straight back from the engine, with the fuel tank hung between them at the tail. This frame ends 32 in shorter than GM’s 1983 drawing.',
        ...photo('lot-p30-chassis', 'rear-quarter')
      },
      {
        id: 'engine-open',
        category: 'engine',
        title: '454 Big-Block V8',
        caption: 'With its cover lifted away, the 454 fills the space beside the driver’s seat. A deep shroud surrounds the fan behind the radiator.',
        ...photo('lot-p30-chassis', 'engine-open')
      },
      {
        id: 'underside',
        category: 'engine',
        title: 'Two-Piece Driveshaft & Fuel Tank',
        caption: 'A bearing partway along the frame supports the driveshaft where its two halves meet. Both exhaust pipes join ahead of one muffler.',
        ...photo('lot-p30-chassis', 'underside')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Temporary Driver’s Station',
        caption: 'A chrome lever on the steering column selects the gears. The ribbed cover on the right lifts off to reach the engine.',
        ...photo('lot-p30-chassis', 'driver-station')
      },
      {
        id: 'cluster',
        category: 'cockpit',
        title: 'Speedometer & Gear Indicator',
        caption: 'The orange pointer below the dials shows the transmission in Park. The key is on with the engine stopped, so only fuel and volts give a reading.',
        ...photo('lot-p30-chassis', 'cluster')
      }
    ]
  },
  'lot-hmmwv-chassis': {
    subtitle: 'AM General Humvee 4×4 Chassis Cab · Army Green',
    score: '8.9 / 10',
    scoreNote: 'Second blind review, 1 January 2027. The first scored 7.8.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'lot-m35a2-chassis', label: 'M35A2 Chassis' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '130 in' },
      { label: 'Powerplant', value: '6.2 L diesel V8' },
      { label: 'Drivetrain', value: '3-speed automatic · NP218 transfer case · 4×4' },
      { label: 'Clearance', value: '16 in under the axles' },
      { label: 'Family', value: 'Base for four planned bodies' },
      { label: 'Review', value: '8.9 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Army Green',
        caption: 'A tubular guard protects the seven-slot grille. The body is 85 in wide and stands just 69 in tall.',
        ...photo('lot-hmmwv-chassis', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Bare Frame & Tow Hook',
        caption: 'Ten mounts on the frame wait for a cargo, ambulance or shelter body. The two-door hard cab is a fictional fit.',
        ...photo('lot-hmmwv-chassis', 'rear-quarter')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '6.2 Liter Diesel V8',
        caption: 'The hood tips forward and takes the brush guard with it. Eight thin steel lines carry fuel from the injection pump to the cylinders.',
        ...photo('lot-hmmwv-chassis', 'hood-open')
      },
      {
        id: 'underside',
        category: 'engine',
        title: 'Independent Suspension & Geared Hubs',
        caption: 'Every wheel has its own control arms and coil spring. The finned differentials sit high between them, out of harm’s way.',
        ...photo('lot-hmmwv-chassis', 'underside')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station & Wide Tunnel',
        caption: 'The drivetrain tunnel fills the middle of the cab. One lever on top selects the gears, and the shorter one selects high or low range.',
        ...photo('lot-hmmwv-chassis', 'driver-station')
      },
      {
        id: 'cluster',
        category: 'cockpit',
        title: 'Main Gauge Panel',
        caption: 'Oil pressure, fuel, water temperature and battery surround the 60 mph speedometer. A sixth gauge, for the air filter, is behind the steering wheel.',
        ...photo('lot-hmmwv-chassis', 'cluster')
      }
    ]
  },

  'lot-f550-chassis': {
    subtitle: '2019 Super Duty XL 4×4 Chassis Cab · Oxford White',
    score: '8.6 / 10',
    scoreNote: 'Third blind review, 1 January 2027. The first scored 5.6.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'lot-f100-chassis', label: 'Ford F-100 Chassis' },
        { id: 'lot-p30-chassis', label: 'GMC P30 Chassis' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '169.3 in' },
      { label: 'Powerplant', value: '6.7 L Power Stroke turbo-diesel V8' },
      { label: 'Drivetrain', value: '6-speed automatic · 4×4' },
      { label: 'Fuel tank', value: '40 US gal, behind the rear axle' },
      { label: 'Tires', value: 'Six, 225/70R19.5' },
      { label: 'Family', value: 'Base for four planned bodies' },
      { label: 'Review', value: '8.6 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Oxford White',
        caption: 'SUPER DUTY is pressed into the front edge of the hood. Five amber marker lamps line the roof, and tow mirrors stand well clear of the doors.',
        ...photo('lot-f550-chassis', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Bare Frame & Dual Rear Wheels',
        caption: 'Twelve mounting points on the rails wait for a body. The fuel tank hangs behind the rear axle, beside the twin-outlet tailpipe.',
        ...photo('lot-f550-chassis', 'rear-quarter')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '6.7 Liter Power Stroke Diesel',
        caption: 'Two batteries, one on each side, crank the big diesel. The thick pipes carry air through the turbocharger and its cooler.',
        ...photo('lot-f550-chassis', 'hood-open')
      },
      {
        id: 'underside',
        category: 'engine',
        title: 'Two Driven Axles From Below',
        caption: 'The transfer case splits power between the front and rear axles. The rear driveshaft runs in two pieces, with a bearing where they meet.',
        ...photo('lot-f550-chassis', 'underside')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station & Tow/Haul Lever',
        caption: 'The button on the end of the shift lever selects tow/haul mode. The 4×4 knob sits low on the center stack.',
        ...photo('lot-f550-chassis', 'driver-station')
      },
      {
        id: 'cluster',
        category: 'cockpit',
        title: 'Six Gauges & Information Screen',
        caption: 'Oil pressure, engine temperature, fuel and transmission temperature run across the top. The tachometer turns red at 4,000 rpm.',
        ...photo('lot-f550-chassis', 'cluster')
      }
    ]
  },

  'lot-malibu-sedan': {
    subtitle: '1969 Four-Door Sedan · Butternut Yellow',
    score: '8.9 / 10',
    scoreNote: 'Second blind review, 1 January 2027. The first scored 6.3.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'lot-c10-chassis', label: 'Chevrolet C10 Chassis' },
        { id: 'lot-p30-chassis', label: 'GMC P30 Chassis' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '116 in' },
      { label: 'Length', value: '200.9 in' },
      { label: 'Powerplant', value: '307 cu in Turbo-Fire V8 · 200 hp gross' },
      { label: 'Drivetrain', value: '3-speed automatic · rear-wheel drive' },
      { label: 'Suspension', value: 'Coil springs front and rear' },
      { label: 'Family', value: 'Base for four planned variants' },
      { label: 'Review', value: '8.9 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Butternut Yellow',
        caption: 'The grille and bumper meet in a shallow V. Small 307 badges on the front fenders give the engine size in cubic inches.',
        ...photo('lot-malibu-sedan', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Tail Lamps & Curved Flanks',
        caption: 'The beltline dips at the doors and rises again over the rear wheels. A Malibu badge sits just ahead of the tail lamps on each side.',
        ...photo('lot-malibu-sedan', 'rear-quarter')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '307 Turbo-Fire V8',
        caption: 'Chevrolet rated the two-barrel V8 at 200 hp gross. Coil springs beside the firewall help hold the hood open.',
        ...photo('lot-malibu-sedan', 'hood-open')
      },
      {
        id: 'underside',
        category: 'engine',
        title: 'Perimeter Frame & Single Exhaust',
        caption: 'The frame runs around the edge of the floor. Both banks of the V8 share one muffler, and the fuel tank sits under the trunk.',
        ...photo('lot-malibu-sedan', 'underside')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Bench Seat & Wood-Rimmed Wheel',
        caption: 'The gear lever is on the steering column, which leaves the front bench clear. An AM radio and the heater controls share the middle of the dash.',
        ...photo('lot-malibu-sedan', 'driver-station')
      },
      {
        id: 'cluster',
        category: 'cockpit',
        title: 'Gauges, Speedometer & Clock',
        caption: 'Fuel, temperature and charging gauges sit left of the 120 mph speedometer. The strip on the column shows the gear, here Park.',
        ...photo('lot-malibu-sedan', 'cluster')
      }
    ]
  },

  'ford-f-100-flareside-1957-60-tow-pickup-1': {
    subtitle: '1957 Flareside Pickup · Flame Red',
    score: '8.8 / 10',
    scoreNote: 'Blind review of 31 December 2026. The three bodies scored 8.9 overall.',
    lineage: {
      badge: 'fly-family · Flareside',
      links: [
        { id: 'lot-f100-chassis', label: 'Chassis Cab' },
        { id: 'lot-f100-styleside', label: 'Styleside Pickup' },
        { id: 'ford-f-100-utility-1957-60-enclosed-body', label: 'Utility Service Body' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '110 in (short frame)' },
      { label: 'Powerplant', value: '223 cu in Mileage Maker I-6' },
      { label: 'Bed', value: '78 × 49 in oak floor' },
      { label: 'Payload', value: '1,665 lb (Ford, 1957)' },
      { label: 'Review', value: '8.8 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Flame Red',
        caption: 'The Flareside shares its cab, frame and running gear with the chassis cab. Only the bed, rear fenders and bumper are its own.',
        ...photo('ford-f-100-flareside-1957-60-tow-pickup-1', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Flared Fenders & Side Steps',
        caption: 'The rear fenders sit outside the box, which leaves room for a ribbed step between each fender and the cab.',
        ...photo('ford-f-100-flareside-1957-60-tow-pickup-1', 'rear-quarter')
      },
      {
        id: 'oak-bed',
        category: 'exterior',
        title: 'Oak Bed With the Tailgate Down',
        caption: 'Two chains hold the gate level with the oak floor. Bolted metal strips cover the joints between the planks.',
        ...photo('ford-f-100-flareside-1957-60-tow-pickup-1', 'oak-bed')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '223 Six Under the Raised Hood',
        caption: 'The hood swings up on two sprung hinges. The blue six sits under its round air cleaner, with the battery on the passenger side.',
        ...photo('ford-f-100-flareside-1957-60-tow-pickup-1', 'hood-open')
      },
      {
        id: 'underside',
        category: 'engine',
        title: 'Frame, Axles & Spare From Below',
        caption: 'The spare rides flat behind the rear axle. The muffler runs along the frame, and the oak planks show from underneath.',
        ...photo('ford-f-100-flareside-1957-60-tow-pickup-1', 'underside')
      },
      {
        id: 'cab',
        category: 'cockpit',
        title: 'Cab From the Passenger Side',
        caption: 'The dashboard is painted to match the body. The gauges sit in front of the driver, and the glovebox faces the passenger.',
        ...photo('ford-f-100-flareside-1957-60-tow-pickup-1', 'cab')
      },
      {
        id: 'tailgate-hitch',
        category: 'macro',
        title: 'FORD Tailgate, Step Bumper & Hitch',
        caption: 'The FORD letters are pressed into the gate. Ford listed neither the step bumper nor the ball hitch for 1957, so both are fictional fittings.',
        ...photo('ford-f-100-flareside-1957-60-tow-pickup-1', 'tailgate-hitch')
      }
    ]
  },
  'lot-f100-styleside': {
    subtitle: '1957 Styleside Pickup · Springmist Green',
    score: '9.1 / 10',
    scoreNote: 'Blind review of 31 December 2026. The three bodies scored 8.9 overall.',
    lineage: {
      badge: 'fly-family · Styleside',
      links: [
        { id: 'lot-f100-chassis', label: 'Chassis Cab' },
        { id: 'ford-f-100-flareside-1957-60-tow-pickup-1', label: 'Flareside Pickup' },
        { id: 'ford-f-100-utility-1957-60-enclosed-body', label: 'Utility Service Body' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '110 in (short frame)' },
      { label: 'Powerplant', value: '223 cu in Mileage Maker I-6' },
      { label: 'Box', value: '76.4 × 73.2 in steel floor' },
      { label: 'Depth', value: '19.1 in floor to rim' },
      { label: 'Review', value: '9.1 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Springmist Green',
        caption: 'The crease along the cab carries on down the side of the box. Springmist Green was a 1957 Ford color. Its exact shade here is estimated.',
        ...photo('lot-f100-styleside', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Flush Sides & Chrome Bumper',
        caption: 'The box sides run flush with the cab, with the wheels inside them. The chrome bumper dips in the middle below the plate bracket.',
        ...photo('lot-f100-styleside', 'rear-quarter')
      },
      {
        id: 'box-open',
        category: 'exterior',
        title: 'Steel Box With the Tailgate Down',
        caption: 'Pressed ribs run the length of the steel floor between the two wheel housings. Chains hold the gate level.',
        ...photo('lot-f100-styleside', 'box-open')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '223 Six From the Passenger Side',
        caption: 'The battery sits beside the blue valve cover. The wiper motor and the two fluid reservoirs are on the firewall.',
        ...photo('lot-f100-styleside', 'hood-open')
      },
      {
        id: 'cab',
        category: 'cockpit',
        title: 'Driver’s View',
        caption: 'A 100 mph speedometer sits between the fuel and temperature gauges. The red GEN and OIL warning lamps are below them.',
        ...photo('lot-f100-styleside', 'cab')
      },
      {
        id: 'tailgate-ford',
        category: 'macro',
        title: 'Embossed FORD Tailgate',
        caption: 'The tall FORD letters are pressed into the gate itself. Ford fitted only the left tail lamp as standard. This truck has both.',
        ...photo('lot-f100-styleside', 'tailgate-ford')
      }
    ]
  },
  'ford-f-100-utility-1957-60-enclosed-body': {
    subtitle: '1957 Utility Service Body · Colonial White',
    score: '8.7 / 10',
    scoreNote: 'Blind review of 31 December 2026. The three bodies scored 8.9 overall.',
    lineage: {
      badge: 'fly-family · Service Body',
      links: [
        { id: 'lot-f100-chassis', label: 'Chassis Cab' },
        { id: 'ford-f-100-flareside-1957-60-tow-pickup-1', label: 'Flareside Pickup' },
        { id: 'lot-f100-styleside', label: 'Styleside Pickup' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '110 in (short frame)' },
      { label: 'Powerplant', value: '223 cu in Mileage Maker I-6' },
      { label: 'Storage', value: 'Six tool compartments' },
      { label: 'Body', value: 'Sizes estimated from period trucks' },
      { label: 'Review', value: '8.7 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Colonial White',
        caption: 'A Ford drawing from 1957 shows this body’s layout without dimensions. Its sizes come from similar bodies on 1953–57 trucks.',
        ...photo('ford-f-100-utility-1957-60-enclosed-body', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Service Body & Step Bumper',
        caption: 'Two rows of compartments flank an open deck with its own tailgate. The rack, beacon, step bumper and hitch are fictional fittings.',
        ...photo('ford-f-100-utility-1957-60-enclosed-body', 'rear-quarter')
      },
      {
        id: 'compartments-open',
        category: 'exterior',
        title: 'Tool Compartments Open',
        caption: 'Each side has a tall front locker, a long drop-down door and a low locker behind the wheel. All six doors open by hand in the game.',
        ...photo('ford-f-100-utility-1957-60-enclosed-body', 'compartments-open')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '223 Six Under the Raised Hood',
        caption: 'The service truck keeps the same 223 cu in six as its siblings. The radiator and hood latch sit at the front.',
        ...photo('ford-f-100-utility-1957-60-enclosed-body', 'hood-open')
      },
      {
        id: 'cab',
        category: 'cockpit',
        title: 'Cab From the Driver’s Side',
        caption: 'The bench seat runs the full width of the cab. The heater hangs under the dashboard on the passenger side.',
        ...photo('ford-f-100-utility-1957-60-enclosed-body', 'cab')
      },
      {
        id: 'tool-bins',
        category: 'macro',
        title: 'Shelves & Divided Bins',
        caption: 'The long compartment has two shelves split by sheet-metal dividers. The locker in front of the wheel has open shelves.',
        ...photo('ford-f-100-utility-1957-60-enclosed-body', 'tool-bins')
      },
      {
        id: 'rack-beacon',
        category: 'macro',
        title: 'Ladder Rack & Amber Beacon',
        caption: 'Pins hold the rack in sockets on top of the compartments. The beacon’s cable runs down the front post.',
        ...photo('ford-f-100-utility-1957-60-enclosed-body', 'rack-beacon')
      }
    ]
  },

  'gemini-iii-gt-3-molly-brown': {
    subtitle: 'GT-3 "Molly Brown" & Titan II GLV-3 · Revision 31 Cycles Archive',
    score: '9.0 / 10',
    scoreNote: 'Blind photorealism review across exterior, engines & cockpit',
    lineage: {
      badge: 'Gemini Program Lineage',
      links: [
        { id: 'gemini-iv', label: 'Gemini IV' },
        { id: 'gemini-viii', label: 'Gemini VIII' },
        { id: 'lc-19-gemini-erector-stand', label: 'LC-19 Stand' }
      ]
    },
    specs: [
      { label: 'Mission', value: 'GT-3 · 23 March 1965' },
      { label: 'Crew', value: 'V. I. Grissom & J. W. Young' },
      { label: 'Launch Vehicle', value: 'Titan II GLV-3 (2× LR87-AJ-7)' },
      { label: 'Hull Skin', value: 'Corrugated René 41 shingles' },
      { label: 'Review', value: '9.0 / 10 blind score' }
    ],
    views: [
      {
        id: 'spacecraft-quarter',
        category: 'exterior',
        title: 'Spacecraft Reentry & Adapter Module',
        caption: 'Full Gemini III orbital configuration pairing the blackened René 41 reentry cabin with the white-painted radiator and retrograde equipment adapter.',
        ...plate('gemini-iii-gt-3-molly-brown', 'spacecraft-quarter')
      },
      {
        id: 'glv3-stack',
        category: 'exterior',
        title: 'Full Titan II GLV-3 Launch Stack',
        caption: 'Complete 109-foot orbital launch stack showing both hypergolic booster stages, interstage truss bands, and Molly Brown perched atop Stage II.',
        ...plate('gemini-iii-gt-3-molly-brown', 'glv3-stack')
      },
      {
        id: 'open-hatches',
        category: 'exterior',
        title: 'Open Twin Clamshell Crew Hatches',
        caption: 'Both hinged crew hatches raised open to expose the dual ejection seat headrests, cockpit sills, and mechanical latch linkages.',
        ...plate('gemini-iii-gt-3-molly-brown', 'open-hatches')
      },
      {
        id: 'aft-gold-foil',
        category: 'engine',
        title: '16-Gore Sewn Gold Aft Foil Curtain',
        caption: 'Tail-on mechanical view of the stitched 16-gore gold thermal radiation shield, retro-adapter ring, and OAMS maneuvering thruster ports.',
        ...plate('gemini-iii-gt-3-molly-brown', 'aft-gold-foil')
      },
      {
        id: 'lr87-engines',
        category: 'engine',
        title: 'Twin LR87-AJ-7 Engines & Braided Plumbing',
        caption: 'Stage I Aerojet LR87-AJ-7 twin chamber bells with heat-tinted regenerative cooling bands, turbopump exhaust ducts, gimbal struts, and flex lines.',
        ...plate('gemini-iii-gt-3-molly-brown', 'lr87-engines')
      },
      {
        id: 'left-hatch-data-plate',
        category: 'cockpit',
        title: 'Left Hatch Sill, Data Plate & Sea Urchin',
        caption: 'Looking down into the commander’s station past the riveted MAC ST. LOUIS builder data plate, side console switchgear, and Sea Urchin experiment handle.',
        ...plate('gemini-iii-gt-3-molly-brown', 'left-hatch-data-plate')
      },
      {
        id: 'commander-panel',
        category: 'cockpit',
        title: 'Commander’s Instrument Panel & Console',
        caption: 'Grissom’s left-seat panel featuring the attitude director ball, abort handle, event and mission clocks, OAMS gauges, and center console.',
        ...plate('gemini-iii-gt-3-molly-brown', 'commander-panel')
      },
      {
        id: 'pilot-mdi-panel',
        category: 'cockpit',
        title: 'Pilot’s IBM MDI Computer Panel',
        caption: 'John Young’s right-hand panel carrying the IBM Manual Data Insertion unit, digital readout windows, environmental controls, and breaker array.',
        ...plate('gemini-iii-gt-3-molly-brown', 'pilot-mdi-panel')
      },
      {
        id: 'vycor-window',
        category: 'macro',
        title: 'Multi-Pane Vycor Window & Crew Nameplate',
        caption: 'Macro close-up through the tinted Vycor optical panes revealing V.I. GRISSOM and the NASA meatball patch inside the cabin, framed by riveted shingles.',
        ...plate('gemini-iii-gt-3-molly-brown', 'vycor-window')
      },
      {
        id: 'center-pedestal',
        category: 'macro',
        title: 'Center Pedestal Switches & Knurled Toggles',
        caption: 'Extreme close-up of guarded toggle switches, knurled selector caps, white-engraved legends, and recessed indicator bezels on the center pedestal.',
        ...plate('gemini-iii-gt-3-molly-brown', 'center-pedestal')
      }
    ]
  },

  x29a: {
    subtitle: 'Grumman X-29A Ship #1 (82-0003 / NASA 003) · Forward-Swept Wing Demonstrator',
    score: '7.6 / 10',
    scoreNote: 'Blind photorealism review · Includes Day ↔ Night cockpit study',
    lineage: {
      badge: 'Dryden X-Plane Lineage',
      links: [
        { id: 'x15a2', label: 'X-15A-2' },
        { id: 'nb52b', label: 'NB-52B Mothership' }
      ]
    },
    specs: [
      { label: 'Serial', value: 'USAF 82-0003 · NASA 003' },
      { label: 'Wingspan', value: '27 ft 2 in (−33.7° sweep)' },
      { label: 'Length', value: '48 ft 1 in (with nose boom)' },
      { label: 'Powerplant', value: 'GE F404-GE-400 (16,000 lbf)' },
      { label: 'Review', value: '7.6 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Starboard Front Three-Quarter',
        caption: 'Ship #1 on the ramp in DARPA / NASA / USAF Dryden markings, highlighting the close-coupled canards, F-5A nose, and forward-swept carbon-epoxy wing.',
        ...plate('x29a', 'front-quarter')
      },
      {
        id: 'top-planform',
        category: 'exterior',
        title: 'Forward-Swept Wing Planform',
        caption: 'Overhead planform revealing the 33.7-degree forward sweep, aeroelastically tailored composite wing skins, aft strakes, and flight-test nose boom.',
        ...plate('x29a', 'top-planform')
      },
      {
        id: 'port-profile',
        category: 'exterior',
        title: 'Port Side Profile',
        caption: 'Full side elevation tracing the F-5A forward fuselage spline into the area-ruled midbody, dorsal spine, and tall vertical stabilizer.',
        ...plate('x29a', 'port-profile')
      },
      {
        id: 'inflight-underside',
        category: 'exterior',
        title: 'In-Flight Clean Underside',
        caption: 'Gear-retracted belly view showing flush wheel doors, twin strake flaps, and clean intake lower lip geometry.',
        ...plate('x29a', 'inflight-underside')
      },
      {
        id: 'main-gear',
        category: 'engine',
        title: 'F-16-Derived Main Landing Gear Bay',
        caption: 'Close mechanical inspection of the articulated F-16 main gear strut, folding drag brace, scissor links, hydraulic flex hoses, and main gear door.',
        ...plate('x29a', 'main-gear')
      },
      {
        id: 'f404-nozzle',
        category: 'engine',
        title: 'GE F404-GE-400 Variable Exhaust Nozzle',
        caption: 'Aft view of the convergent-divergent turkey-feather nozzle petals flanked by the twin pitch-control strake flaps.',
        ...plate('x29a', 'f404-nozzle')
      },
      {
        id: 'cockpit-day-night',
        category: 'cockpit',
        title: 'Flight Test Cockpit — Day ↔ Night Backlighting',
        caption: 'Interactive comparison of the X-29A instrument panel in daylight and night flood/integral backlighting: ALPHA, YAW RATE, ALT, SCSS switches, L ENGINE, and EPU.',
        day: 'dossiers/x29a/cockpit-day.webp',
        night: 'dossiers/x29a/cockpit-night.webp',
        src: 'dossiers/x29a/cockpit-day.webp',
        thumb: 'dossiers/x29a/thumb-cockpit-day.webp'
      },
      {
        id: 'forward-fuselage',
        category: 'macro',
        title: 'Canopy, Martin-Baker Seat & Flush Stencils',
        caption: 'Close-up of the forward fuselage skin joints, frameless acrylic canopy reflection, Martin-Baker GRQ7A headbox, and crisp rescue stencils.',
        ...plate('x29a', 'forward-fuselage')
      }
    ]
  },

  nb52b: {
    subtitle: 'Boeing NB-52B "Balls 8" (USAF 52-0008 / NASA 008) · Launch Mothership',
    score: 'fly-family',
    scoreNote: 'Shared wing, fuselage & cockpit lineage linked to Boeing B-52H',
    lineage: {
      badge: 'fly-family · Base B-52H ↔ NB-52B',
      links: [
        { id: 'b52h', label: 'Boeing B-52H Base' },
        { id: 'x15a2', label: 'X-15A-2 Payload' }
      ]
    },
    specs: [
      { label: 'Serial', value: 'USAF 52-0008 · NASA 008' },
      { label: 'Wingspan', value: '185 ft 0 in' },
      { label: 'Powerplant', value: '8× P&W J57-P-19W turbojets' },
      { label: 'Modification', value: 'Starboard X-15 pylon & flap notch' },
      { label: 'Lineage', value: 'fly-family linked to B-52H' }
    ],
    views: [
      {
        id: 'starboard-front',
        category: 'exterior',
        title: 'Starboard Front Three-Quarter ("Balls 8")',
        caption: 'NASA 008 on the Edwards dry lake apron with fluorescent orange Dryden trim bands, tall early vertical tail, and starboard X-15 launch pylon.',
        ...plate('nb52b', 'starboard-front')
      },
      {
        id: 'starboard-aft-notch',
        category: 'exterior',
        title: 'Starboard Aft Quarter & X-15 Flap Notch',
        caption: 'Aft view detailing the bespoke inboard trailing-edge flap notch carved out to clear the vertical stabilizer of the X-15 rocket plane.',
        ...plate('nb52b', 'starboard-aft-notch')
      },
      {
        id: 'tall-fin',
        category: 'exterior',
        title: 'Early 48-Foot NASA 008 Fin in Grazing Light',
        caption: 'Raking light across the original tall B-52B vertical stabilizer, yellow NASA fin stripe, serial stencil 52-0008, and rudder hinge line.',
        ...plate('nb52b', 'tall-fin')
      },
      {
        id: 'inflight-underside',
        category: 'exterior',
        title: 'In-Flight Underside & Four Twin Pods',
        caption: 'Airborne ventral view showing all four paired J57 engine nacelles, external wing tanks, and the asymmetric starboard pylon fairing.',
        ...plate('nb52b', 'inflight-underside')
      },
      {
        id: 'j57-pylon',
        category: 'engine',
        title: 'Starboard J57 Twin Pod & X-15 Launch Pylon',
        caption: 'Close look at the inboard twin-pod J57 intakes, aerodynamic pylon strake, and heavy structural X-15 suspension hooks.',
        ...plate('nb52b', 'j57-pylon')
      },
      {
        id: 'quad-bicycle-gear',
        category: 'engine',
        title: 'Quad Bicycle Main Landing Gear Trucks',
        caption: 'Four steerable twin-wheel fuselage trucks engineered for crosswind crab landings, flanked by folding belly bay doors.',
        ...plate('nb52b', 'quad-bicycle-gear')
      },
      {
        id: 'flight-deck',
        category: 'cockpit',
        title: 'B-52 Flight Deck & 8-Lever Throttle Quadrant',
        caption: 'Elevated dual-pilot cockpit looking across the flight instruments and central eight-lever J57 throttle quadrant.',
        ...plate('nb52b', 'flight-deck')
      }
    ]
  },

  'uss-hornet-cvs-12': {
    subtitle: 'CVS-12 · Apollo 11 Recovery · July 1969',
    score: '8.1 / 10',
    scoreNote: 'First blind review of the Essex class family, 1 January 2027.',
    tabs: {
      engine: { label: 'Flight Deck', short: 'Deck', icon: 'collection/objects.svg#fly' },
      cockpit: { label: 'Bridge & Hangar', short: 'Inside', icon: 'collection/objects.svg#wings' }
    },
    lineage: {
      badge: 'fly-family · Essex Class',
      links: [
        { id: 'uss-randolph-cvs-15-starboard-bow', label: 'USS Randolph' },
        { id: 'uss-lake-champlain-cvs-39-starboard-bow', label: 'USS Lake Champlain' },
        { id: 'sh3d', label: 'Helicopter 66' }
      ]
    },
    specs: [
      { label: 'Mission', value: 'Apollo 11 · 24 July 1969' },
      { label: 'Length', value: '893 ft overall' },
      { label: 'Beam', value: '101 ft at the waterline' },
      { label: 'Mast', value: '190 ft above the water' },
      { label: 'Deck', value: 'Angled, with an enclosed bow' },
      { label: 'Inside', value: 'Walkable hangar, bridge and Pri-Fly' },
      { label: 'Review', value: '8.1 / 10 blind score' }
    ],
    views: [
      {
        id: 'port-bow',
        category: 'exterior',
        title: 'Port Bow & Angled Deck',
        caption: 'The landing area slants to port, so a jet that missed the wires could fly off again without hitting aircraft parked on the bow. At sea, the red part of the hull is under water.',
        ...photo('uss-hornet-cvs-12', 'port-bow')
      },
      {
        id: 'starboard-quarter',
        category: 'exterior',
        title: 'Starboard Quarter & Recovery Crane',
        caption: 'The lattice crane behind the island lifted Columbia aboard. Next to it, a deck-edge elevator carries aircraft to and from the hangar.',
        ...photo('uss-hornet-cvs-12', 'starboard-quarter')
      },
      {
        id: 'island',
        category: 'exterior',
        title: 'Island, Radars & Pri-Fly',
        caption: 'The green-windowed booth beside the 12 is Primary Flight Control, where the air boss ran the deck. Photographs show the pale dome on deck, but its purpose is uncertain.',
        ...photo('uss-hornet-cvs-12', 'island')
      },
      {
        id: 'catapults',
        category: 'engine',
        title: 'Catapults & Blast Deflectors',
        caption: 'Two hydraulic catapults launched aircraft over the bow. The raised blast deflectors are a sandbox addition. We found no record of them on Hornet.',
        ...photo('uss-hornet-cvs-12', 'catapults')
      },
      {
        id: 'bridge',
        category: 'cockpit',
        title: 'Navigation Bridge',
        caption: 'The ship’s wheel, brass compass stand and engine telegraph face the windows. You can take the helm in the game.',
        ...photo('uss-hornet-cvs-12', 'bridge')
      },
      {
        id: 'hangar',
        category: 'cockpit',
        title: 'Hangar & Quarantine Trailer',
        caption: 'Armstrong, Aldrin and Collins went straight from the helicopter into a converted trailer like this one. Its exact spot in the hangar is an estimate.',
        ...photo('uss-hornet-cvs-12', 'hangar')
      }
    ]
  },

  'uss-randolph-cvs-15-starboard-bow': {
    subtitle: 'CVS-15 · Liberty Bell 7 Recovery · July 1961',
    score: '8.1 / 10',
    scoreNote: 'First blind review of the Essex class family, 1 January 2027.',
    tabs: {
      engine: { label: 'Flight Deck', short: 'Deck', icon: 'collection/objects.svg#fly' },
      cockpit: { label: 'Bridge & Hangar', short: 'Inside', icon: 'collection/objects.svg#wings' }
    },
    lineage: {
      badge: 'fly-family · Essex Class',
      links: [
        { id: 'uss-hornet-cvs-12', label: 'USS Hornet' },
        { id: 'uss-lake-champlain-cvs-39-starboard-bow', label: 'USS Lake Champlain' },
        { id: 'liberty-bell-7-mercury-mr-4', label: 'Liberty Bell 7' }
      ]
    },
    specs: [
      { label: 'Mission', value: 'Mercury-Redstone 4 · 21 July 1961' },
      { label: 'Length', value: '893 ft, assumed from Hornet' },
      { label: 'Deck', value: 'Angled, with an enclosed bow' },
      { label: 'Arresting wires', value: 'Four' },
      { label: 'Inside', value: 'Walkable hangar, bridge and Pri-Fly' },
      { label: 'Review', value: '8.1 / 10 blind score' }
    ],
    views: [
      {
        id: 'port-bow',
        category: 'exterior',
        title: 'Port Bow & Enclosed Bow',
        caption: 'A refit in 1955 and 1956 closed in the bow up to the flight deck, which kept heavy seas out. The same work added the angled landing deck.',
        ...photo('uss-randolph-cvs-15-starboard-bow', 'port-bow')
      },
      {
        id: 'island',
        category: 'exterior',
        title: 'Island & Black Stack Cap',
        caption: 'The black band around the top of the stack is part of her 1961 paint. We have no close photographs of this island, so its fittings follow her sister ships.',
        ...photo('uss-randolph-cvs-15-starboard-bow', 'island')
      },
      {
        id: 'angled-deck',
        category: 'engine',
        title: 'Angled Landing Deck',
        caption: 'Aircraft landed between the white lines, which point to port of the bow. Dark tire marks show where they touched down.',
        ...photo('uss-randolph-cvs-15-starboard-bow', 'angled-deck')
      },
      {
        id: 'arresting-wires',
        category: 'engine',
        title: 'Four Arresting Wires',
        caption: 'A hook under the aircraft’s tail catches one of these wires. The lighted lens on the left guides pilots down, though Randolph may still have used a mirror in 1961.',
        ...photo('uss-randolph-cvs-15-starboard-bow', 'arresting-wires')
      },
      {
        id: 'pri-fly',
        category: 'cockpit',
        title: 'Primary Flight Control',
        caption: 'The air boss watched launches and landings from this booth high on the island. The raised chair looks straight down on the flight deck.',
        ...photo('uss-randolph-cvs-15-starboard-bow', 'pri-fly')
      },
      {
        id: 'hangar',
        category: 'cockpit',
        title: 'Hangar Deck',
        caption: 'The hangar runs 654 ft along the ship, under the flight deck. Two fire curtains can divide it into three bays.',
        ...photo('uss-randolph-cvs-15-starboard-bow', 'hangar')
      }
    ]
  },

  'uss-lake-champlain-cvs-39-starboard-bow': {
    subtitle: 'CVS-39 · Freedom 7 Recovery · May 1961',
    score: '8.1 / 10',
    scoreNote: 'First blind review of the Essex class family, 1 January 2027.',
    tabs: {
      engine: { label: 'Flight Deck', short: 'Deck', icon: 'collection/objects.svg#fly' },
      cockpit: { label: 'Bridge & Hangar', short: 'Inside', icon: 'collection/objects.svg#wings' }
    },
    lineage: {
      badge: 'fly-family · Essex Class',
      links: [
        { id: 'uss-hornet-cvs-12', label: 'USS Hornet' },
        { id: 'uss-randolph-cvs-15-starboard-bow', label: 'USS Randolph' },
        { id: 'freedom-7-mercury-mr-3', label: 'Freedom 7' }
      ]
    },
    specs: [
      { label: 'Mission', value: 'Mercury-Redstone 3 · 5 May 1961' },
      { label: 'Length', value: '888 ft, as launched' },
      { label: 'Deck', value: 'Straight, 108 ft wide, with an open bow' },
      { label: 'Arresting wires', value: 'Eight' },
      { label: 'Inside', value: 'Walkable hangar, bridge and Pri-Fly' },
      { label: 'Review', value: '8.1 / 10 blind score' }
    ],
    views: [
      {
        id: 'port-bow',
        category: 'exterior',
        title: 'Port Bow & Straight Deck',
        caption: 'Lake Champlain kept her straight flight deck while many of her sisters were rebuilt with angled ones. One of her three elevators sits on the port edge of the deck.',
        ...photo('uss-lake-champlain-cvs-39-starboard-bow', 'port-bow')
      },
      {
        id: 'open-bow',
        category: 'exterior',
        title: 'Open Bow Under the Flight Deck',
        caption: 'Steel posts hold the front of the flight deck above an open forecastle. Later refits closed in this space on Hornet and Randolph.',
        ...photo('uss-lake-champlain-cvs-39-starboard-bow', 'open-bow')
      },
      {
        id: 'island',
        category: 'exterior',
        title: 'Island & Window Bands',
        caption: 'Two bands of windows wrap around the front of the island. The flag bridge is behind the lower one, and the ship is steered from behind the upper one.',
        ...photo('uss-lake-champlain-cvs-39-starboard-bow', 'island')
      },
      {
        id: 'straight-deck',
        category: 'engine',
        title: 'Straight Flight Deck',
        caption: 'Aircraft landed over the stern, on the same strip they used for takeoff. Eight wires cross the landing area, just behind the after elevator.',
        ...photo('uss-lake-champlain-cvs-39-starboard-bow', 'straight-deck')
      },
      {
        id: 'ready-room',
        category: 'cockpit',
        title: 'Ready Room',
        caption: 'Pilots got their briefings in rooms like this one. The real ones were below the flight deck, and we moved this one into the island so you can walk through it.',
        ...photo('uss-lake-champlain-cvs-39-starboard-bow', 'ready-room')
      },
      {
        id: 'hangar',
        category: 'cockpit',
        title: 'Hangar Deck & Side Openings',
        caption: 'Three elevators linked the hangar to the flight deck. The wide opening on the right leads to the one on the port side.',
        ...photo('uss-lake-champlain-cvs-39-starboard-bow', 'hangar')
      }
    ]
  },

  'aircraft-ordnance': {
    subtitle: 'Twelve Shared Weapons & Racks · Sandbox',
    score: '8.8 / 10',
    scoreNote: 'First blind review, 1 January 2027.',
    tabs: {
      engine: { label: 'Fins, Gun & Racks', short: 'Mechanical', icon: 'collection/objects.svg#gear' }
    },
    lineage: {
      badge: 'Shared aircraft stores',
      links: [
        { id: 'f4j', label: 'F-4J Phantom II' },
        { id: 'f14a', label: 'F-14A Tomcat' },
        { id: 'a6a', label: 'A-6A Intruder' }
      ]
    },
    specs: [
      { label: 'Missiles', value: 'AIM-9L · AIM-7E · AIM-54A · AGM-65B' },
      { label: 'Bombs', value: 'Mk 82 · Mk 82 Snakeye · Mk 84' },
      { label: 'Pods', value: 'LAU-10 · LAU-68 · SUU-23/A' },
      { label: 'Racks', value: 'TER-9/A · MER-10/N' },
      { label: 'Use', value: 'Sandbox aircraft only' },
      { label: 'Review', value: '8.8 / 10 blind score' }
    ],
    views: [
      {
        id: 'air-to-air',
        category: 'exterior',
        title: 'Sidewinder, Sparrow & Phoenix',
        caption: 'From front to back, these are the heat-seeking AIM-9L, the radar-guided AIM-7E and the 13 ft AIM-54A. In Navy service, only the Tomcat carried the Phoenix.',
        ...photo('aircraft-ordnance', 'air-to-air')
      },
      {
        id: 'bombs',
        category: 'exterior',
        title: 'Mk 82 & Mk 84 Bombs',
        caption: 'The Mk 82 is a 500 lb bomb, and the Mk 84 at the back is a 2,000 lb one. The nearest Mk 82 has Snakeye fins, folded shut.',
        ...photo('aircraft-ordnance', 'bombs')
      },
      {
        id: 'maverick-rockets',
        category: 'exterior',
        title: 'Maverick & Rocket Pods',
        caption: 'The Maverick finds its target with a TV camera behind the glass nose. The white LAU-10 holds four 5 in rockets, and the LAU-68 holds seven smaller ones.',
        ...photo('aircraft-ordnance', 'maverick-rockets')
      },
      {
        id: 'snakeye',
        category: 'engine',
        title: 'Snakeye Fins, Folded & Open',
        caption: 'Four metal fins swing open after release and slow the bomb down. That gives a low-flying aircraft time to get clear of the blast.',
        ...photo('aircraft-ordnance', 'snakeye')
      },
      {
        id: 'gun-pod',
        category: 'engine',
        title: 'SUU-23/A Gun Pod',
        caption: 'Six 20 mm barrels spin inside the nose of the pod. In the game they fire 6,000 rounds a minute.',
        ...photo('aircraft-ordnance', 'gun-pod')
      },
      {
        id: 'racks',
        category: 'engine',
        title: 'Loaded Three- and Six-Bomb Racks',
        caption: 'The short TER-9/A holds three bombs, and the longer MER-10/N holds six. Here they carry plain Mk 82s and Snakeyes.',
        ...photo('aircraft-ordnance', 'racks')
      }
    ]
  }
};

// Related models for cards that have no dossier of their own.
window.DOWNRANGE_RELATED = {
  'dodge-d100-utiline-1967-cape-study': [{ id: 'lot-d100-chassis', label: 'D100 Chassis Cab' }],
  'm275-tractor-6-6-olive-finish': [{ id: 'lot-m35a2-chassis', label: 'M35A2 Chassis Cab' }],
  'clark-cortez-apollo-7-crew-transfer': [{ id: 'lot-p30-chassis', label: 'P30 Astrovan Base' }],
  'sh3d': [{ id: 'uss-hornet-cvs-12', label: 'USS Hornet' }],
  'f4j': [{ id: 'aircraft-ordnance', label: 'Aircraft Ordnance' }],
  'f14a': [{ id: 'aircraft-ordnance', label: 'Aircraft Ordnance' }],
  'a6a': [{ id: 'aircraft-ordnance', label: 'Aircraft Ordnance' }]
};
