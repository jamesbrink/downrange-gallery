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
  { id: 'night', label: 'After Dark', short: 'Night', icon: '#moon' },
  { id: 'variants', label: 'Variants', short: 'Variants', icon: '#branch' },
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
    subtitle: 'OV-102 · STS-1 · Build 158',
    score: '9.0 / 10',
    scoreNote: 'Blind review of build 158, 1 January 2027. Build 156 scored 7.8.',
    tabs: {
      macro: { label: 'Panels Up Close', short: 'Panels', icon: 'collection/objects.svg#inspect' }
    },
    lineage: {
      badge: 'Space Shuttle orbiters',
      links: [
        { id: 'sts-6', label: 'Challenger' },
        { id: 'sts-26', label: 'Discovery' },
        { id: 'sts-135', label: 'Atlantis' },
        { id: 'sts-134', label: 'Endeavour' },
        { id: 'engine-rs25', label: 'RS-25 Main Engine' }
      ]
    },
    specs: [
      { label: 'Mission', value: 'STS-1 · 12–14 April 1981' },
      { label: 'Crew', value: 'Young & Crippen' },
      { label: 'Size', value: '122 × 78 ft' },
      { label: 'Main engines', value: '3 × RS-25' },
      { label: 'Cabin', value: '1,485 working controls' },
      { label: 'Review', value: '9.0 / 10 blind score' }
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
        id: 'pilot',
        category: 'cockpit',
        title: 'Pilot’s station',
        caption: 'Bob Crippen’s seat on the right. It repeats the commander’s side, with its own attitude indicator and hand controller.',
        ...photo('sts-1', 'pilot')
      },
      {
        id: 'commander-launch',
        category: 'cockpit',
        title: 'Commander’s view at launch',
        caption: 'Sunlight crosses the panel as Columbia climbs. Bob Crippen’s orange suit shows at the right.',
        ...photo('sts-1', 'commander-launch')
      },
      {
        id: 'pilot-launch',
        category: 'cockpit',
        title: 'Pilot’s view at launch',
        caption: 'The same moment from the right-hand seat. The tall gauges at lower right cover the hydraulics and the auxiliary power units.',
        ...photo('sts-1', 'pilot-launch')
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
      },
      {
        id: 'aft-station',
        category: 'cockpit',
        title: 'Aft crew station',
        caption: 'Turn around from the pilots’ seats and this is the back wall. Two windows look out over the open payload bay.',
        ...photo('sts-1', 'aft-station')
      },
      {
        id: 'aft-desk',
        category: 'cockpit',
        title: 'Aft desk',
        caption: 'A fourth display and a third keyboard serve the crew once they are in orbit. The fuel cell and water supply controls are on the right.',
        ...photo('sts-1', 'aft-desk')
      },
      {
        id: 'l1',
        category: 'macro',
        title: 'Panel L1',
        caption: 'Cabin air, water cooling and fire suppression are at the commander’s left elbow.',
        ...photo('sts-1', 'l1')
      },
      {
        id: 'r1',
        category: 'macro',
        title: 'Panel R1',
        caption: 'The lines drawn between the switches show how power flows from the fuel cells to the main buses.',
        ...photo('sts-1', 'r1')
      },
      {
        id: 'r4',
        category: 'macro',
        title: 'Panel R4',
        caption: 'These switches control the brake heaters, hydraulics and main engine propellant valves.',
        ...photo('sts-1', 'r4')
      },
      {
        id: 'o6',
        category: 'macro',
        title: 'Panel O6',
        caption: 'Cabin light dimmers are on the left, and the star tracker and UHF radio are on the right.',
        ...photo('sts-1', 'o6')
      },
      {
        id: 'o8',
        category: 'macro',
        title: 'Panel O8',
        caption: 'The radar altimeter and microwave landing system switches are here. The crew needed both for the landing.',
        ...photo('sts-1', 'o8')
      },
      {
        id: 'o17',
        category: 'macro',
        title: 'Panel O17',
        caption: 'This small panel feeds power to the engine steering and signal electronics. The red spot marks a fire extinguisher port.',
        ...photo('sts-1', 'o17')
      },
      {
        id: 'forward-night',
        category: 'night',
        title: 'Forward flight deck at night',
        caption: 'With the lights down, the green displays and the lit lettering do the work. Stars show through the windows.',
        ...photo('sts-1', 'forward-night')
      },
      {
        id: 'c2-backlit',
        category: 'night',
        title: 'Keyboards and Panel C3, backlit',
        caption: 'Every label lights up from behind, so the crew can find a switch in the dark. The two keyboards talk to the computers.',
        ...photo('sts-1', 'c2-backlit')
      },
      {
        id: 'aft-backlit',
        category: 'night',
        title: 'Aft desk, backlit',
        caption: 'The same desk in shadow. The water supply diagram at lower right is easy to follow when it glows.',
        ...photo('sts-1', 'aft-backlit')
      },
      {
        id: 'aft-windows',
        category: 'night',
        title: 'Payload bay from orbit',
        caption: 'The open bay doors and radiators run away from the two back windows, against a black sky.',
        ...photo('sts-1', 'aft-windows')
      },
      {
        id: 'earth-overhead',
        category: 'night',
        title: 'Earth overhead',
        caption: 'Orbiters often flew with the payload bay facing Earth, which put the planet above the two roof windows.',
        ...photo('sts-1', 'earth-overhead')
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
    score: '9.6 / 10',
    scoreNote: 'Blind review of the whole C10 family after its rebuild, 1 January 2027. This body first passed at 9.1.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'lot-c10-fleetside', label: 'C10 Fleetside' },
        { id: 'lot-c10-followme', label: 'C10 Follow Me' },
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
      { label: 'Family', value: 'Two bodies built, six planned' },
      { label: 'Review', value: '9.6 / 10 blind score' }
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
    score: '9.6 / 10',
    scoreNote: 'Blind review of the whole D100 family after its rebuild, 1 January 2027. This body first passed at 8.7.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'lot-d100-utiline', label: 'D100 Utiline' },
        { id: 'lot-d100-sweptline', label: 'D100 Sweptline' },
        { id: 'lot-c10-chassis', label: 'Chevrolet C10 Chassis' },
        { id: 'lot-f100-chassis', label: 'Ford F-100 Chassis' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '114 in' },
      { label: 'Powerplant', value: '225 cu in Slant Six' },
      { label: 'Drivetrain', value: '3-speed column manual · rear-wheel drive' },
      { label: 'Suspension', value: 'Leaf springs · I-beam front axle' },
      { label: 'Family', value: 'Two bodies built, four planned' },
      { label: 'Review', value: '9.6 / 10 blind score' }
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
    score: '9.4 / 10',
    scoreNote: 'Blind review of the whole M35 family after its rebuild, 1 January 2027. This body first passed at 9.0.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'lot-m35a2-cargo', label: 'M35A2 Cargo Truck' },
        { id: 'lot-m49a2c-fueler', label: 'M49A2C Fuel Truck' },
        { id: 'm275-tractor-6-6-olive-finish', label: 'M275 Tractor' },
        { id: 'lot-hmmwv-chassis', label: 'HMMWV M998 Chassis' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '154 in to the center of the rear pair' },
      { label: 'Powerplant', value: '478 cu in LDT-465-1C multifuel turbo six' },
      { label: 'Drivetrain', value: '5-speed manual · 2-speed transfer case · 6×6' },
      { label: 'Tires', value: 'Ten, 9.00-20' },
      { label: 'Family', value: 'Two bodies built, three planned' },
      { label: 'Review', value: '9.4 / 10 blind score' }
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
    subtitle: '1983 Forward-Control Strip Chassis · Astrovan Base',
    score: '9.6 / 10',
    scoreNote: 'Blind review of the whole P30 family after its rebuild, 1 January 2027. This body first passed at 8.9.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'lot-p30-astrovan', label: 'NASA Astrovan' },
        { id: 'clark-cortez-apollo-7-crew-transfer', label: 'Apollo Crew Van' },
        { id: 'lot-c10-chassis', label: 'Chevrolet C10 Chassis' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '178 in' },
      { label: 'Powerplant', value: '454 cu in big-block V8' },
      { label: 'Drivetrain', value: 'Automatic · dual rear wheels' },
      { label: 'Fuel tank', value: '40 US gal' },
      { label: 'Family', value: 'Astrovan built, three bodies planned' },
      { label: 'Review', value: '9.6 / 10 blind score' }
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
    score: '9.6 / 10',
    scoreNote: 'Blind review of the whole Humvee family after its rebuild, 1 January 2027. This body first passed at 8.9.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'lot-hmmwv-patrol', label: 'HMMWV Patrol' },
        { id: 'lot-hmmwv-ambulance', label: 'HMMWV Ambulance' },
        { id: 'lot-m35a2-chassis', label: 'M35A2 Chassis' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '130 in' },
      { label: 'Powerplant', value: '6.2 L diesel V8' },
      { label: 'Drivetrain', value: '3-speed automatic · NP218 transfer case · 4×4' },
      { label: 'Clearance', value: '16 in under the axles' },
      { label: 'Family', value: 'Two bodies built, two planned' },
      { label: 'Review', value: '9.6 / 10 blind score' }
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
    score: '9.3 / 10',
    scoreNote: 'Blind review of the whole F-550 family after its rebuild, 1 January 2027. This body first passed at 8.6.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'lot-f550-utility', label: 'F-550 Crane Truck' },
        { id: 'lot-f550-rescue', label: 'F-550 Squad 1' },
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
      { label: 'Family', value: 'Two bodies built, two planned' },
      { label: 'Review', value: '9.3 / 10 blind score' }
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
    score: '9.3 / 10',
    scoreNote: 'Blind review of the whole Chevelle family after its rebuild, 1 January 2027. This body first passed at 8.9.',
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'lot-chevelle-sp14', label: 'Security Police SP-14' },
        { id: 'lot-chevelle-wagon', label: 'NASA Chevelle Wagon' },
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
      { label: 'Family', value: 'Two variants built, three planned' },
      { label: 'Review', value: '9.3 / 10 blind score' }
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

  'lot-p30-astrovan': {
    subtitle: '1983 Airstream Crew Coach · Kennedy Space Center',
    score: '9.6 / 10',
    scoreNote: 'Blind review of the whole P30 family after its rebuild, 1 January 2027. This body first passed at 8.8.',
    lineage: {
      badge: 'fly-family · P30 Bodies',
      links: [
        { id: 'lot-p30-chassis', label: 'GMC P30 Chassis' },
        { id: 'clark-cortez-apollo-7-crew-transfer', label: 'Apollo Crew Van' },
        { id: 'crew-study245-suits', label: 'Space Suits' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '178 in' },
      { label: 'Powerplant', value: '454 cu in big-block V8' },
      { label: 'Drivetrain', value: 'Automatic · dual rear wheels' },
      { label: 'Seats', value: 'Seven crew, one attendant, one driver' },
      { label: 'Livery', value: 'Late-shuttle markings, invented blue stripe' },
      { label: 'Review', value: '9.6 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter & Airstream Grille',
        caption: 'A blue stripe runs the length of the brushed aluminum body. That color is our own. The real coach wore red, white and blue.',
        ...photo('lot-p30-astrovan', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Rear Corner & Roof Ladder',
        caption: 'A ladder curves over the back corner to the roof, where two air conditioners sit between the hatches. The license plate reads NASA 1.',
        ...photo('lot-p30-astrovan', 'rear-quarter')
      },
      {
        id: 'entry',
        category: 'exterior',
        title: 'Crew Door & Folding Steps',
        caption: 'Steps fold down below the curbside door when it opens. The doorway is low, so you have to duck to get in.',
        ...photo('lot-p30-astrovan', 'entry')
      },
      {
        id: 'engine-open',
        category: 'engine',
        title: '454 V8 Between the Front Seats',
        caption: 'With the padded cover lifted away, the engine is right beside the driver. The black disc on top is the air cleaner.',
        ...photo('lot-p30-astrovan', 'engine-open')
      },
      {
        id: 'cabin',
        category: 'cockpit',
        title: 'Seven-Seat Crew Cabin',
        caption: 'Seven belted seats face each other across the aisle, with lockers overhead. The view runs forward to the windshield.',
        ...photo('lot-p30-astrovan', 'cabin')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'The gauges and column shifter come from the P30 chassis. The long blue cover beside the driver hides the engine.',
        ...photo('lot-p30-astrovan', 'driver-station')
      }
    ]
  },

  'lot-c10-fleetside': {
    subtitle: '1969 Short-Bed Pickup · Omaha Orange',
    score: '9.6 / 10',
    scoreNote: 'Blind review of the whole C10 family after its rebuild, 1 January 2027. This body first passed at 8.9.',
    lineage: {
      badge: 'fly-family · C10 Bodies',
      links: [
        { id: 'lot-c10-chassis', label: 'Chevrolet C10 Chassis' },
        { id: 'lot-c10-followme', label: 'C10 Follow Me' },
        { id: 'lot-f100-styleside', label: 'Ford F-100 Styleside' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '115 in' },
      { label: 'Powerplant', value: '350 cu in Turbo-Fire V8 · 255 hp gross' },
      { label: 'Drivetrain', value: '3-speed column manual · rear-wheel drive' },
      { label: 'Bed', value: '78¼ in, oak planks and bright strips' },
      { label: 'Paint', value: 'Omaha Orange, Chevrolet code 516' },
      { label: 'Review', value: '9.6 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Omaha Orange',
        caption: 'Chevrolet sold this orange in 1969 under code 516. Our exact shade is an estimate.',
        ...photo('lot-c10-fleetside', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Flat Sides & Chrome Bumper',
        caption: 'One bright strip runs from the front fender to the tailgate. The Florida plate number is made up.',
        ...photo('lot-c10-fleetside', 'rear-quarter')
      },
      {
        id: 'bed-open',
        category: 'exterior',
        title: 'Oak Bed With the Gate Down',
        caption: 'Bright metal strips cover the joints between the oak planks. Cargo slides on the strips instead of the wood.',
        ...photo('lot-c10-fleetside', 'bed-open')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '350 V8 Under the Hood',
        caption: 'The orange V8 is the same one as in the chassis cab. The hood tips back toward the windshield on two hinges.',
        ...photo('lot-c10-fleetside', 'hood-open')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station & Column Shift',
        caption: 'The three-speed shifter is on the steering column, which leaves the bench clear. The dash is painted to match the body.',
        ...photo('lot-c10-fleetside', 'driver-station')
      },
      {
        id: 'tailgate',
        category: 'macro',
        title: 'Stamped Tailgate',
        caption: 'CHEVROLET is pressed into the gate and picked out in black. The latch handle sits in the trim strip above the name.',
        ...photo('lot-c10-fleetside', 'tailgate')
      }
    ]
  },

  'lot-c10-followme': {
    subtitle: '1969 Airfield Escort · Yellow & Black Checks',
    score: '9.6 / 10',
    scoreNote: 'Blind review of the whole C10 family after its rebuild, 1 January 2027. This body first passed at 9.1.',
    lineage: {
      badge: 'fly-family · C10 Bodies',
      links: [
        { id: 'lot-c10-chassis', label: 'Chevrolet C10 Chassis' },
        { id: 'lot-c10-fleetside', label: 'C10 Fleetside' },
        { id: 'edwards-follow-me', label: 'F-150 Follow Me' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '115 in' },
      { label: 'Powerplant', value: '350 cu in Turbo-Fire V8 · 255 hp gross' },
      { label: 'Drivetrain', value: '3-speed column manual · rear-wheel drive' },
      { label: 'Sign', value: 'FOLLOW ME, two arrows, two amber lamps' },
      { label: 'Design', value: 'Fictional, based on USAF escort trucks' },
      { label: 'Review', value: '9.6 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Airfield Checks',
        caption: 'Yellow and black checks are easy to pick out from a cockpit. From the front you see the plain back of the sign.',
        ...photo('lot-c10-followme', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Sign, Checks & Plate',
        caption: 'The lettering faces backward, toward the aircraft that is following. The plate reads FM 107, a number we made up.',
        ...photo('lot-c10-followme', 'rear-quarter')
      },
      {
        id: 'sign',
        category: 'exterior',
        title: 'FOLLOW ME Sign, Day & Night',
        caption: 'Drag the slider to light the sign. The arrows tell the pilot which way to turn.',
        day: 'dossiers/lot-c10-followme/sign-day.jpg',
        night: 'dossiers/lot-c10-followme/sign-night.jpg',
        src: 'dossiers/lot-c10-followme/sign-day.jpg',
        thumb: 'dossiers/lot-c10-followme/thumb-sign-day.jpg'
      },
      {
        id: 'stowage',
        category: 'exterior',
        title: 'Chocks, Wands & Spare',
        caption: 'Wheel chocks, two orange wands and an extinguisher ride near the tailgate. The crew uses the chocks and wands once the aircraft is parked.',
        ...photo('lot-c10-followme', 'stowage')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '350 V8 Under the Hood',
        caption: 'Under the bright paint it is an ordinary C10. The V8 matches the one in the chassis cab.',
        ...photo('lot-c10-followme', 'hood-open')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'The cab matches the Fleetside, down to the column shifter. The checks carry on around the inside of the doors.',
        ...photo('lot-c10-followme', 'driver-station')
      },
      {
        id: 'beacon',
        category: 'macro',
        title: 'Roof Beacon & Radio Aerial',
        caption: 'The amber beacon helps pilots spot the truck on a busy airfield. The thin whip behind it is the radio aerial.',
        ...photo('lot-c10-followme', 'beacon')
      }
    ]
  },

  'lot-m35a2-cargo': {
    subtitle: '“Deuce-and-a-Half” 6×6 Cargo & Troop Carrier · Olive Drab',
    score: '9.4 / 10',
    scoreNote: 'Blind review of the whole M35 family after its rebuild, 1 January 2027. This body first passed at 8.8.',
    tabs: {
      cockpit: { label: 'Cargo Bed', short: 'Bed', icon: 'collection/objects.svg#passenger' }
    },
    lineage: {
      badge: 'fly-family · M35A2 Bodies',
      links: [
        { id: 'lot-m35a2-chassis', label: 'M35A2 Chassis' },
        { id: 'lot-m49a2c-fueler', label: 'M49A2C Fuel Truck' },
        { id: 'm275-tractor-6-6-olive-finish', label: 'M275 Tractor' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '154 in to the center of the rear pair' },
      { label: 'Powerplant', value: '478 cu in LDT-465-1C multifuel turbo six' },
      { label: 'Drivetrain', value: '5-speed manual · 2-speed transfer case · 6×6' },
      { label: 'Bed', value: '12 ft, with canvas over five bows' },
      { label: 'Seats', value: 'About six on each side' },
      { label: 'Review', value: '9.4 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter & Canvas Cover',
        caption: 'Ropes lace the canvas to hooks along the bed. Five bows hold it up from inside.',
        ...photo('lot-m35a2-cargo', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Tailgate Up, Curtain Rolled',
        caption: 'The back curtain is rolled and strapped out of the way. A folded ladder rides on the outside of the tailgate.',
        ...photo('lot-m35a2-cargo', 'rear-quarter')
      },
      {
        id: 'ladder',
        category: 'exterior',
        title: 'Tailgate Down, Ladder Out',
        caption: 'Chains hold the tailgate level. The ladder unfolds from it and reaches most of the way to the ground.',
        ...photo('lot-m35a2-cargo', 'ladder')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: 'Multifuel Turbo Six',
        caption: 'The pale green engine runs on diesel, gasoline or a mix. The side panels are off for this view.',
        ...photo('lot-m35a2-cargo', 'hood-open')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'The cab is all painted steel, and placards on the dash list the shift speeds. It matches the chassis truck.',
        ...photo('lot-m35a2-cargo', 'driver-station')
      },
      {
        id: 'benches',
        category: 'cockpit',
        title: 'Troop Benches Under Canvas',
        caption: 'Two slatted benches face each other along the bed. The boards behind them double as backrests and cargo sides.',
        ...photo('lot-m35a2-cargo', 'benches')
      },
      {
        id: 'open-bed',
        category: 'cockpit',
        title: 'Canvas Off, One Bench Folded',
        caption: 'Without the cover and bows, the bed can take taller loads. The bench on the far side is folded up against the boards.',
        ...photo('lot-m35a2-cargo', 'open-bed')
      }
    ]
  },

  'lot-m49a2c-fueler': {
    subtitle: '1,200-Gallon 6×6 Fuel Truck · U.S. Air Force',
    score: '9.4 / 10',
    scoreNote: 'Blind review of the whole M35 family after its rebuild, 1 January 2027. This body first passed at 8.9.',
    tabs: {
      engine: { label: 'Pump & Meters', short: 'Pump', icon: 'collection/objects.svg#valve' }
    },
    lineage: {
      badge: 'fly-family · M35A2 Bodies',
      links: [
        { id: 'lot-m35a2-chassis', label: 'M35A2 Chassis' },
        { id: 'lot-m35a2-cargo', label: 'M35A2 Cargo Truck' },
        { id: 'r5-refueler', label: 'R-5 Refueler' }
      ]
    },
    specs: [
      { label: 'Tank', value: '1,200 US gal in two compartments' },
      { label: 'Cargo', value: 'JP-4 jet fuel' },
      { label: 'Powerplant', value: '478 cu in LDT-465-1C multifuel turbo six' },
      { label: 'Drivetrain', value: '5-speed manual · 2-speed transfer case · 6×6' },
      { label: 'Delivery', value: 'Two hose reels, flow dial to 60 gal/min' },
      { label: 'Review', value: '9.4 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter & Warning Band',
        caption: 'The yellow band warns that the tank holds JP-4. That jet fuel was part gasoline, so it caught fire more easily than kerosene.',
        ...photo('lot-m49a2c-fueler', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Rear Cabinet & Ladder',
        caption: 'FLAMMABLE and NO SMOKING cover the cabinet doors. The ladder beside them leads up to the walkway.',
        ...photo('lot-m49a2c-fueler', 'rear-quarter')
      },
      {
        id: 'catwalk',
        category: 'exterior',
        title: 'Walkway & Tank Hatches',
        caption: 'Each hatch opens into one of the two compartments. The handrails fold down when nobody is up there.',
        ...photo('lot-m49a2c-fueler', 'catwalk')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: 'Multifuel Turbo Six',
        caption: 'This truck hauls jet fuel but can also burn some of it. Its engine accepts several fuels, like every M35A2.',
        ...photo('lot-m49a2c-fueler', 'hood-open')
      },
      {
        id: 'pump-cabinet',
        category: 'engine',
        title: 'Pump Cabinet Open',
        caption: 'Each side has its own hose reel and nozzle. The red pump at the bottom moves the fuel.',
        ...photo('lot-m49a2c-fueler', 'pump-cabinet')
      },
      {
        id: 'meters',
        category: 'engine',
        title: 'Flow & Pressure Dials',
        caption: 'The large dial shows gallons per minute, and the two small ones show pressure. The counter keeps a running total of fuel delivered.',
        ...photo('lot-m49a2c-fueler', 'meters')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'The cab is the same as the cargo truck’s. The long lever on the floor works the five-speed gearbox.',
        ...photo('lot-m49a2c-fueler', 'driver-station')
      }
    ]
  },

  'lot-hmmwv-patrol': {
    subtitle: 'Humvee 4×4 Four-Door Patrol · Army Green',
    score: '9.6 / 10',
    scoreNote: 'Blind review of the whole Humvee family after its rebuild, 1 January 2027. This body first passed at 8.5.',
    lineage: {
      badge: 'fly-family · HMMWV Bodies',
      links: [
        { id: 'lot-hmmwv-chassis', label: 'HMMWV Chassis' },
        { id: 'lot-hmmwv-ambulance', label: 'HMMWV Ambulance' },
        { id: 'crew-study245-duty', label: 'Security Forces' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '130 in' },
      { label: 'Powerplant', value: '6.2 L diesel V8' },
      { label: 'Drivetrain', value: '3-speed automatic · NP218 transfer case · 4×4' },
      { label: 'Seats', value: 'Four' },
      { label: 'Design', value: 'Fictional security fit, unarmed' },
      { label: 'Review', value: '9.6 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter & Soft Top',
        caption: 'A vinyl top replaces the hard roof of the base truck. The tube guard protects the grille and lamps.',
        ...photo('lot-hmmwv-patrol', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Spare Wheel & Whip Aerial',
        caption: 'The spare rides upright behind the tailgate. A tall radio aerial stands on the left rear corner.',
        ...photo('lot-hmmwv-patrol', 'rear-quarter')
      },
      {
        id: 'bed',
        category: 'exterior',
        title: 'Open Bed & Swinging Spare',
        caption: 'The spare has to swing aside before the tailgate can drop. Ribs in the floor stiffen the short bed.',
        ...photo('lot-hmmwv-patrol', 'bed')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: 'Diesel Under the Tilted Nose',
        caption: 'The hood, grille and lamps tip forward as one piece. That leaves the 6.2 liter diesel open from both sides.',
        ...photo('lot-hmmwv-patrol', 'hood-open')
      },
      {
        id: 'doors-open',
        category: 'cockpit',
        title: 'Left Doors Open',
        caption: 'Each of the four seats has its own door. The wide hump down the middle covers the engine and drivetrain.',
        ...photo('lot-hmmwv-patrol', 'doors-open')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'The wide tunnel keeps the driver and front passenger far apart. Two levers on top select the gears and the range.',
        ...photo('lot-hmmwv-patrol', 'driver-station')
      },
      {
        id: 'lightbar',
        category: 'macro',
        title: 'Amber & Blue Light Bar',
        caption: 'Blue lenses fill the middle, with amber at both ends. The bar sits on the soft top just behind the windshield.',
        ...photo('lot-hmmwv-patrol', 'lightbar')
      }
    ]
  },

  'lot-hmmwv-ambulance': {
    subtitle: 'Humvee 4×4 Maxi-Ambulance · Army Green',
    score: '9.6 / 10',
    scoreNote: 'Blind review of the whole Humvee family after its rebuild, 1 January 2027. This body first passed at 9.2.',
    tabs: {
      cockpit: { label: 'Patient Compartment', short: 'Inside', icon: 'collection/objects.svg#passenger' }
    },
    lineage: {
      badge: 'fly-family · HMMWV Bodies',
      links: [
        { id: 'lot-hmmwv-chassis', label: 'HMMWV Chassis' },
        { id: 'lot-hmmwv-patrol', label: 'HMMWV Patrol' },
        { id: 'lot-f550-rescue', label: 'F-550 Squad 1' }
      ]
    },
    specs: [
      { label: 'Patients', value: 'Four on litters' },
      { label: 'Medic', value: 'Jump seat at the front of the compartment' },
      { label: 'Powerplant', value: '6.2 L diesel V8' },
      { label: 'Drivetrain', value: '3-speed automatic · NP218 transfer case · 4×4' },
      { label: 'Size', value: '202 in long · 102 in tall' },
      { label: 'Review', value: '9.6 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter & Red Crosses',
        caption: 'The body reaches forward over the cab. The grille in its nose lets air through to the cooling equipment.',
        ...photo('lot-hmmwv-ambulance', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Rear Doors & Beacons',
        caption: 'A red beacon stands on each corner of the roof. The step below the doors is folded up for driving.',
        ...photo('lot-hmmwv-ambulance', 'rear-quarter')
      },
      {
        id: 'rear-doors',
        category: 'exterior',
        title: 'Doors Open, Step Down',
        caption: 'Both doors swing wide so litters can slide straight in. The right one has to open first.',
        ...photo('lot-hmmwv-ambulance', 'rear-doors')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: 'Diesel Under the Tilted Nose',
        caption: 'The hood still tips forward below the ambulance body. The engine is the same 6.2 liter diesel as in the other Humvees.',
        ...photo('lot-hmmwv-ambulance', 'hood-open')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'The cab keeps the standard Humvee dash and levers. A warning plate reminds the driver to set the parking brake.',
        ...photo('lot-hmmwv-ambulance', 'driver-station')
      },
      {
        id: 'ward',
        category: 'cockpit',
        title: 'Four-Litter Ward',
        caption: 'Two racks hold two litters each, with an aisle down the middle. Cabinets and lights line the ceiling.',
        ...photo('lot-hmmwv-ambulance', 'ward')
      },
      {
        id: 'litters',
        category: 'cockpit',
        title: 'Litters, Oxygen & Medic’s Seat',
        caption: 'Green oxygen bottles stand on a shelf near the top litter. The medic’s seat faces back toward the patients.',
        ...photo('lot-hmmwv-ambulance', 'litters')
      }
    ]
  },

  'lot-f550-utility': {
    subtitle: '2019 NASA Flight-Line Utility Truck · Oxford White',
    score: '9.3 / 10',
    scoreNote: 'Blind review of the whole F-550 family after its rebuild, 1 January 2027. This body first passed at 8.7.',
    tabs: {
      engine: { label: 'Crane & Workshop', short: 'Workshop', icon: 'collection/objects.svg#tools' }
    },
    lineage: {
      badge: 'fly-family · F-550 Bodies',
      links: [
        { id: 'lot-f550-chassis', label: 'Ford F-550 Chassis' },
        { id: 'lot-f550-rescue', label: 'F-550 Squad 1' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '169.3 in' },
      { label: 'Powerplant', value: '6.7 L Power Stroke turbo-diesel V8' },
      { label: 'Drivetrain', value: '6-speed automatic · 4×4' },
      { label: 'Crane', value: 'Turns, lifts and extends' },
      { label: 'Storage', value: 'Eight lockers with drawers, bins and shelves' },
      { label: 'Review', value: '9.3 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter & Folded Crane',
        caption: 'The crane rests along the passenger side while the truck is moving. A mesh screen protects the cab’s back window.',
        ...photo('lot-f550-utility', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Rear Deck & NASA Markings',
        caption: 'NASA FLIGHT LINE MAINTENANCE is painted on the lockers and tailgate. Floodlights on the corners help with night work.',
        ...photo('lot-f550-utility', 'rear-quarter')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '6.7 Liter Power Stroke Diesel',
        caption: 'Gas struts hold the hood up. The diesel, its two batteries and the air pipes match the chassis cab.',
        ...photo('lot-f550-utility', 'hood-open')
      },
      {
        id: 'crane',
        category: 'engine',
        title: 'Service Crane Extended',
        caption: 'The boom swings out over the side, tilts up and slides longer. A winch at its back end winds the cable.',
        ...photo('lot-f550-utility', 'crane')
      },
      {
        id: 'lockers',
        category: 'engine',
        title: 'Drawers, Bins & Shelves',
        caption: 'The two forward lockers are filled with drawers. Parts bins sit over the wheel, and the rear locker has open shelves.',
        ...photo('lot-f550-utility', 'lockers')
      },
      {
        id: 'workbench',
        category: 'engine',
        title: 'Open Deck & Bench Vise',
        caption: 'The tailgate folds down to meet the wide rear bumper. A blue vise is bolted to one corner for quick repairs.',
        ...photo('lot-f550-utility', 'workbench')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'The cab is the plain work version of the Super Duty. The radio and heater controls share one tall panel.',
        ...photo('lot-f550-utility', 'driver-station')
      }
    ]
  },

  'lot-f550-rescue': {
    subtitle: '2019 Edwards Quick-Attack Fire Truck · Red & White',
    score: '9.3 / 10',
    scoreNote: 'Blind review of the whole F-550 family after its rebuild, 1 January 2027. This body first passed at 9.0.',
    tabs: {
      engine: { label: 'Pump & Water', short: 'Pump', icon: 'collection/objects.svg#valve' },
      macro: { label: 'Rescue Gear', short: 'Gear', icon: 'collection/objects.svg#gear' }
    },
    lineage: {
      badge: 'fly-family · F-550 Bodies',
      links: [
        { id: 'lot-f550-chassis', label: 'Ford F-550 Chassis' },
        { id: 'lot-f550-utility', label: 'F-550 Crane Truck' },
        { id: 'edwards-crash-truck', label: 'P-4 Crash Truck' }
      ]
    },
    specs: [
      { label: 'Water', value: '300 US gal' },
      { label: 'Foam', value: '10 US gal of AFFF, estimated' },
      { label: 'Powerplant', value: '6.7 L Power Stroke turbo-diesel V8' },
      { label: 'Drivetrain', value: '6-speed automatic · 4×4' },
      { label: 'Equipment', value: 'Hose reel, water cannon, winch, air bottles' },
      { label: 'Review', value: '9.3 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter & Brush Guard',
        caption: 'A water cannon and a winch ride on the heavy front guard. The cab and running gear are the same as the F-550 chassis.',
        ...photo('lot-f550-rescue', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Rear Chevrons & Hose Reel',
        caption: 'Red and white stripes warn drivers coming up from behind. The hose reel sits above the water tank, next to the foam.',
        ...photo('lot-f550-rescue', 'rear-quarter')
      },
      {
        id: 'lights',
        category: 'exterior',
        title: 'Emergency Lights, Day & Night',
        caption: 'Drag the slider to turn on the lights. Red and white lamps cover the roof bar, the grille and the sides.',
        day: 'dossiers/lot-f550-rescue/lights-day.jpg',
        night: 'dossiers/lot-f550-rescue/lights-night.jpg',
        src: 'dossiers/lot-f550-rescue/lights-day.jpg',
        thumb: 'dossiers/lot-f550-rescue/thumb-lights-day.jpg'
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '6.7 Liter Power Stroke Diesel',
        caption: 'The hood opens behind the water cannon. The diesel drives the truck, while the pump on the deck has an engine of its own.',
        ...photo('lot-f550-rescue', 'hood-open')
      },
      {
        id: 'pump-deck',
        category: 'engine',
        title: 'Pump Deck & Hose Reel',
        caption: 'A small engine on the deck drives the pump. The hose wraps 22 times around the reel.',
        ...photo('lot-f550-rescue', 'pump-deck')
      },
      {
        id: 'pump-panel',
        category: 'engine',
        title: 'Pump Panel',
        caption: 'Blue marks the water intake. Red and amber mark the two hose outlets. The dial is posed at about 120 psi for this picture.',
        ...photo('lot-f550-rescue', 'pump-panel')
      },
      {
        id: 'monitor',
        category: 'engine',
        title: 'Bumper Water Cannon',
        caption: 'Firefighters call this nozzle a monitor. It turns to either side and tilts up and down.',
        ...photo('lot-f550-rescue', 'monitor')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'The water cannon is in view over the hood. The dash is the same as in the other F-550s.',
        ...photo('lot-f550-rescue', 'driver-station')
      },
      {
        id: 'lockers',
        category: 'macro',
        title: 'Air Bottles, Cones & Cases',
        caption: 'The front locker holds air bottles for breathing in smoke. Traffic cones and equipment cases fill the others.',
        ...photo('lot-f550-rescue', 'lockers')
      }
    ]
  },

  'lot-d100-utiline': {
    subtitle: '1967 Stepside Pickup · Turquoise & White',
    score: '9.6 / 10',
    scoreNote: 'Blind review of the whole D100 family after its rebuild, 1 January 2027. This body first passed at 8.4.',
    lineage: {
      badge: 'fly-family · D100 Bodies',
      links: [
        { id: 'lot-d100-chassis', label: '1967 Dodge D100 Chassis' },
        { id: 'lot-d100-sweptline', label: 'D100 Sweptline' },
        { id: 'ford-f-100-flareside-1957-60-tow-pickup-1', label: 'Ford F-100 Flareside' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '114 in' },
      { label: 'Powerplant', value: '225 cu in Slant Six' },
      { label: 'Drivetrain', value: '3-speed column manual · rear-wheel drive' },
      { label: 'Bed', value: '78⅛ × 54 in, hardwood planks and steel strips' },
      { label: 'Payload', value: '905 lb' },
      { label: 'Review', value: '9.6 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Turquoise & White',
        caption: 'The cab and front end come straight from the D100 chassis cab. Everything behind the cab is new.',
        ...photo('lot-d100-utiline', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Narrow Box & Round Fenders',
        caption: 'DODGE is pressed into the tailgate without paint. The black step bumper was an accessory.',
        ...photo('lot-d100-utiline', 'rear-quarter')
      },
      {
        id: 'bed-open',
        category: 'exterior',
        title: 'Plank Floor With the Gate Down',
        caption: 'Steel strips hold down the hardwood planks. We left the wood bare, though Dodge’s 1967 brochure shows it painted.',
        ...photo('lot-d100-utiline', 'bed-open')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '225 Slant Six',
        caption: 'The engine leans to one side, which keeps the hood low and leaves room for the intake pipes. Dodge used it in cars and trucks.',
        ...photo('lot-d100-utiline', 'hood-open')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'White Wheel & Column Shift',
        caption: 'The shift lever is on the column and the clutch is on the left. Heat, air, defrost and fan each have their own knob.',
        ...photo('lot-d100-utiline', 'driver-station')
      },
      {
        id: 'stepside',
        category: 'macro',
        title: 'Flared Fender & Side Step',
        caption: 'The step between the cab and the fender helps you reach into the box. Its diamond tread gives your boot some grip.',
        ...photo('lot-d100-utiline', 'stepside')
      },
      {
        id: 'chains',
        category: 'macro',
        title: 'Tailgate Chains',
        caption: 'A chain on each side holds the gate level. Each link is a separate part, so the chains fold up as the gate closes.',
        ...photo('lot-d100-utiline', 'chains')
      }
    ]
  },

  'lot-d100-sweptline': {
    subtitle: '1967 Wide-Box Pickup · Turquoise & White',
    score: '9.6 / 10',
    scoreNote: 'Blind review of the whole D100 family after its rebuild, 1 January 2027. This body first passed at 8.9.',
    lineage: {
      badge: 'fly-family · D100 Bodies',
      links: [
        { id: 'lot-d100-chassis', label: '1967 Dodge D100 Chassis' },
        { id: 'lot-d100-utiline', label: 'D100 Utiline' },
        { id: 'lot-c10-fleetside', label: 'Chevrolet C10 Fleetside' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '114 in' },
      { label: 'Powerplant', value: '225 cu in Slant Six' },
      { label: 'Drivetrain', value: '3-speed column manual · rear-wheel drive' },
      { label: 'Bed', value: '78⅛ × 70 in, ribbed steel floor' },
      { label: 'Payload', value: '855 lb' },
      { label: 'Review', value: '9.6 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Turquoise & White',
        caption: 'The Sweptline uses the same cab, grille and engine as the Utiline. Only the box behind the cab changes.',
        ...photo('lot-d100-sweptline', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'White DODGE Tailgate',
        caption: 'The letters are pressed into the gate and painted white. A handle in the recess above them opens it.',
        ...photo('lot-d100-sweptline', 'rear-quarter')
      },
      {
        id: 'beltline',
        category: 'exterior',
        title: 'Side Crease & Beltline',
        caption: 'One straight line runs from the door to the back of the box. The crease below it drops into a shallow V ahead of the tail lamp.',
        ...photo('lot-d100-sweptline', 'beltline')
      },
      {
        id: 'bed-open',
        category: 'exterior',
        title: 'Ribbed Steel Floor',
        caption: 'The floor is steel, with ribs that help cargo slide. There are 49 inches between the wheel housings.',
        ...photo('lot-d100-sweptline', 'bed-open')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '225 Slant Six',
        caption: 'The red valve cover shows how far the engine leans. The battery is up front on the passenger side.',
        ...photo('lot-d100-sweptline', 'hood-open')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'White Wheel & Column Shift',
        caption: 'The cab is the same as the Utiline’s. Heat, air, defrost and fan each have their own knob.',
        ...photo('lot-d100-sweptline', 'driver-station')
      },
      {
        id: 'gate-letters',
        category: 'macro',
        title: 'Letters From the Inside',
        caption: 'Open the gate and you can see the back of the stamping, so DODGE reads in reverse. Steel straps hold the gate level.',
        ...photo('lot-d100-sweptline', 'gate-letters')
      },
      {
        id: 'taillight',
        category: 'macro',
        title: 'Fluted Tail Lamp',
        caption: 'The tall red lens narrows at both ends like a teardrop. The round white lamp below it is for reversing.',
        ...photo('lot-d100-sweptline', 'taillight')
      }
    ]
  },

  'lot-chevelle-sp14': {
    subtitle: '1969 USAF Security Police Sedan · Blue & Ivory',
    score: '9.3 / 10',
    scoreNote: 'Blind review of the whole Chevelle family after its rebuild, 1 January 2027. This body first passed at 9.1.',
    lineage: {
      badge: 'fly-family · Chevelle Bodies',
      links: [
        { id: 'lot-malibu-sedan', label: '1969 Chevelle Malibu' },
        { id: 'lot-chevelle-wagon', label: 'NASA Chevelle Wagon' },
        { id: 'crew-study245-duty', label: 'Security Forces' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '116 in' },
      { label: 'Powerplant', value: '307 cu in Turbo-Fire V8 · 200 hp gross' },
      { label: 'Drivetrain', value: '3-speed automatic · rear-wheel drive' },
      { label: 'Police gear', value: 'Two beacons, siren, spotlight, UHF radio' },
      { label: 'Design', value: 'Fictional USAF fit on a real 1969 sedan' },
      { label: 'Review', value: '9.3 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Blue & Ivory',
        caption: 'Plain hubcaps and blackwall tires replace the Malibu’s dressier set. The chrome lamp at the edge of the windshield is the spotlight.',
        ...photo('lot-chevelle-sp14', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Twin Whip Aerials',
        caption: 'Two tall aerials on the rear fenders serve the radio. The plate reads USAF 69-1428, a number we made up.',
        ...photo('lot-chevelle-sp14', 'rear-quarter')
      },
      {
        id: 'patrol',
        category: 'exterior',
        title: 'Patrol Lights, Day & Night',
        caption: 'Drag the slider to switch on the beacons, the spotlight and all four headlamps. Red sits over the driver, blue over the passenger.',
        day: 'dossiers/lot-chevelle-sp14/patrol-day.jpg',
        night: 'dossiers/lot-chevelle-sp14/patrol-night.jpg',
        src: 'dossiers/lot-chevelle-sp14/patrol-day.jpg',
        thumb: 'dossiers/lot-chevelle-sp14/thumb-patrol-day.jpg'
      },
      {
        id: 'door-open',
        category: 'exterior',
        title: 'Security Police Shield',
        caption: 'The shield and the unit number are painted on both front doors. The badge design is fictional.',
        ...photo('lot-chevelle-sp14', 'door-open')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '307 Turbo-Fire V8',
        caption: 'Under the hood it is a stock Malibu. The orange small-block is the same engine as in the yellow sedan.',
        ...photo('lot-chevelle-sp14', 'hood-open')
      },
      {
        id: 'dash',
        category: 'cockpit',
        title: 'Dash & Radio, Day & Night',
        caption: 'Drag the slider to see the gauges glow teal. The radio and the siren switches share a bracket under the dash, with the microphone clipped beside them.',
        day: 'dossiers/lot-chevelle-sp14/dash-day.jpg',
        night: 'dossiers/lot-chevelle-sp14/dash-night.jpg',
        src: 'dossiers/lot-chevelle-sp14/dash-day.jpg',
        thumb: 'dossiers/lot-chevelle-sp14/thumb-dash-day.jpg'
      },
      {
        id: 'roof-lights',
        category: 'macro',
        title: 'Beacons & Siren',
        caption: 'Each dome holds a lamp that spins. The chrome drum between them is the siren speaker.',
        ...photo('lot-chevelle-sp14', 'roof-lights')
      }
    ]
  },

  'lot-chevelle-wagon': {
    subtitle: '1969 Station Wagon · NASA White',
    score: '9.3 / 10',
    scoreNote: 'Blind review of the whole Chevelle family after its rebuild, 1 January 2027. This body first passed at 9.2.',
    tabs: {
      cockpit: { label: 'Cargo Bay', short: 'Cargo', icon: 'collection/objects.svg#cargo' }
    },
    lineage: {
      badge: 'fly-family · Chevelle Bodies',
      links: [
        { id: 'lot-malibu-sedan', label: '1969 Chevelle Malibu' },
        { id: 'lot-chevelle-sp14', label: 'Security Police SP-14' },
        { id: 'edwards-dryden-front', label: 'NASA Building 4800' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '116 in' },
      { label: 'Powerplant', value: '307 cu in Turbo-Fire V8 · 200 hp gross' },
      { label: 'Drivetrain', value: '3-speed automatic · rear-wheel drive' },
      { label: 'Length', value: '207.9 in, 7 in longer than the sedan' },
      { label: 'Tailgate', value: 'Drops down or swings left, glass retracts' },
      { label: 'Design', value: 'Fictional NASA fit on a real 1969 wagon' },
      { label: 'Review', value: '9.3 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in NASA White',
        caption: 'From the nose to the front doors this is the Malibu sedan. The roof then carries on, level and smooth, to the tailgate.',
        ...photo('lot-chevelle-wagon', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Long Roof & Upright Tail Lamps',
        caption: 'The tail lamps stand on either side of the tailgate. The plate reads NASA FRC-69.',
        ...photo('lot-chevelle-wagon', 'rear-quarter')
      },
      {
        id: 'gate-drop',
        category: 'exterior',
        title: 'Tailgate Folded Down',
        caption: 'With the gate level, long loads can rest on it. The rear window has to slide down inside the gate first.',
        ...photo('lot-chevelle-wagon', 'gate-drop')
      },
      {
        id: 'gate-swing',
        category: 'exterior',
        title: 'Tailgate Swung Open',
        caption: 'The same gate also swings to the left on side hinges. That lets you step right up to the load.',
        ...photo('lot-chevelle-wagon', 'gate-swing')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '307 Turbo-Fire V8',
        caption: 'The wagon shares its 307 V8 with the sedan. Crossed links on each side hold the hood up.',
        ...photo('lot-chevelle-wagon', 'hood-open')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'The teal dash and the wood-rimmed wheel match the Malibu’s. A rubber mat covers the floor on the passenger side.',
        ...photo('lot-chevelle-wagon', 'driver-station')
      },
      {
        id: 'cargo',
        category: 'cockpit',
        title: 'Ribbed Cargo Floor',
        caption: 'The floor is flat from the gate to the back of the rear seat. The hump on the right covers a full-size spare wheel.',
        ...photo('lot-chevelle-wagon', 'cargo')
      },
      {
        id: 'emblem-rack',
        category: 'macro',
        title: 'NASA Emblem & Roof Rack',
        caption: 'The blue NASA emblem sits over the words Flight Research Center. A chrome rack covers the back half of the roof.',
        ...photo('lot-chevelle-wagon', 'emblem-rack')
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
    subtitle: 'GT-3 "Molly Brown" & Titan II GLV-3 · Revision 31',
    score: '9.0 / 10',
    scoreNote: 'Blind review of revision 31, 31 December 2026, across exterior, engines and cockpit. Revision 30 scored 8.4.',
    tabs: {
      macro: { label: 'Panels Up Close', short: 'Panels', icon: 'collection/objects.svg#inspect' }
    },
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
      { label: 'Launch Vehicle', value: 'Titan II GLV-3 · LR87-7 & LR91-7' },
      { label: 'Hull Skin', value: 'Beaded René 41 shingles' },
      { label: 'Review', value: '9.0 / 10 blind score' }
    ],
    views: [
      {
        id: 'spacecraft-quarter',
        category: 'exterior',
        title: 'Reentry Module & White Adapter',
        caption: 'The black reentry module stands on its white adapter, as it rode on top of the launch vehicle. UNITED STATES and the flag run down the commander’s side of the cone.',
        ...photo('gemini-iii-gt-3-molly-brown', 'spacecraft-quarter')
      },
      {
        id: 'glv3-stack',
        category: 'exterior',
        title: 'Gemini III on Titan II GLV-3',
        caption: 'The whole stack, from the first-stage engines to the spacecraft’s nose. UNITED STATES runs down the first stage, and the white adapter joins the spacecraft to the second.',
        ...photo('gemini-iii-gt-3-molly-brown', 'glv3-stack')
      },
      {
        id: 'open-hatches',
        category: 'exterior',
        title: 'Both Crew Hatches Open',
        caption: 'Each hatch swings out on hinges along its outer edge and carries its own window. The two ejection seats sit empty below the open sills.',
        ...photo('gemini-iii-gt-3-molly-brown', 'open-hatches')
      },
      {
        id: 'aft-gold-foil',
        category: 'engine',
        title: 'Gold Foil Over the Adapter’s Aft End',
        caption: 'Seen from below, sixteen sewn gores of gold film close the back of the white adapter. On the launch vehicle this end sat on top of the second stage.',
        ...photo('gemini-iii-gt-3-molly-brown', 'aft-gold-foil')
      },
      {
        id: 'lr87-engines',
        category: 'engine',
        title: 'LR87 Engine Under the First Stage',
        caption: 'The first stage’s LR87 has two thrust chambers, hung on a frame below the stage’s aft end. Pumps, exhaust ducts and braided lines wrap round them.',
        ...photo('gemini-iii-gt-3-molly-brown', 'lr87-engines')
      },
      {
        id: 'left-hatch-data-plate',
        category: 'cockpit',
        title: 'Inside the Commander’s Hatch',
        caption: 'Grissom’s hatch stands open above his empty seat, hinged along its outer edge. The banded cylinder by its window is the sea urchin egg experiment, and a small data plate near the free edge identifies the left hatch of spacecraft 3.',
        ...photo('gemini-iii-gt-3-molly-brown', 'left-hatch-data-plate')
      },
      {
        id: 'commander-panel',
        category: 'cockpit',
        title: 'Commander’s Instrument Panel',
        caption: 'Grissom’s panel from his seat. The attitude ball sits above the rate-of-descent and altitude dials and the red DROGUE switch, and Young’s panel lies beyond the center panel and pedestal.',
        ...photo('gemini-iii-gt-3-molly-brown', 'commander-panel')
      },
      {
        id: 'pilot-mdi-panel',
        category: 'cockpit',
        title: 'Pilot’s Panel & Data Keypad',
        caption: 'John Young’s side has the second attitude ball and a GMT clock. The keypad and the ADDRESS and MESSAGE windows load numbers into the spacecraft’s computer, beside the wire-guarded breaker panel.',
        ...photo('gemini-iii-gt-3-molly-brown', 'pilot-mdi-panel')
      },
      {
        id: 'vycor-window',
        category: 'macro',
        title: 'Commander’s Window & Stamped Ribs',
        caption: 'Stamped ribs press into the black shingles beside the commander’s window. Through the glass, the nameplate on Grissom’s suit reads V.I. GRISSOM, next to his NASA patch.',
        ...photo('gemini-iii-gt-3-molly-brown', 'vycor-window')
      },
      {
        id: 'center-pedestal',
        category: 'macro',
        title: 'Retro Switches & Center Pedestal',
        caption: 'The retro switches head the center panel, with a guard ring round MAN FIRE RETRO. Below them the pedestal groups the platform, computer, attitude-control, rate-gyro and RCS switches.',
        ...photo('gemini-iii-gt-3-molly-brown', 'center-pedestal')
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
  },

  'edwards-exchange': {
    subtitle: 'Building 6001 · Edwards Department Store',
    score: '7.76 / 10',
    scoreNote: 'Blind review of the rebuilt interior, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside the Store', short: 'Inside', icon: 'collection/objects.svg#cart' },
      macro: { label: 'Stock Room', short: 'Stock', icon: 'collection/objects.svg#cargo' }
    },
    lineage: {
      badge: 'Edwards AFB · Town',
      links: [
        { id: 'edwards-commissary', label: 'Commissary' },
        { id: 'edwards-lanes', label: 'High Desert Lanes' },
        { id: 'edwards-burger', label: 'Burger King' },
        { id: 'edwards-coffee', label: 'Starbucks' },
        { id: 'edwards-town', label: 'Fitzgerald Boulevard' },
        { id: 'lot-cts-v', label: 'Cadillac CTS-V' }
      ]
    },
    specs: [
      { label: 'Footprint', value: 'About 290 × 260 ft' },
      { label: 'Entrances', value: 'Main store and food court' },
      { label: 'Departments', value: 'Clothing, housewares, food court, shops' },
      { label: 'Layout', value: 'Interior, brands and prices are invented' },
      { label: 'Review', value: '7.76 / 10 blind score' }
    ],
    views: [
      {
        id: 'storefront',
        category: 'exterior',
        title: 'Main Entrance, Day & Night',
        caption: 'Drag the slider to see the entrance after dark. The glass front juts out under the red and blue Exchange sign.',
        day: 'dossiers/edwards-exchange/storefront-day.jpg',
        night: 'dossiers/edwards-exchange/storefront-night.jpg',
        src: 'dossiers/edwards-exchange/storefront-day.jpg',
        thumb: 'dossiers/edwards-exchange/thumb-storefront-day.jpg'
      },
      {
        id: 'overview',
        category: 'exterior',
        title: 'Two Entrances on One Walk',
        caption: 'The main store is on the right and the food court is at the far end. A covered walk joins them.',
        ...photo('edwards-exchange', 'overview')
      },
      {
        id: 'lobby',
        category: 'cockpit',
        title: 'Lobby & Directory',
        caption: 'The blue board lists every department. Carts are on the right, with order pick-up on the left.',
        ...photo('edwards-exchange', 'lobby')
      },
      {
        id: 'main-aisle',
        category: 'cockpit',
        title: 'Main Aisle',
        caption: 'A wide tiled aisle runs from the entrance to the stock room doors. Side aisles branch off to each department.',
        ...photo('edwards-exchange', 'main-aisle')
      },
      {
        id: 'clothing',
        category: 'cockpit',
        title: 'Clothing',
        caption: 'Shirts and jackets hang on round racks over gray carpet. Folded clothes are stacked on the tables.',
        ...photo('edwards-exchange', 'clothing')
      },
      {
        id: 'housewares',
        category: 'cockpit',
        title: 'Housewares',
        caption: 'Cookware, coffee makers and lamps fill both sides of this aisle. The brands are made up.',
        ...photo('edwards-exchange', 'housewares')
      },
      {
        id: 'checkouts',
        category: 'cockpit',
        title: 'Checkouts',
        caption: 'The lanes are numbered overhead. Shelves between them hold the last-minute buys.',
        ...photo('edwards-exchange', 'checkouts')
      },
      {
        id: 'food-court',
        category: 'cockpit',
        title: 'Food Court',
        caption: 'Wood slats hang over the tables. The Grill and Island counters share the back wall.',
        ...photo('edwards-exchange', 'food-court')
      },
      {
        id: 'shops',
        category: 'cockpit',
        title: 'Small Shops',
        caption: 'A phone shop, an optician and a barber face the food court. The phones on the nearest table are on display stands.',
        ...photo('edwards-exchange', 'shops')
      },
      {
        id: 'stock-doors',
        category: 'macro',
        title: 'Stock Room Doors',
        caption: 'Both pairs of doors swing into the stock room. Their small windows help people avoid a collision.',
        ...photo('edwards-exchange', 'stock-doors')
      },
      {
        id: 'stockroom',
        category: 'macro',
        title: 'Stock Room',
        caption: 'Tall racks hold boxed goods behind the sales floor. A cart is loaded and ready to go out.',
        ...photo('edwards-exchange', 'stockroom')
      }
    ]
  },

  'edwards-commissary': {
    subtitle: 'Building 6000 · Edwards Grocery Store',
    score: '8.4 / 10',
    scoreNote: 'Blind review of the rebuilt store, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside the Store', short: 'Inside', icon: 'collection/objects.svg#cart' },
      macro: { label: 'Receiving & Stock Room', short: 'Receiving', icon: 'collection/objects.svg#cargo' }
    },
    lineage: {
      badge: 'Edwards AFB · Town',
      links: [
        { id: 'edwards-exchange', label: 'Base Exchange' },
        { id: 'edwards-dining', label: 'Joshua Tree Dining' },
        { id: 'edwards-lodging', label: 'High Desert Inn' },
        { id: 'edwards-town', label: 'Fitzgerald Boulevard' }
      ]
    },
    specs: [
      { label: 'Checkouts', value: 'Eight staffed, six self-service' },
      { label: 'Departments', value: 'Grocery, frozen, produce, deli, bakery, meat' },
      { label: 'Doors', value: '15 leaves in five sets, all working' },
      { label: 'Layout', value: 'Interior, brands and prices are invented' },
      { label: 'Review', value: '8.4 / 10 blind score' }
    ],
    views: [
      {
        id: 'storefront',
        category: 'exterior',
        title: 'Storefront, Day & Night',
        caption: 'Drag the slider to light the COMMISSARY letters. After dark the checkouts show clearly through the front windows.',
        day: 'dossiers/edwards-commissary/storefront-day.jpg',
        night: 'dossiers/edwards-commissary/storefront-night.jpg',
        src: 'dossiers/edwards-commissary/storefront-day.jpg',
        thumb: 'dossiers/edwards-commissary/thumb-storefront-day.jpg'
      },
      {
        id: 'window',
        category: 'exterior',
        title: 'Through the Front Windows',
        caption: 'The glass is clear from both sides. Rows of carts wait in the lobby, with the checkouts behind them.',
        ...photo('edwards-commissary', 'window')
      },
      {
        id: 'lobby',
        category: 'cockpit',
        title: 'Entrance Lobby',
        caption: 'From inside you can see out to the parking lot. The sliding doors open as you walk up.',
        ...photo('edwards-commissary', 'lobby')
      },
      {
        id: 'hall',
        category: 'cockpit',
        title: 'Sales Floor',
        caption: 'Tile leads to the checkouts and wood flooring to the produce. Steel joists and air ducts are left open overhead.',
        ...photo('edwards-commissary', 'hall')
      },
      {
        id: 'aisle',
        category: 'cockpit',
        title: 'Grocery Aisle',
        caption: 'Shelves of canned and boxed food run toward the back of the store. Every brand on them is made up.',
        ...photo('edwards-commissary', 'aisle')
      },
      {
        id: 'frozen',
        category: 'cockpit',
        title: 'Frozen Food Aisle',
        caption: 'LED strips light the freezers from inside. You can see the packages through each glass door.',
        ...photo('edwards-commissary', 'frozen')
      },
      {
        id: 'produce',
        category: 'cockpit',
        title: 'Produce',
        caption: 'Apples and tomatoes are piled on wooden tables. Chilled greens and drinks line the wall.',
        ...photo('edwards-commissary', 'produce')
      },
      {
        id: 'deli',
        category: 'cockpit',
        title: 'Deli & Bakery',
        caption: 'Salads sit behind curved glass at the deli. The ovens are on the back wall, next to the bakery counter.',
        ...photo('edwards-commissary', 'deli')
      },
      {
        id: 'meat',
        category: 'cockpit',
        title: 'Meat Cases',
        caption: 'Open coolers along the wall hold wrapped cuts of meat. Low freezer chests stand in the aisle.',
        ...photo('edwards-commissary', 'meat')
      },
      {
        id: 'checkouts',
        category: 'cockpit',
        title: 'Checkouts',
        caption: 'Numbered signs mark the eight lanes. The self-service tills are on the right.',
        ...photo('edwards-commissary', 'checkouts')
      },
      {
        id: 'receiving',
        category: 'macro',
        title: 'Receiving Side, Day & Night',
        caption: 'Drag the slider to switch on the wall lamps and the lot light. Deliveries come in through the roll-up door.',
        day: 'dossiers/edwards-commissary/receiving-day.jpg',
        night: 'dossiers/edwards-commissary/receiving-night.jpg',
        src: 'dossiers/edwards-commissary/receiving-day.jpg',
        thumb: 'dossiers/edwards-commissary/thumb-receiving-day.jpg'
      },
      {
        id: 'stockroom',
        category: 'macro',
        title: 'Stock Room',
        caption: 'Pallets come off the truck and wait here. The white box at the back is the walk-in cooler.',
        ...photo('edwards-commissary', 'stockroom')
      }
    ]
  },

  'edwards-lodging': {
    subtitle: 'Building 5602 · Base Lodging',
    score: '8.8 / 10',
    scoreNote: 'Blind review of the rebuilt inn, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Edwards AFB · Town',
      links: [
        { id: 'edwards-dining', label: 'Joshua Tree Dining' },
        { id: 'edwards-exchange', label: 'Base Exchange' },
        { id: 'edwards-museum', label: 'Flight Test Museum' },
        { id: 'edwards-town', label: 'Fitzgerald Boulevard' }
      ]
    },
    specs: [
      { label: 'Footprint', value: 'About 139 × 253 ft' },
      { label: 'Rooms', value: '16, numbered 101 to 116' },
      { label: 'From photographs', value: 'Entrance screens and LODGING sign' },
      { label: 'Invented', value: 'Lobby, rooms and furniture' },
      { label: 'Review', value: '8.8 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Entrance & Lodging Sign',
        caption: 'The block screens and the tall LODGING sign come from a photograph of the real inn. A ramp leads up to the door beside them.',
        ...photo('edwards-lodging', 'front')
      },
      {
        id: 'reception',
        category: 'cockpit',
        title: 'Front Desk & Business Corner',
        caption: 'Clocks hang behind the desk, and two computers sit in the business corner. A sign points the way to rooms 101 to 116.',
        ...photo('edwards-lodging', 'reception')
      },
      {
        id: 'lounge',
        category: 'cockpit',
        title: 'Guest Lounge',
        caption: 'Sofas and armchairs line the left side, with tables on the right. A television hangs over the fireplace at the far end.',
        ...photo('edwards-lodging', 'lounge')
      },
      {
        id: 'room',
        category: 'cockpit',
        title: 'Guest Room',
        caption: 'The window looks out over the desert. Below it is the room’s own heating and cooling unit.',
        ...photo('edwards-lodging', 'room')
      },
      {
        id: 'bathroom',
        category: 'cockpit',
        title: 'Sliding Bathroom Door',
        caption: 'The wooden door slides along a rail, so it never swings into the room. The television greets each guest with the breakfast hours.',
        ...photo('edwards-lodging', 'bathroom')
      },
      {
        id: 'corridor',
        category: 'cockpit',
        title: 'Corridor From Room 101',
        caption: 'All sixteen rooms open off this one corridor. Desert pictures hang between the wall lights.',
        ...photo('edwards-lodging', 'corridor')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Front Door After Dark',
        caption: 'The sign lights up and small lamps shine on the block walls. Through the glass doors you can see into the lobby.',
        ...photo('edwards-lodging', 'night')
      }
    ]
  },
  'edwards-dining': {
    subtitle: 'Building 2412 · Joshua Tree Inn',
    score: '8.8 / 10',
    scoreNote: 'Blind review, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Edwards AFB · Town',
      links: [
        { id: 'edwards-lodging', label: 'High Desert Inn' },
        { id: 'edwards-commissary', label: 'Commissary' },
        { id: 'edwards-exchange', label: 'Base Exchange' },
        { id: 'edwards-town', label: 'Fitzgerald Boulevard' }
      ]
    },
    specs: [
      { label: 'Footprint', value: 'About 275 × 105 ft' },
      { label: 'Serving', value: 'Five stations' },
      { label: 'Seating', value: 'Loose tables and booths' },
      { label: 'Invented', value: 'Menus and floor plan' },
      { label: 'Review', value: '8.8 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Front Entrance & Stone Sign',
        caption: 'A red metal roof runs the length of the building. The number 2412 stands on the stone pillar beside the sign.',
        ...photo('edwards-dining', 'front')
      },
      {
        id: 'window',
        category: 'exterior',
        title: 'Looking In Through the Glass',
        caption: 'The windows are clear, so the booths and lamps inside show from the walk.',
        ...photo('edwards-dining', 'window')
      },
      {
        id: 'hall',
        category: 'cockpit',
        title: 'Dining Hall',
        caption: 'Loose tables fill the floor and booths stand behind them. Low walls topped with plants break up the long room.',
        ...photo('edwards-dining', 'hall')
      },
      {
        id: 'hot-line',
        category: 'cockpit',
        title: 'Hot Line',
        caption: 'Hot food sits behind a glass guard, with a rail in front for your tray. Openings in the tiled wall lead back to the kitchen.',
        ...photo('edwards-dining', 'hot-line')
      },
      {
        id: 'salad-bar',
        category: 'cockpit',
        title: 'Salad Bar & Drinks',
        caption: 'The salad bar stands in the middle of the floor, so people can use both sides. Drinks and the tray return are farther along.',
        ...photo('edwards-dining', 'salad-bar')
      },
      {
        id: 'x15-booths',
        category: 'cockpit',
        title: 'Booths & the X-15',
        caption: 'Pictures of Edwards aircraft hang around the walls. This one shows the North American X-15.',
        ...photo('edwards-dining', 'x15-booths')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Dining Hall After Dark',
        caption: 'The lit windows show the whole front of the hall. Small lamps shine down the walls and on the sign.',
        ...photo('edwards-dining', 'night')
      }
    ]
  },
  'edwards-museum': {
    subtitle: 'Building 5295 · By the West Gate',
    score: '8.5 / 10',
    scoreNote: 'Blind review, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Edwards AFB · West Gate',
      links: [
        { id: 'x15a2', label: 'X-15A-2' },
        { id: 'sr71', label: 'SR-71' },
        { id: 'x29a', label: 'X-29A' },
        { id: 'edwards-lodging', label: 'High Desert Inn' }
      ]
    },
    specs: [
      { label: 'Hall', value: 'About 100 × 121 ft' },
      { label: 'Centerpiece', value: 'Full-size X-1 replica' },
      { label: 'Theater', value: '40 seats' },
      { label: 'Invented', value: 'Lobby, plaza and displays' },
      { label: 'Review', value: '8.5 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Plaza & Flags',
        caption: 'The California, United States and Air Force flags fly over the plaza. Tall windows look straight into the lobby.',
        ...photo('edwards-museum', 'front')
      },
      {
        id: 'hangar-open',
        category: 'exterior',
        title: 'Hangar Doors Open',
        caption: 'The exhibits stand in a hangar behind the entrance. Its red doors slide apart, which makes room to move big pieces in.',
        ...photo('edwards-museum', 'hangar-open')
      },
      {
        id: 'lobby',
        category: 'cockpit',
        title: 'Lobby Mural & Compass',
        caption: 'The mural tells the story of flight test from the early years to today. A compass rose is set into the floor.',
        ...photo('edwards-museum', 'lobby')
      },
      {
        id: 'admissions',
        category: 'cockpit',
        title: 'Admissions & Store',
        caption: 'One counter sells both tickets and souvenirs. Jackets, caps and models fill the shelves behind it.',
        ...photo('edwards-museum', 'admissions')
      },
      {
        id: 'hall',
        category: 'cockpit',
        title: 'Main Hall',
        caption: 'Banners mark famous years in flight test, among them 1947 for the X-1 and 1959 for the X-15. The orange X-1 hangs from the roof.',
        ...photo('edwards-museum', 'hall')
      },
      {
        id: 'x1-j79',
        category: 'cockpit',
        title: 'X-1 Above a J79',
        caption: 'The jet engine on the yellow stand is a J79, the type that powered the F-104 and the F-4. The X-1 above it flew on rocket power.',
        ...photo('edwards-museum', 'x1-j79')
      },
      {
        id: 'flight-stage',
        category: 'cockpit',
        title: 'X-15, XB-70 & Shuttle',
        caption: 'Three scale models share one long stage. The panels behind them cover flights to the edge of space and landings on the dry lake.',
        ...photo('edwards-museum', 'flight-stage')
      },
      {
        id: 'sr-71',
        category: 'cockpit',
        title: 'SR-71 Blackbird',
        caption: 'The panel gives the speed record of 2,193 mph, set in July 1976. The model stands below it.',
        ...photo('edwards-museum', 'sr-71')
      },
      {
        id: 'rockets-jets',
        category: 'cockpit',
        title: 'Rockets & Jets Side by Side',
        caption: 'A large nozzle and a four-chamber rocket engine stand next to each other. The chart on the far wall lists first flights at Edwards.',
        ...photo('edwards-museum', 'rockets-jets')
      },
      {
        id: 'theater',
        category: 'cockpit',
        title: 'Theater',
        caption: 'Forty seats face the screen. The title picture is a B-52 at sunset.',
        ...photo('edwards-museum', 'theater')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Museum After Dark',
        caption: 'The white letters over the entrance light up, and the mural shows through the lobby windows.',
        ...photo('edwards-museum', 'night')
      },
      {
        id: 'hall-night',
        category: 'night',
        title: 'Main Hall After Hours',
        caption: 'The roof lamps take over once the skylights go dark. The J79 on its yellow stand is in front.',
        ...photo('edwards-museum', 'hall-night')
      }
    ]
  },
  'edwards-hangar-1600': {
    subtitle: 'Air Force Flight Test Center · Main Base',
    score: '8.5 / 10',
    scoreNote: 'Blind review of the rebuilt hangar and its interior, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Edwards AFB · Flight Line',
      links: [
        { id: 'edwards-museum', label: 'Flight Test Museum' },
        { id: 'x15a2', label: 'X-15A-2' },
        { id: 'sr71', label: 'SR-71' },
        { id: 'edwards-desert-high', label: 'Desert High' }
      ]
    },
    specs: [
      { label: 'Hall', value: 'About 312 × 627 ft' },
      { label: 'Doors', value: '12 sliding panels at each end' },
      { label: 'Opening time', value: '12 seconds in the sandbox' },
      { label: 'Crane', value: '15 tons, an estimate' },
      { label: 'Review', value: '8.5 / 10 blind score' }
    ],
    views: [
      {
        id: 'three-quarter',
        category: 'exterior',
        title: 'Glass Doors Closed',
        caption: 'The door panels are mostly window, so daylight reaches deep into the hall. The low wing on the left holds offices and shops.',
        ...photo('edwards-hangar-1600', 'three-quarter')
      },
      {
        id: 'front-open',
        category: 'exterior',
        title: 'Doors Open',
        caption: 'The panels slide into pockets on either side. That clears the full width for an aircraft.',
        ...photo('edwards-hangar-1600', 'front-open')
      },
      {
        id: 'hall-crane',
        category: 'cockpit',
        title: 'Hall & Overhead Crane',
        caption: 'A yellow bridge crane travels under the roof. We estimated the 15-ton rating painted on it.',
        ...photo('edwards-hangar-1600', 'hall-crane')
      },
      {
        id: 'tool-control',
        category: 'cockpit',
        title: 'Engineering & Tool Control',
        caption: 'Every wrench has its place on the board, so a missing one is easy to spot. Nobody wants a tool left inside an aircraft.',
        ...photo('edwards-hangar-1600', 'tool-control')
      },
      {
        id: 'office',
        category: 'cockpit',
        title: 'Engineering Office',
        caption: 'Test engineers can look up from their desks and see the hall floor. The windows run the length of the room.',
        ...photo('edwards-hangar-1600', 'office')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Open Hall at Night',
        caption: 'With the doors open, the lit hall shines out over the ramp. Lamps along the roof edge light the sign.',
        ...photo('edwards-hangar-1600', 'night')
      },
      {
        id: 'hall-night',
        category: 'night',
        title: 'Looking Out at Night',
        caption: 'The view from the hall floor to the dark ramp. Tool control is at the far right.',
        ...photo('edwards-hangar-1600', 'hall-night')
      }
    ]
  },
  'edwards-desert-high': {
    subtitle: 'Home of the Scorpions',
    score: '8.3 / 10',
    scoreNote: 'Blind review, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Edwards AFB · Town',
      links: [
        { id: 'edwards-lanes', label: 'High Desert Lanes' },
        { id: 'edwards-dining', label: 'Joshua Tree Dining' },
        { id: 'edwards-hangar-1600', label: 'Hangar 1600' },
        { id: 'edwards-town', label: 'Fitzgerald Boulevard' }
      ]
    },
    specs: [
      { label: 'Rooms', value: 'Three classrooms, lobby and gym' },
      { label: 'Outside', value: 'Bus lane and covered walks' },
      { label: 'Style', value: 'Mid-century, our own design' },
      { label: 'Invented', value: 'Layout, lessons and scores' },
      { label: 'Review', value: '8.3 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Front Entrance & Bus Lane',
        caption: 'A blue sign carries the school’s name across the front. Buses pull in right at the door.',
        ...photo('edwards-desert-high', 'front')
      },
      {
        id: 'breezeway',
        category: 'exterior',
        title: 'Covered Walk',
        caption: 'Flat roofs on thin posts shade the way from building to building. Desert plants grow in the beds beside them.',
        ...photo('edwards-desert-high', 'breezeway')
      },
      {
        id: 'lobby',
        category: 'cockpit',
        title: 'Lobby & Trophy Case',
        caption: 'The main office is on the left. Lockers line the back wall and the Scorpions’ trophies fill the case on the right.',
        ...photo('edwards-desert-high', 'lobby')
      },
      {
        id: 'classroom',
        category: 'cockpit',
        title: 'Flight Lesson',
        caption: 'The board shows the formulas for lift and drag, with the angle of attack below. It suits a school beside a test base.',
        ...photo('edwards-desert-high', 'classroom')
      },
      {
        id: 'gym',
        category: 'cockpit',
        title: 'Gym',
        caption: 'Bleachers stand on both sides of the basketball court. The score on the board is made up.',
        ...photo('edwards-desert-high', 'gym')
      },
      {
        id: 'night',
        category: 'night',
        title: 'School After Dark',
        caption: 'Lights under the walkways stay on for the late bus. The gym windows glow above the roof.',
        ...photo('edwards-desert-high', 'night')
      },
      {
        id: 'lobby-night',
        category: 'night',
        title: 'Lobby at Night',
        caption: 'The trophy case has its own lights. Outside the windows the courtyard is dark.',
        ...photo('edwards-desert-high', 'lobby-night')
      }
    ]
  },
  'edwards-lanes': {
    subtitle: 'Building 5214 · Base Bowling Center',
    score: '8.3 / 10',
    scoreNote: 'Blind review, 1 January 2027. The three town shops scored 8.4 overall.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Edwards AFB · Town',
      links: [
        { id: 'edwards-burger', label: 'Burger King' },
        { id: 'edwards-coffee', label: 'Starbucks' },
        { id: 'edwards-exchange', label: 'Base Exchange' },
        { id: 'edwards-town', label: 'Fitzgerald Boulevard' }
      ]
    },
    specs: [
      { label: 'Lanes', value: '16' },
      { label: 'Counters', value: 'Shoe rental and Strike Zone' },
      { label: 'Outline', value: 'Traced from aerial photos' },
      { label: 'Invented', value: 'Mural, colors and menu' },
      { label: 'Review', value: '8.3 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Front Entrance',
        caption: 'The blue sign stands over a wide porch with benches. Through the windows you can see the mural at the far end of the lanes.',
        ...photo('edwards-lanes', 'front')
      },
      {
        id: 'lounge',
        category: 'cockpit',
        title: 'Seats & Score Screens',
        caption: 'Each pair of lanes shares a ball return, with score screens overhead. The seats face the pins.',
        ...photo('edwards-lanes', 'lounge')
      },
      {
        id: 'lanes',
        category: 'cockpit',
        title: 'Sixteen Lanes',
        caption: 'The boards run straight back to the pins under the painted sunset. Gutters separate each lane from the next.',
        ...photo('edwards-lanes', 'lanes')
      },
      {
        id: 'shoe-rental',
        category: 'cockpit',
        title: 'Shoe Rental & Strike Zone',
        caption: 'Rental shoes fill the rack behind the first counter. The Strike Zone sells food beyond it.',
        ...photo('edwards-lanes', 'shoe-rental')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Lanes After Dark',
        caption: 'The sign and the porch lights stay on into the evening. The building number, 5214, is beside the door.',
        ...photo('edwards-lanes', 'night')
      }
    ]
  },
  'edwards-burger': {
    subtitle: 'Building 6004 · Base Restaurant',
    score: '8.3 / 10',
    scoreNote: 'Blind review, 1 January 2027. The three town shops scored 8.4 overall.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Edwards AFB · Town',
      links: [
        { id: 'edwards-coffee', label: 'Starbucks' },
        { id: 'edwards-lanes', label: 'High Desert Lanes' },
        { id: 'edwards-exchange', label: 'Base Exchange' },
        { id: 'edwards-town', label: 'Fitzgerald Boulevard' }
      ]
    },
    specs: [
      { label: 'Building', value: '6004' },
      { label: 'Inside', value: 'Booths, tables and kitchen' },
      { label: 'Order points', value: 'Two registers' },
      { label: 'Invented', value: 'Layout and prices' },
      { label: 'Review', value: '8.3 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Red Front & Black Awnings',
        caption: 'Two red blocks carry the round signs. The main door is under the taller one on the right.',
        ...photo('edwards-burger', 'front')
      },
      {
        id: 'dining-room',
        category: 'cockpit',
        title: 'Dining Room',
        caption: 'Red booths line one side and loose tables fill the other. Trays are already out on a few of them.',
        ...photo('edwards-burger', 'dining-room')
      },
      {
        id: 'counter',
        category: 'cockpit',
        title: 'Counter & Menu Boards',
        caption: 'Order on the left and pick up on the right. The kitchen shows through the opening behind the registers.',
        ...photo('edwards-burger', 'counter')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Open Late',
        caption: 'The round signs light up and the dining room shines through its windows.',
        ...photo('edwards-burger', 'night')
      }
    ]
  },
  'edwards-coffee': {
    subtitle: 'Building 6002 · Coffee Shop',
    score: '8.7 / 10',
    scoreNote: 'Blind review, 1 January 2027. The three town shops scored 8.4 overall.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Edwards AFB · Town',
      links: [
        { id: 'edwards-burger', label: 'Burger King' },
        { id: 'edwards-lanes', label: 'High Desert Lanes' },
        { id: 'edwards-exchange', label: 'Base Exchange' },
        { id: 'edwards-town', label: 'Fitzgerald Boulevard' }
      ]
    },
    specs: [
      { label: 'Building', value: '6002' },
      { label: 'Counter', value: 'Two espresso stations' },
      { label: 'Seating', value: 'Tables, lounge and patio' },
      { label: 'Invented', value: 'Layout and prices' },
      { label: 'Review', value: '8.7 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Front & Patio',
        caption: 'The roof reaches out over the patio to keep the sun off the tables. Planters mark the edge of the walk.',
        ...photo('edwards-coffee', 'front')
      },
      {
        id: 'pastry-case',
        category: 'cockpit',
        title: 'Espresso & Pastry Case',
        caption: 'Croissants, muffins and banana loaf fill the three shelves. An espresso machine stands on each side.',
        ...photo('edwards-coffee', 'pastry-case')
      },
      {
        id: 'window-table',
        category: 'cockpit',
        title: 'Table by the Window',
        caption: 'The big window looks out on the patio. The glass doors on the left slide apart.',
        ...photo('edwards-coffee', 'window-table')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Coffee Shop After Dark',
        caption: 'With the lights on, you can read the menu boards from outside.',
        ...photo('edwards-coffee', 'night')
      },
      {
        id: 'lounge',
        category: 'night',
        title: 'Corner Lounge at Night',
        caption: 'Leather seats surround a low table in the corner. The ceiling lights reflect in the dark glass.',
        ...photo('edwards-coffee', 'lounge')
      }
    ]
  },
  'integration-hangar': {
    subtitle: 'Cape Canaveral · Sandbox Showroom',
    score: '8.8 / 10',
    scoreNote: 'Second blind review, 1 January 2027. The first scored 7.3.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' },
      macro: { label: 'Details', short: 'Details', icon: 'collection/objects.svg#inspect' }
    },
    lineage: {
      badge: 'Cape Canaveral',
      links: [
        { id: 'hangar-s', label: 'Hangar S' },
        { id: 'mercury-control', label: 'Mercury Control' },
        { id: 'ksc-press-site', label: 'Press Site' },
        { id: 'ksc-oc', label: 'Operations & Checkout' }
      ]
    },
    specs: [
      { label: 'Status', value: 'Fictional, sandbox only' },
      { label: 'Crane', value: 'Travels the full hall' },
      { label: 'Crane sign', value: '25 tons, for looks only' },
      { label: 'Glazing', value: 'Clear from both sides' },
      { label: 'Review', value: '8.8 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Curved Roof & Sliding Doors',
        caption: 'Glass fills the space between the curved roof and the walls. You can see the trusses from outside.',
        ...photo('integration-hangar', 'front')
      },
      {
        id: 'aerial',
        category: 'exterior',
        title: 'Hangar From the Air',
        caption: 'A short road joins the hangar to the rest of the Cape. This view is from inside the game.',
        ...photo('integration-hangar', 'aerial')
      },
      {
        id: 'high-bay',
        category: 'cockpit',
        title: 'Main Bay',
        caption: 'The yellow crane spans the hall just under the trusses. Daylight comes in above the walls.',
        ...photo('integration-hangar', 'high-bay')
      },
      {
        id: 'floor',
        category: 'cockpit',
        title: 'Doors Open to the Apron',
        caption: 'The doorway is tall enough for a rocket stage. Lines on the floor show where to park.',
        ...photo('integration-hangar', 'floor')
      },
      {
        id: 'observation',
        category: 'cockpit',
        title: 'Observation Room',
        caption: 'This glass room in the corner lets visitors watch the work. Yellow posts keep vehicles off it.',
        ...photo('integration-hangar', 'observation')
      },
      {
        id: 'crane-hook',
        category: 'macro',
        title: 'Crane Hook',
        caption: 'You can lower this hook from inside the game. The 25-ton marking is for looks only.',
        ...photo('integration-hangar', 'crane-hook')
      },
      {
        id: 'rack-bottles',
        category: 'macro',
        title: 'Gas Bottles & Hose Reels',
        caption: 'A chain keeps the gas bottles from tipping over. Crates fill the shelf above them.',
        ...photo('integration-hangar', 'rack-bottles')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Doors Open at Night',
        caption: 'The hall lights show through the roof glass. Wall lamps light the apron on each side.',
        ...photo('integration-hangar', 'night')
      },
      {
        id: 'night-aerial',
        category: 'night',
        title: 'From the Air at Night',
        caption: 'The floodlights mark out the apron in the dark. This one is also from inside the game.',
        ...photo('integration-hangar', 'night-aerial')
      }
    ]
  },
  'ksc-press-site': {
    subtitle: 'Countdown Clock · Grandstand · NASA News Center',
    score: '8.5 / 10',
    scoreNote: 'Blind review, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Kennedy Space Center',
      links: [
        { id: 'ksc-vab', label: 'Vehicle Assembly Building' },
        { id: 'ksc-lcc', label: 'Launch Control Center' },
        { id: 'ksc-hq', label: 'Headquarters' },
        { id: 'ksc-oc', label: 'Operations & Checkout' }
      ]
    },
    specs: [
      { label: 'Clock', value: '26 × 10 ft face, 349 bulbs' },
      { label: 'Clock last lit', value: 'November 2014' },
      { label: 'Grandstand', value: 'Built 1967, lost 2004' },
      { label: 'News Center', value: 'Opened December 1995' },
      { label: 'Setting', value: 'Several eras shown together' },
      { label: 'Review', value: '8.5 / 10 blind score' }
    ],
    views: [
      {
        id: 'clock',
        category: 'exterior',
        title: 'Countdown Clock',
        caption: 'The face is 26 ft wide and holds 349 bulbs. It counted down to launches until November 2014.',
        ...photo('ksc-press-site', 'clock')
      },
      {
        id: 'flag-lawn',
        category: 'exterior',
        title: 'Flag & Lawn',
        caption: 'Photographers set up their tripods between the clock and the flagpole. The water behind them kept the view to the pads clear.',
        ...photo('ksc-press-site', 'flag-lawn')
      },
      {
        id: 'grandstand',
        category: 'exterior',
        title: 'Press Grandstand',
        caption: 'The stand went up in 1967 for the Moon flights. It came down after Hurricane Frances in 2004.',
        ...photo('ksc-press-site', 'grandstand')
      },
      {
        id: 'stand-view',
        category: 'exterior',
        title: 'View From the Stand',
        caption: 'This is what reporters saw from their desks. The podium is in front, with the clock and flag beyond it.',
        ...photo('ksc-press-site', 'stand-view')
      },
      {
        id: 'press-lot',
        category: 'exterior',
        title: 'Press Lot & VAB',
        caption: 'News vans fill the lot across from the Vehicle Assembly Building.',
        ...photo('ksc-press-site', 'press-lot')
      },
      {
        id: 'network-row',
        category: 'exterior',
        title: 'Television & Radio Buildings',
        caption: 'Broadcasters had their own buildings with balconies facing the pads. We made up the names on these two.',
        ...photo('ksc-press-site', 'network-row')
      },
      {
        id: 'news-center',
        category: 'exterior',
        title: 'NASA News Center',
        caption: 'This building opened in December 1995. NASA’s press staff worked from here.',
        ...photo('ksc-press-site', 'news-center')
      },
      {
        id: 'tv-booth',
        category: 'cockpit',
        title: 'Television Studio',
        caption: 'The cameras face the desk, with the pads through the window behind it. A light rig hangs overhead.',
        ...photo('ksc-press-site', 'tv-booth')
      },
      {
        id: 'auditorium',
        category: 'cockpit',
        title: 'Briefing Auditorium',
        caption: 'Officials answered questions from the stage. The auditorium dates from 1980.',
        ...photo('ksc-press-site', 'auditorium')
      },
      {
        id: 'newsroom',
        category: 'cockpit',
        title: 'Newsroom',
        caption: 'Each desk has its own screen. Posters from Apollo hang along the wall.',
        ...photo('ksc-press-site', 'newsroom')
      },
      {
        id: 'clock-night',
        category: 'night',
        title: 'Clock at Night',
        caption: 'You can count the bulbs in each number. Lamps in the grass light the base.',
        ...photo('ksc-press-site', 'clock-night')
      },
      {
        id: 'stand-dusk',
        category: 'night',
        title: 'Grandstand at Dusk',
        caption: 'The roof lights come on as the sun goes down. Many launches happened at night.',
        ...photo('ksc-press-site', 'stand-dusk')
      },
      {
        id: 'stand-night',
        category: 'night',
        title: 'Empty Rows at Night',
        caption: 'Long desks run along each row, so reporters could write while they watched.',
        ...photo('ksc-press-site', 'stand-night')
      },
      {
        id: 'network-night',
        category: 'night',
        title: 'Broadcast Buildings at Night',
        caption: 'Both studios are lit and ready to go on air.',
        ...photo('ksc-press-site', 'network-night')
      }
    ]
  },
  'ksc-hq': {
    subtitle: 'Building M6-0399 · Original Headquarters',
    score: '8.3 / 10',
    scoreNote: 'Blind review, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'KSC Industrial Area',
      links: [
        { id: 'ksc-oc', label: 'Operations & Checkout' },
        { id: 'ksc-press-site', label: 'Press Site' },
        { id: 'ksc-vab', label: 'Vehicle Assembly Building' },
        { id: 'lot-p30-astrovan', label: 'NASA Astrovan' }
      ]
    },
    specs: [
      { label: 'Overall size', value: '861 × 236 ft' },
      { label: 'Floors', value: 'Three, with a fourth at the center' },
      { label: 'Plan', value: 'Six wings at the back' },
      { label: 'Invented', value: 'Lobby display and briefing room' },
      { label: 'Review', value: '8.3 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Main Entrance',
        caption: 'Blue columns divide the white front. The fourth floor rises only over the middle.',
        ...photo('ksc-hq', 'front')
      },
      {
        id: 'overview',
        category: 'exterior',
        title: 'Full Front & Parking',
        caption: 'The building runs so far along the road that it needs a parking lot to match. Its rear wings are hidden from this side.',
        ...photo('ksc-hq', 'overview')
      },
      {
        id: 'entrance',
        category: 'exterior',
        title: 'Entrance Canopy',
        caption: 'A flat roof shades the glass doors. The reception area shows through the front wall.',
        ...photo('ksc-hq', 'entrance')
      },
      {
        id: 'flight-heritage',
        category: 'cockpit',
        title: 'Flight Heritage Display',
        caption: 'Each case covers one program, starting with Mercury. We invented the display.',
        ...photo('ksc-hq', 'flight-heritage')
      },
      {
        id: 'briefing-room',
        category: 'cockpit',
        title: 'Briefing Room',
        caption: 'The slide on the screen is for lunar operations. The wood walls and orange chairs suit the 1960s.',
        ...photo('ksc-hq', 'briefing-room')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Headquarters at Dusk',
        caption: 'Some offices are still lit as evening comes on. The sign has its own lamps.',
        ...photo('ksc-hq', 'night')
      }
    ]
  },
  'ksc-oc': {
    subtitle: 'Building M7-0355 · Crew & Spacecraft',
    score: '8.1 / 10',
    scoreNote: 'Blind review, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'KSC Industrial Area',
      links: [
        { id: 'lot-p30-astrovan', label: 'NASA Astrovan' },
        { id: 'ksc-hq', label: 'Headquarters' },
        { id: 'ksc-press-site', label: 'Press Site' },
        { id: 'crew-study245-suits', label: 'Space Suits' }
      ]
    },
    specs: [
      { label: 'Crew', value: 'Quarters, suit-up and walkout' },
      { label: 'High bay', value: 'Spacecraft assembly and tests' },
      { label: 'Gallery', value: 'Windows over the high bay' },
      { label: 'Estimated', value: 'Interior layout' },
      { label: 'Review', value: '8.1 / 10 blind score' }
    ],
    views: [
      {
        id: 'high-bay-door',
        category: 'exterior',
        title: 'High Bay Door',
        caption: 'Spacecraft came and went through this tall door. The windows along the right side belong to the offices.',
        ...photo('ksc-oc', 'high-bay-door')
      },
      {
        id: 'entrance',
        category: 'exterior',
        title: 'Crew Entrance',
        caption: 'The van waits out front on launch day. The sign lists suit-up, the walkout and the Astrovan.',
        ...photo('ksc-oc', 'entrance')
      },
      {
        id: 'lobby',
        category: 'cockpit',
        title: 'Crew Operations Desk',
        caption: 'Posters for Apollo and the Shuttle hang behind the desk. We designed this lobby ourselves.',
        ...photo('ksc-oc', 'lobby')
      },
      {
        id: 'gallery',
        category: 'cockpit',
        title: 'Observation Gallery',
        caption: 'Visitors can watch the work without going onto the clean floor. The glass runs the whole length of the bay.',
        ...photo('ksc-oc', 'gallery')
      },
      {
        id: 'high-bay',
        category: 'cockpit',
        title: 'Spacecraft High Bay',
        caption: 'The blue rings hold a spacecraft while people work around it. A crane runs overhead.',
        ...photo('ksc-oc', 'high-bay')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Crew Entrance at Night',
        caption: 'Many crews walked out before dawn. The lit doorway looks much like this on those mornings.',
        ...photo('ksc-oc', 'night')
      }
    ]
  },
  'vandenberg-tower': {
    subtitle: 'KVBG · Airfield Control',
    score: '8.3 / 10',
    scoreNote: 'Blind review of the tower and Base Operations, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Vandenberg · Airfield',
      links: [
        { id: 'vandenberg-ops', label: 'Base Operations' },
        { id: 'vandenberg-airfield', label: 'Airfield' },
        { id: 'vandenberg-hangar', label: 'Hangar' },
        { id: 'vandenberg-fire-station', label: 'Fire Station 1' }
      ]
    },
    specs: [
      { label: 'Cab floor', value: '71 ft above the ground' },
      { label: 'Way up', value: 'Twelve flights or a lift' },
      { label: 'Desks', value: 'Four controller positions' },
      { label: 'Design', value: 'Estimated, not surveyed' },
      { label: 'Review', value: '8.3 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Tower From the Apron',
        caption: 'A walkway surrounds the glass cab at the top. The small windows light the stairs.',
        ...photo('vandenberg-tower', 'front')
      },
      {
        id: 'ground-floor',
        category: 'cockpit',
        title: 'Stairs or Lift',
        caption: 'The lift is on the left and the stairs start straight ahead. The same button works the lift at the top.',
        ...photo('vandenberg-tower', 'ground-floor')
      },
      {
        id: 'cab',
        category: 'cockpit',
        title: 'Controller Desks',
        caption: 'The desks follow the curve of the windows. Each has a radar screen, radio keys and flight strips.',
        ...photo('vandenberg-tower', 'cab')
      },
      {
        id: 'local-position',
        category: 'cockpit',
        title: 'Local Controller’s Desk',
        caption: 'This desk handles takeoffs and landings. The binoculars are for checking an aircraft’s landing gear.',
        ...photo('vandenberg-tower', 'local-position')
      },
      {
        id: 'catwalk',
        category: 'cockpit',
        title: 'Looking In From the Walkway',
        caption: 'The glass leans outward to cut reflections. The panel on the lift shaft lists the day’s notices to pilots.',
        ...photo('vandenberg-tower', 'catwalk')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Beacon at Night',
        caption: 'The green beam helps pilots find the field in the dark. The ramp lights fill the apron below.',
        ...photo('vandenberg-tower', 'night')
      },
      {
        id: 'cab-night',
        category: 'night',
        title: 'Cab at Night',
        caption: 'The room stays dim so controllers can see out. Blue lights mark the taxiways and white ones mark the runway.',
        ...photo('vandenberg-tower', 'cab-night')
      }
    ]
  },
  'vandenberg-ops': {
    subtitle: 'Building 1746 · Flight Planning & Weather',
    score: '8.3 / 10',
    scoreNote: 'Blind review of the tower and Base Operations, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Vandenberg · Airfield',
      links: [
        { id: 'vandenberg-tower', label: 'Control Tower' },
        { id: 'vandenberg-airfield', label: 'Airfield' },
        { id: 'vandenberg-hangar', label: 'Hangar' },
        { id: 'vandenberg-exchange', label: 'Exchange' }
      ]
    },
    specs: [
      { label: 'Footprint', value: 'About 118 × 53 ft' },
      { label: 'Doors', value: 'Seven, all working' },
      { label: 'Elevation sign', value: '368 ft' },
      { label: 'Design', value: 'Estimated interior' },
      { label: 'Review', value: '8.3 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Flight Line Side',
        caption: 'Pilots can read the sign from the apron. It gives the field’s elevation, 368 ft.',
        ...photo('vandenberg-ops', 'front')
      },
      {
        id: 'landside',
        category: 'exterior',
        title: 'Road Side',
        caption: 'The front door is under a small gabled roof. Aircraft tails show over the top of the building.',
        ...photo('vandenberg-ops', 'landside')
      },
      {
        id: 'flight-line-door',
        category: 'exterior',
        title: 'Door to the Flight Line',
        caption: 'You can see right through the building to the other side. The waiting area is on the left.',
        ...photo('vandenberg-ops', 'flight-line-door')
      },
      {
        id: 'flight-planning',
        category: 'cockpit',
        title: 'Flight Planning Desk',
        caption: 'Crews file their flight plans at this counter. The aircraft are just outside the windows.',
        ...photo('vandenberg-ops', 'flight-planning')
      },
      {
        id: 'weather-briefing',
        category: 'cockpit',
        title: 'Weather Briefing Room',
        caption: 'A map of the coast lies on the table. The orange board gives the field data.',
        ...photo('vandenberg-ops', 'weather-briefing')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Flight Line Side at Night',
        caption: 'Lights under the porch shine on the doorway. Inside, the desk lamps are still on.',
        ...photo('vandenberg-ops', 'night')
      },
      {
        id: 'briefing-night',
        category: 'night',
        title: 'Night Briefing',
        caption: 'The weather map glows on the wall screen. Runway lights show through the windows.',
        ...photo('vandenberg-ops', 'briefing-night')
      }
    ]
  },
  'vandenberg-exchange': {
    subtitle: 'Base Store · Sandbox Design',
    score: '8.3 / 10',
    scoreNote: 'Blind review, 1 January 2027.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Vandenberg · Main Base',
      links: [
        { id: 'vandenberg-fire-station', label: 'Fire Station 1' },
        { id: 'vandenberg-ops', label: 'Base Operations' },
        { id: 'vandenberg-tower', label: 'Control Tower' },
        { id: 'edwards-exchange', label: 'Edwards Exchange' }
      ]
    },
    specs: [
      { label: 'Inside', value: 'Groceries, gifts and coffee' },
      { label: 'Checkouts', value: 'Two' },
      { label: 'Coffee corner', value: 'Named for Point Arguello' },
      { label: 'Invented', value: 'Building, brands and prices' },
      { label: 'Review', value: '8.3 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Store & Parking Lot',
        caption: 'A covered walk runs along the whole front. The crosswalk leads straight to the door.',
        ...photo('vandenberg-exchange', 'front')
      },
      {
        id: 'crosswalk',
        category: 'exterior',
        title: 'From the Crosswalk',
        caption: 'The red badge and the dark sign stand over the middle. Windows fill the wall on both sides.',
        ...photo('vandenberg-exchange', 'crosswalk')
      },
      {
        id: 'entrance',
        category: 'exterior',
        title: 'Front Doors',
        caption: 'There are two sets of doors, with a small lobby between them. That keeps the ocean wind out of the store.',
        ...photo('vandenberg-exchange', 'entrance')
      },
      {
        id: 'sales-floor',
        category: 'cockpit',
        title: 'Checkouts & Aisles',
        caption: 'Numbered signs mark the two checkouts. Signs over the aisles say what each one holds.',
        ...photo('vandenberg-exchange', 'sales-floor')
      },
      {
        id: 'coffee',
        category: 'cockpit',
        title: 'Point Arguello Coffee',
        caption: 'The coffee corner takes its name from the headland south of the base. We made up the menu.',
        ...photo('vandenberg-exchange', 'coffee')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Store at Night',
        caption: 'The covered walk and the windows light up the front of the lot.',
        ...photo('vandenberg-exchange', 'night')
      },
      {
        id: 'registers-night',
        category: 'night',
        title: 'Checkouts at Night',
        caption: 'A few things are still on the belt. The lot outside the windows is dark.',
        ...photo('vandenberg-exchange', 'registers-night')
      }
    ]
  },
  'vandenberg-fire-station': {
    subtitle: 'Station 1 · Sandbox Design',
    score: '8.2 / 10',
    scoreNote: 'Blind review, 1 January 2027. The store and station scored 8.3 together.',
    tabs: {
      exterior: { label: 'Outside', short: 'Outside', icon: 'collection/objects.svg#camera' },
      cockpit: { label: 'Inside', short: 'Inside', icon: 'collection/objects.svg#door' }
    },
    lineage: {
      badge: 'Vandenberg · Main Base',
      links: [
        { id: 'lot-f550-rescue', label: 'F-550 Squad 1' },
        { id: 'vandenberg-exchange', label: 'Exchange' },
        { id: 'vandenberg-ops', label: 'Base Operations' },
        { id: 'vandenberg-tower', label: 'Control Tower' }
      ]
    },
    specs: [
      { label: 'Bays', value: 'Three, with roll-up doors' },
      { label: 'Living area', value: 'Kitchen and dispatch' },
      { label: 'Status', value: 'Fictional station' },
      { label: 'Review', value: '8.2 / 10 blind score' }
    ],
    views: [
      {
        id: 'front',
        category: 'exterior',
        title: 'Engine Bays & Front Office',
        caption: 'The bays are on the left and the office is on the right. Red lines on the concrete keep the way out clear.',
        ...photo('vandenberg-fire-station', 'front')
      },
      {
        id: 'bays-closed',
        category: 'exterior',
        title: 'Three Red Doors',
        caption: 'Each door has its own number and a row of windows. Posts protect the walls from a tight turn.',
        ...photo('vandenberg-fire-station', 'bays-closed')
      },
      {
        id: 'apparatus-bay',
        category: 'cockpit',
        title: 'Engine Bay',
        caption: 'Yellow hoses hang from the roof to carry away exhaust. The middle door is open.',
        ...photo('vandenberg-fire-station', 'apparatus-bay')
      },
      {
        id: 'turnout',
        category: 'cockpit',
        title: 'Turnout Lockers',
        caption: 'Coats, boots and helmets hang ready beside the trucks. The dispatcher can see the bay through the window.',
        ...photo('vandenberg-fire-station', 'turnout')
      },
      {
        id: 'kitchen',
        category: 'cockpit',
        title: 'Crew Kitchen',
        caption: 'The crew eats together during a long shift. The range is against the far wall.',
        ...photo('vandenberg-fire-station', 'kitchen')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Station at Night',
        caption: 'Lamps light the number over each door. The front office never closes.',
        ...photo('vandenberg-fire-station', 'night')
      },
      {
        id: 'bay-night',
        category: 'night',
        title: 'Open Bay at Night',
        caption: 'The door has rolled up under the roof. The box beside it has the open and close buttons.',
        ...photo('vandenberg-fire-station', 'bay-night')
      }
    ]
  },
  'crew-study245-suits': {
    subtitle: 'Study 245 · Mercury, Vostok, Gemini, Apollo & Shuttle',
    score: '8.2 / 10',
    scoreNote: 'Blind review of the space suit and jet helmets, 31 December 2026.',
    tabs: {
      exterior: { label: 'Space Suits', short: 'Suits', icon: 'collection/objects.svg#suit' },
      macro: { label: 'Helmets & Fittings', short: 'Helmets', icon: 'collection/objects.svg#visor' }
    },
    lineage: {
      badge: 'Study 245 figures',
      links: [
        { id: 'crew-apollo-eva', label: 'Apollo Moonwalk Suit' },
        { id: 'lot-p30-astrovan', label: 'NASA Astrovan' }
      ]
    },
    specs: [
      { label: 'Mercury', value: 'Mark IV' },
      { label: 'Vostok', value: 'SK-1' },
      { label: 'Gemini', value: 'G3C' },
      { label: 'Apollo', value: 'A7L' },
      { label: 'Shuttle', value: 'S1030A, the suit before ACES' },
      { label: 'People', value: 'Fictional, two builds' },
      { label: 'Review', value: '8.2 / 10 blind score' }
    ],
    views: [
      {
        id: 'mercury',
        category: 'exterior',
        title: 'Mercury Mark IV',
        caption: 'This suit grew out of one made for Navy pilots at high altitude. A long zipper crosses the chest so the astronaut can climb in.',
        ...photo('crew-study245-suits', 'mercury')
      },
      {
        id: 'vostok',
        category: 'exterior',
        title: 'Vostok SK-1',
        caption: 'The bright orange layer helped rescuers find a cosmonaut after landing. The pressure suit is underneath.',
        ...photo('crew-study245-suits', 'vostok')
      },
      {
        id: 'gemini',
        category: 'exterior',
        title: 'Gemini G3C',
        caption: 'White nylon covers the pressure suit. A parachute harness goes over the top, because Gemini crews had ejection seats.',
        ...photo('crew-study245-suits', 'gemini')
      },
      {
        id: 'apollo',
        category: 'exterior',
        title: 'Apollo A7L',
        caption: 'The clear bubble helmet let the astronaut look around without turning it. A soft cap underneath holds the headphones and microphones.',
        ...photo('crew-study245-suits', 'apollo')
      },
      {
        id: 'shuttle',
        category: 'exterior',
        title: 'Shuttle S1030A',
        caption: 'Crews wore this suit on the first four shuttle flights. It came from the one worn by SR-71 pilots, and the orange ACES suit followed in the 1990s.',
        ...photo('crew-study245-suits', 'shuttle')
      },
      {
        id: 'helmets-early',
        category: 'macro',
        title: 'Mercury, Vostok & Gemini Helmets',
        caption: 'All three have a visor that opens at the front. Thin arms hold the microphones close to the mouth.',
        ...photo('crew-study245-suits', 'helmets-early')
      },
      {
        id: 'helmets-late',
        category: 'macro',
        title: 'Apollo & Shuttle Helmets',
        caption: 'The Apollo helmet is one clear shell with no moving visor. The shuttle helmet has a visor again, plus a dark sunshade above it.',
        ...photo('crew-study245-suits', 'helmets-late')
      },
      {
        id: 'fittings',
        category: 'macro',
        title: 'Hose Connectors & Wrist Dials',
        caption: 'Blue connectors bring oxygen in, and red ones carry it out. The round dial at the wrist shows the pressure inside the suit.',
        ...photo('crew-study245-suits', 'fittings')
      }
    ]
  },

  'crew-study245-duty': {
    subtitle: 'Study 245 · Six Duty Uniforms',
    score: '8.7 / 10',
    scoreNote: 'Second blind review, 1 January 2027. The first scored 7.1. Pad and fire crews had their own review and scored 8.2 to 9.1.',
    tabs: {
      exterior: { label: 'Uniforms', short: 'Uniforms', icon: 'collection/objects.svg#crew' },
      macro: { label: 'Kit Details', short: 'Kit', icon: 'collection/objects.svg#inspect' }
    },
    lineage: {
      badge: 'Study 245 figures',
      links: [
        { id: 'lot-hmmwv-patrol', label: 'HMMWV Patrol' },
        { id: 'lot-f550-rescue', label: 'F-550 Squad 1' },
        { id: 'mercury-control', label: 'Mission Control' }
      ]
    },
    specs: [
      { label: 'Security', value: 'Beret, camouflage, plate carrier' },
      { label: 'Control room', value: 'Shirt, tie, headset, badge' },
      { label: 'Pad crew', value: 'White coveralls, radio, tool pouch' },
      { label: 'Fire crew', value: 'Helmet, hood, turnout coat' },
      { label: 'Drivers', value: 'Utility and water tender' },
      { label: 'People', value: 'Fictional, two builds' },
      { label: 'Review', value: '8.7 / 10 blind score' }
    ],
    views: [
      {
        id: 'security',
        category: 'exterior',
        title: 'Security Forces',
        caption: 'Air Force Security Forces wear a dark blue beret on duty. The camouflage is our own pattern.',
        ...photo('crew-study245-duty', 'security')
      },
      {
        id: 'controller',
        category: 'exterior',
        title: 'Mission Controller',
        caption: 'A white shirt, dark tie and headset were the usual look in 1960s control rooms. Three pens sit in the pocket.',
        ...photo('crew-study245-duty', 'controller')
      },
      {
        id: 'technician',
        category: 'exterior',
        title: 'Pad Technician',
        caption: 'Shuttle closeout crews wore white coveralls like these while they strapped astronauts in. A radio and a tool pouch hang from the belt.',
        ...photo('crew-study245-duty', 'technician')
      },
      {
        id: 'firefighter',
        category: 'exterior',
        title: 'Crash & Rescue Firefighter',
        caption: 'Bright reflective bands help firefighters see each other in smoke and darkness. The back of the coat reads KSC FIRE RESCUE.',
        ...photo('crew-study245-duty', 'firefighter')
      },
      {
        id: 'utility-driver',
        category: 'exterior',
        title: 'Utility Driver',
        caption: 'Gray coveralls, light gloves and a plain hard hat suit almost any job on base. The strip on the chest reads UTILITY.',
        ...photo('crew-study245-duty', 'utility-driver')
      },
      {
        id: 'water-driver',
        category: 'exterior',
        title: 'Water Tender Driver',
        caption: 'The tan shirt and olive trousers are plain work clothes. Tender drivers bring extra water to the fire trucks.',
        ...photo('crew-study245-duty', 'water-driver')
      },
      {
        id: 'security-kit',
        category: 'macro',
        title: 'Beret, Badge & Plate Carrier',
        caption: 'The badge reads DEFENSOR FORTIS, the Security Forces motto. Rows of webbing on the Cordura vest hold three pouches.',
        ...photo('crew-study245-duty', 'security-kit')
      },
      {
        id: 'controller-kit',
        category: 'macro',
        title: 'Headset, Tie Clip & LC-39 Badge',
        caption: 'The badge gives access to Launch Complex 39 at Kennedy Space Center. Its design is made up.',
        ...photo('crew-study245-duty', 'controller-kit')
      }
    ]
  },

  'crew-study245-flight': {
    subtitle: 'Study 245 · Jet, Tomcat, Helicopter & Airlift Crews',
    score: '8.2 / 10',
    scoreNote: 'Blind review of the space suit and jet helmets, 31 December 2026. The Navy and airlift outfits scored 7.7 to 7.8.',
    tabs: {
      exterior: { label: 'Flight Suits', short: 'Suits', icon: 'collection/objects.svg#suit' },
      macro: { label: 'Helmets', short: 'Helmets', icon: 'collection/objects.svg#visor' }
    },
    lineage: {
      badge: 'Study 245 figures',
      links: [
        { id: 'f14a', label: 'F-14A Tomcat' },
        { id: 'sh3d', label: 'SH-3D Helicopter' },
        { id: 'c5m', label: 'C-5M Galaxy' }
      ]
    },
    specs: [
      { label: 'Jet pilot', value: 'K-2B suit, P-4B helmet, about 1960' },
      { label: 'Navy pilot', value: 'F-14A kit, about 1980' },
      { label: 'Helicopter', value: 'APH-5 style helmet, orange life vest' },
      { label: 'Airlift', value: 'Flight suit and headset' },
      { label: 'People', value: 'Fictional, two builds' },
      { label: 'Review', value: '8.2 / 10 blind score' }
    ],
    views: [
      {
        id: 'pilot',
        category: 'exterior',
        title: 'Air Force Jet Pilot',
        caption: 'A parachute harness straps over the K-2B flight suit. Knee and sleeve pockets stay within reach when the pilot is strapped in.',
        ...photo('crew-study245-flight', 'pilot')
      },
      {
        id: 'naval',
        category: 'exterior',
        title: 'Navy Tomcat Pilot',
        caption: 'A survival vest and harness go over the flight suit. The skull and crossbones follow VF-84, a squadron that flew the F-14A.',
        ...photo('crew-study245-flight', 'naval')
      },
      {
        id: 'rotor',
        category: 'exterior',
        title: 'Navy Helicopter Crew',
        caption: 'Recovery crews worked over open water, so they wore bright life vests. Small pouches on the front hold survival gear.',
        ...photo('crew-study245-flight', 'rotor')
      },
      {
        id: 'airlift',
        category: 'exterior',
        title: 'C-5M Airlift Crew',
        caption: 'The cabin of a big transport is pressurized, so the crew can work without helmets and masks. A headset handles the radio.',
        ...photo('crew-study245-flight', 'airlift')
      },
      {
        id: 'pilot-helmet',
        category: 'macro',
        title: 'P-4B Helmet & Oxygen Mask',
        caption: 'Straps on both sides pull the mask tight against the face. The hose brings oxygen from the aircraft.',
        ...photo('crew-study245-flight', 'pilot-helmet')
      },
      {
        id: 'naval-helmet',
        category: 'macro',
        title: 'Tomcat Helmet & Dark Visor',
        caption: 'The 84 on the yellow helmet is the squadron’s number. With the dark visor down and the mask on, the face is covered.',
        ...photo('crew-study245-flight', 'naval-helmet')
      }
    ]
  },

  'crew-study245-wardrobe': {
    subtitle: 'Study 245 · Mix-and-Match Hair & Clothes',
    score: '8.4 / 10',
    scoreNote: 'Second blind review of the clothes, 1 January 2027. The hairstyles scored 7.8.',
    tabs: {
      exterior: { label: 'Clothes', short: 'Clothes', icon: 'collection/objects.svg#crew' },
      macro: { label: 'Hairstyles', short: 'Hair', icon: 'collection/objects.svg#inspect' }
    },
    lineage: {
      badge: 'Study 245 figures',
      links: [
        { id: 'edwards-town', label: 'Edwards Town' },
        { id: 'lot-malibu-sedan', label: 'Chevelle Malibu' },
        { id: 'lot-c10-fleetside', label: 'C10 Fleetside' }
      ]
    },
    specs: [
      { label: 'Hair', value: 'Side part, long, bob, buzz cut, ponytail, bun' },
      { label: 'Tops', value: 'Shirts, polo, T-shirt, windbreaker' },
      { label: 'Bottoms', value: 'Slacks, jeans, pleated skirt' },
      { label: 'Shoes', value: 'Flats, loafers, lace-ups, sneakers' },
      { label: 'Status', value: 'Finished models, not in the live game yet' },
      { label: 'Review', value: '8.4 / 10 blind score' }
    ],
    views: [
      {
        id: 'tops',
        category: 'exterior',
        title: 'Six Tops',
        caption: 'From the left are long, rolled and short sleeves, then a T-shirt, a polo and a windbreaker. Each one fits both builds.',
        ...photo('crew-study245-wardrobe', 'tops')
      },
      {
        id: 'dyes',
        category: 'exterior',
        title: 'One Polo, Six Colors',
        caption: 'The same polo is shown in six colors. Every other piece of clothing can be dyed the same way.',
        ...photo('crew-study245-wardrobe', 'dyes')
      },
      {
        id: 'bottoms',
        category: 'exterior',
        title: 'Skirts, Slacks, Jeans & Shoes',
        caption: 'Pleated skirts, slacks and jeans go with flats, loafers, lace-ups or sneakers. The shoes take color too.',
        ...photo('crew-study245-wardrobe', 'bottoms')
      },
      {
        id: 'movement',
        category: 'exterior',
        title: 'Clothes in Motion',
        caption: 'The cloth follows the body as people walk, crouch and reach. The pleated skirt opens with each step.',
        ...photo('crew-study245-wardrobe', 'movement')
      },
      {
        id: 'hair-women',
        category: 'macro',
        title: 'Six Hairstyles, Female Build',
        caption: 'The front row shows a side part, long hair and a layered bob. Behind them are a buzz cut, a ponytail and a low bun.',
        ...photo('crew-study245-wardrobe', 'hair-women')
      },
      {
        id: 'hair-men',
        category: 'macro',
        title: 'Six Hairstyles, Male Build',
        caption: 'The same six styles fit the male build. Hair color is chosen separately from the cut.',
        ...photo('crew-study245-wardrobe', 'hair-men')
      },
      {
        id: 'hair-back',
        category: 'macro',
        title: 'The Six Styles From Behind',
        caption: 'The ponytail and low bun only show from the back. The long hair falls past the shoulders.',
        ...photo('crew-study245-wardrobe', 'hair-back')
      }
    ]
  },

  'lot-r11-refueler': {
    subtitle: 'A/S32R-11 · 6,000 US gal Aircraft Refueler · USAF Forest Green',
    score: '8.6 / 10',
    scoreNote: 'Second blind review (R2), 2 January 2027. The reference-matched pass scored 8.5. The first review scored 5.0.',
    tabs: {
      macro: { label: 'Panels Up Close', short: 'Panels', icon: 'collection/objects.svg#inspect' }
    },
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'r5-refueler', label: 'R-5 Refueler' },
        { id: 'lot-m49a2c-fueler', label: 'M49A2C Fuel Truck' },
        { id: 'edwards-crash-truck', label: 'Oshkosh P-4 Crash Truck' }
      ]
    },
    specs: [
      { label: 'Built by', value: 'Oshkosh Truck Corp., 1,250 bought 1987–1991' },
      { label: 'Tank', value: '6,000 US gal aluminum' },
      { label: 'Powerplant', value: 'Cummins 8.3 L six, 250 hp' },
      { label: 'Drivetrain', value: 'Allison automatic · 6×4' },
      { label: 'Tires', value: 'Six, 315/80R22.5' },
      { label: 'Size', value: '456 × 106 × 102 in' },
      { label: 'Review', value: '8.6 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Forest Green',
        caption: 'The nose box, pump bay and 6,000-gallon tank ride on three axles of single tires. The roll-up shutter on the driver’s side closes over the pump panel.',
        ...photo('lot-r11-refueler', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Rear Head, Ladder & Tandem',
        caption: 'The ladder climbs the rear head to the catwalk, beside the floodlight mast. One fender covers both tires of the spring tandem on each side.',
        ...photo('lot-r11-refueler', 'rear-quarter')
      },
      {
        id: 'hood-up',
        category: 'engine',
        title: 'Tilted Nose & Cummins 8.3 L Six',
        caption: 'The nose tips forward 78° on hinges at the bumper, and the cab stays put. Unhooked from its keeper, the rubber hold-down strap hangs from its pin on the nose. Behind it sits the 250 hp Cummins six, modeled as a 6CTA8.3, with its turbocharger on this side.',
        ...photo('lot-r11-refueler', 'hood-up')
      },
      {
        id: 'pump-bay',
        category: 'engine',
        title: 'Pump Bay With the Shutter Rolled Up',
        caption: 'The pump panel carries the nozzle and system pressure gauges beside the pumping diagram. Red handwheels below work the discharge, filter-separator and tank outlet valves. The yellow bonding reel is at left.',
        ...photo('lot-r11-refueler', 'pump-bay')
      },
      {
        id: 'reel-bay',
        category: 'engine',
        title: 'Reel Bay Doors Open',
        caption: 'Both doors hang from the center post. Behind them are the 2.5 in single-point hose reel below and the 1.5 in overwing reel above, with the filter separator at the forward end.',
        ...photo('lot-r11-refueler', 'reel-bay')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Door & Seat',
        caption: 'The front-hinged door opens on a pedestal seat, the three-spoke Oshkosh wheel and the range selector on the engine tunnel.',
        ...photo('lot-r11-refueler', 'driver-station')
      },
      {
        id: 'dash-day',
        category: 'macro',
        title: 'Driver’s Panel by Day',
        caption: 'The Dixson speedometer and the tachometer sit either side of the column, with the oil, volts, fuel, temperature and air gauges around them. The PTO and differential-lock plates are to the right.',
        ...photo('lot-r11-refueler', 'dash-day')
      },
      {
        id: 'dash-night',
        category: 'macro',
        title: 'Driver’s Panel at Night',
        caption: 'The same panel with the cluster lamps on. Only the printed scales and pointers pass light.',
        ...photo('lot-r11-refueler', 'dash-night')
      },
      {
        id: 'pump-night',
        category: 'night',
        title: 'Pump Bay Under Its Lamps',
        caption: 'Two lamps under the shutter housing light the Brooks gallons register, the pump panel and the valves for night fueling.',
        ...photo('lot-r11-refueler', 'pump-night')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Headlamps, Beacon & Bay Lights',
        caption: 'Sealed-beam headlamps light the apron ahead. The amber beacon is lit on the cab roof, and the open pump bay glows behind the cab.',
        ...photo('lot-r11-refueler', 'night')
      }
    ]
  },

  'lot-econoline-base': {
    subtitle: '1976 E-350 Regular Body · 138 in Wheelbase · Cargo Van',
    score: '8.8 / 10',
    scoreNote: 'Two-pass blind and reference review of all three vans, round 4, 2 January 2027. Reference pass 8.7. Earlier rounds 8.5, 7.4 and 9.1.',
    tabs: {
      macro: { label: 'Panels Up Close', short: 'Panels', icon: 'collection/objects.svg#inspect' }
    },
    lineage: {
      badge: 'fly-family · Base Van',
      links: [
        { id: 'lot-econoline-nasa', label: 'E-350 NASA Crew Van' },
        { id: 'lot-econoline-usaf', label: 'E-350 USAF Telemetry Van' },
        { id: 'edwards-support-van', label: 'Convoy Support Van' },
        { id: 'lot-p30-astrovan', label: 'NASA Astrovan' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '138 in' },
      { label: 'Powerplant', value: '351 cu in Windsor V8' },
      { label: 'Drivetrain', value: 'C6 automatic · Dana 60 rear axle' },
      { label: 'Tires', value: 'Four, 9.50 × 16.5D on eight-hole wheels' },
      { label: 'Length', value: '205 in over the bumpers, estimated' },
      { label: 'Family', value: 'Three packages on one body' },
      { label: 'Review', value: '8.8 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter, Driver’s Side',
        caption: 'The driver’s side has only the cab door. The engine sits far forward, under a short hood and a cover between the seats.',
        ...photo('lot-econoline-base', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Curbside Doors & Rear Cargo Doors',
        caption: 'Two hinged doors open on the curb side, and two more at the back. This is the regular body on the 138 in wheelbase.',
        ...photo('lot-econoline-base', 'rear-quarter')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: 'Short Hood Raised',
        caption: 'The short hood opens on the radiator, the battery and the brake master cylinder, with the front of the V8 just behind. The rest of the engine is reached from inside the cab.',
        ...photo('lot-econoline-base', 'hood-open')
      },
      {
        id: 'engine-cover',
        category: 'engine',
        title: '351 Windsor Under the Engine Cover',
        caption: 'With the padded cover lifted away between the seats, the V8 sits just below the dash. The round air cleaner rides on top, and the cast bellhousing is nearest the camera.',
        ...photo('lot-econoline-base', 'engine-cover')
      },
      {
        id: 'underside',
        category: 'engine',
        title: 'Driveline From Below',
        caption: 'The front wheels ride on two beams with radius arms and coil springs. A single propeller shaft runs back from the automatic to the live rear axle on its leaf springs.',
        ...photo('lot-econoline-base', 'underside')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'The driver sits beside the engine cover, just behind the front wheels. The lever on the steering column selects the automatic’s gears.',
        ...photo('lot-econoline-base', 'driver-station')
      },
      {
        id: 'cluster',
        category: 'macro',
        title: 'Speedometer & Four Gauges',
        caption: 'The speedometer reads to 100 mph between the oil and fuel gauges on the left and the charging and temperature gauges on the right. PRND21 shows below.',
        ...photo('lot-econoline-base', 'cluster')
      },
      {
        id: 'cluster-night',
        category: 'macro',
        title: 'Panel Lamps at Night',
        caption: 'The printed faces glow green, as they do in the game, and the orange needles stay easy to read. The lamp colour is estimated.',
        ...photo('lot-econoline-base', 'cluster-night')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Sealed-Beam Headlamps at Night',
        caption: 'Both round sealed beams are on, with the parking lamps and side markers. The lamp strengths are estimated.',
        ...photo('lot-econoline-base', 'night')
      }
    ]
  },

  'lot-econoline-nasa': {
    subtitle: '1976 E-350 · NASA Crew Passenger Package · Sandbox',
    score: '8.8 / 10',
    scoreNote: 'Two-pass blind and reference review of all three vans, round 4, 2 January 2027. Reference pass 8.7. Earlier rounds 8.5, 7.4 and 9.1.',
    lineage: {
      badge: 'fly-family · Econoline Body',
      links: [
        { id: 'lot-econoline-base', label: 'E-350 Cargo Van' },
        { id: 'lot-econoline-usaf', label: 'E-350 USAF Telemetry Van' },
        { id: 'edwards-crew-van', label: 'NASA Crew Van' },
        { id: 'lot-p30-astrovan', label: 'NASA Astrovan' }
      ]
    },
    specs: [
      { label: 'Seating', value: 'Driver, passenger and three bench rows' },
      { label: 'Passengers', value: 'Ten behind the cab' },
      { label: 'Glazing', value: 'Side panels and curbside uppers' },
      { label: 'Roof', value: 'Amber beacon' },
      { label: 'Markings', value: 'Sandbox livery and registration' },
      { label: 'Review', value: '8.8 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'NASA Crew Van, Curbside',
        caption: 'Three bench rows fill the back. The blue band, NASA legends, roof rack and amber beacon are a sandbox package.',
        ...photo('lot-econoline-nasa', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Rear Quarter & Roof Beacon',
        caption: 'Rubber-set glass replaces the base van’s solid side quarter panels and the upper panels of its curbside cargo doors. The rear door glass is standard on the base van too. The rear plate carries an invented NASA registration.',
        ...photo('lot-econoline-nasa', 'rear-quarter')
      },
      {
        id: 'rear-doors',
        category: 'exterior',
        title: 'Rear Doors Open',
        caption: 'Both rear leaves swing wide on their strap hinges. The last bench row sits just inside.',
        ...photo('lot-econoline-nasa', 'rear-doors')
      },
      {
        id: 'seating',
        category: 'cockpit',
        title: 'Bench Rows Through the Side Doors',
        caption: 'All three bench rows face forward behind the cab and seat ten passengers. The rear leaf of the twin curbside doors stands open at left.',
        ...photo('lot-econoline-nasa', 'seating')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Cab From the Aisle',
        caption: 'The cab is the base van’s: two bucket seats with the engine cover between them, a column shifter and the cluster behind the wheel.',
        ...photo('lot-econoline-nasa', 'driver-station')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Beacon & Headlamps at Night',
        caption: 'The amber beacon is lit over the cab, with the headlamps and markers on. The lamp strengths are estimated.',
        ...photo('lot-econoline-nasa', 'night')
      }
    ]
  },

  'lot-econoline-usaf': {
    subtitle: '1976 E-350 · USAF Telemetry Package · Sandbox',
    score: '8.8 / 10',
    scoreNote: 'Two-pass blind and reference review of all three vans, round 4, 2 January 2027. Reference pass 8.7. Earlier rounds 8.5, 7.4 and 9.1.',
    lineage: {
      badge: 'fly-family · Econoline Body',
      links: [
        { id: 'lot-econoline-base', label: 'E-350 Cargo Van' },
        { id: 'lot-econoline-nasa', label: 'E-350 NASA Crew Van' },
        { id: 'edwards-support-van', label: 'Convoy Support Van' }
      ]
    },
    specs: [
      { label: 'Equipment', value: 'Two bolted 19-inch racks' },
      { label: 'Displays', value: 'Two screens, meters and a tape transport' },
      { label: 'Mast', value: 'Swings 91° to vertical' },
      { label: 'Roof', value: 'Red and amber lightbar' },
      { label: 'Markings', value: 'Sandbox livery and registration' },
      { label: 'Review', value: '8.8 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'USAF Telemetry Van, Driver’s Side',
        caption: 'The dark blue finish, white lettering and red and amber lightbar are sandbox markings. The mast lies stowed on the roof.',
        ...photo('lot-econoline-usaf', 'front-quarter')
      },
      {
        id: 'mast-raised',
        category: 'exterior',
        title: 'Antenna Mast Raised',
        caption: 'The mast swings up 91° from its roof saddle until it stands vertical. The pedestal is estimated hardware.',
        ...photo('lot-econoline-usaf', 'mast-raised')
      },
      {
        id: 'mast-foot',
        category: 'engine',
        title: 'Mast Pedestal & Roof Saddle',
        caption: 'The mast pivots on a pedestal at the back of the roof. Stowed, it lies 1° nose-down on a rubber saddle, well clear of the lightbar.',
        ...photo('lot-econoline-usaf', 'mast-foot')
      },
      {
        id: 'telemetry-bay',
        category: 'cockpit',
        title: 'Telemetry Bay Through the Side Doors',
        caption: 'Two bolted 19-inch racks carry a spectrum analyzer, a dual-trace oscilloscope, an instrumentation tape recorder and patch panels. The equipment is a sandbox setup.',
        ...photo('lot-econoline-usaf', 'telemetry-bay')
      },
      {
        id: 'bay-night',
        category: 'night',
        title: 'Telemetry Bay at Night',
        caption: 'The two screens, the meters and the power lamps glow in the dark bay. The traces are a sandbox setup.',
        ...photo('lot-econoline-usaf', 'bay-night')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Lightbar at Night',
        caption: 'The red and amber lightbar is lit above the windshield, with the headlamps and markers on. The lamp strengths are estimated.',
        ...photo('lot-econoline-usaf', 'night')
      }
    ]
  },

  'engine-f100-pw': {
    subtitle: 'F100-PW-100/200 Augmented Turbofan · Maintenance Trailer',
    score: '9.1 / 10',
    scoreNote: 'Two-pass review of both engines, 2 January 2027: 9.1 blind and 9.0 against photographs. The first round scored 8.4.',
    tabs: {
      engine: { label: 'Close-Ups & F-15A Fit', short: 'Mechanical', icon: 'collection/objects.svg#engine' }
    },
    lineage: {
      badge: 'fly-family · Shared Engine',
      links: [
        { id: 'f15a', label: 'F-15A Eagle' },
        { id: 'engine-j58-p4', label: 'J58 Turbojet' }
      ]
    },
    specs: [
      { label: 'Type', value: 'Augmented turbofan, three fan stages' },
      { label: 'Length', value: '191 in (4.85 m)' },
      { label: 'Diameter', value: '46.5 in over the case' },
      { label: 'Nozzle', value: '15 flaps, at the closed stop' },
      { label: 'Installed', value: 'Two in the F-15A Eagle' },
      { label: 'Trailer', value: 'Outer flaps off, linkage exposed' },
      { label: 'Review', value: '9.1 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter on the Trailer',
        caption: 'The engine rides in two hoops on a four-wheel shop trailer, with its tow bar lowered to the floor. The serial and trailer markings are invented.',
        ...photo('engine-f100-pw', 'front-quarter')
      },
      {
        id: 'aft-quarter',
        category: 'exterior',
        title: 'Aft Quarter With the Outer Flaps Off',
        caption: 'Without its outer flaps, the nozzle shows the rods and actuators that open it. The ribbed duct ahead of it surrounds the afterburner.',
        ...photo('engine-f100-pw', 'aft-quarter')
      },
      {
        id: 'inlet',
        category: 'engine',
        title: 'Inlet Vanes & Nose Cone',
        caption: 'Twenty-one guide vanes ring the nose cone and steer air onto the first fan stage. The vane count comes from museum photographs.',
        ...photo('engine-f100-pw', 'inlet')
      },
      {
        id: 'gearbox',
        category: 'engine',
        title: 'Oil Tank & Gearbox',
        caption: 'The gearbox hangs under the fan case and drives the pumps bolted to it. The oil tank above it has six pressed wells and a sight gauge, as in a museum photograph.',
        ...photo('engine-f100-pw', 'gearbox')
      },
      {
        id: 'nozzle-linkage',
        category: 'engine',
        title: 'Nozzle Rods & Actuators',
        caption: 'Each long rod links a flap in the throat to a flap at the exit, so the two move together. Actuators mounted on the duct drive the whole set.',
        ...photo('engine-f100-pw', 'nozzle-linkage')
      },
      {
        id: 'f15a-fit',
        category: 'engine',
        title: 'Two F100 Nozzles in the F-15A',
        caption: 'Twin F100-PW nozzles installed in the F-15A, with the port nozzle open and the starboard nozzle closed. Early Eagles fitted removable outer fairing flaps over the actuators; with those omitted, the 15 divergent flaps, seals, and linkage rods remain visible. Engine centerline placement is estimated.',
        ...photo('engine-f100-pw', 'f15a-fit')
      }
    ]
  },

  'engine-j58-p4': {
    subtitle: 'J58-P4 (JT11D-20) Bleed-Bypass Turbojet · Hangar Stand',
    score: '9.1 / 10',
    scoreNote: 'Two-pass review of both engines, 2 January 2027: 9.1 blind and 9.0 against photographs. The first round scored 8.4.',
    tabs: {
      engine: { label: 'Close-Ups', short: 'Mechanical', icon: 'collection/objects.svg#engine' }
    },
    lineage: {
      badge: 'fly-family · Shared Engine',
      links: [
        { id: 'sr71', label: 'SR-71A Blackbird' },
        { id: 'engine-f100-pw', label: 'F100 Turbofan' }
      ]
    },
    specs: [
      { label: 'Type', value: 'Continuous-bleed afterburning turbojet' },
      { label: 'Length', value: '17 ft 10 in, secondary source' },
      { label: 'Diameter', value: '4 ft 9 in over the ducts' },
      { label: 'Bypass', value: 'Six ducts around the case' },
      { label: 'Nozzle', value: '24 leaves under a sliding shroud' },
      { label: 'Stand', value: 'A-frame on six casters' },
      { label: 'Review', value: '9.1 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter on the Stand',
        caption: 'Six bypass ducts wrap the compressor and run back to the afterburner. The engine sits in a low A-frame stand on casters, over a drip tray.',
        ...photo('engine-j58-p4', 'front-quarter')
      },
      {
        id: 'aft-quarter',
        category: 'exterior',
        title: 'Afterburner & Nozzle',
        caption: 'The long afterburner takes up the back half of the engine. The stand’s yellow and grey paint is our choice. Real stands were olive, blue or black.',
        ...photo('engine-j58-p4', 'aft-quarter')
      },
      {
        id: 'inlet',
        category: 'engine',
        title: 'Inlet Vanes & Hub',
        caption: 'Twenty guide vanes stand in front of the compressor, counted in museum photographs. The number on the hub is invented.',
        ...photo('engine-j58-p4', 'inlet')
      },
      {
        id: 'bypass-ducts',
        category: 'engine',
        title: 'Bypass Ducts & Bellows',
        caption: 'Six ducts run from the compressor case back to the afterburner. At high speed they carry air bled from the compressor around the core.',
        ...photo('engine-j58-p4', 'bypass-ducts')
      },
      {
        id: 'accessories',
        category: 'engine',
        title: 'Front Case Plumbing & Controls',
        caption: 'Fuel, oil and air lines crowd the front case ahead of the bypass ducts. NO STEP – NO HOLD is printed on the ducts, as on the real engine. The data plate wording is our own.',
        ...photo('engine-j58-p4', 'accessories')
      },
      {
        id: 'nozzle',
        category: 'engine',
        title: 'Nozzle Leaves & Shroud',
        caption: 'Twenty-four leaves form the exit, closed here. The outer shroud slides forward as they open. Both travels are estimates.',
        ...photo('engine-j58-p4', 'nozzle')
      }
    ]
  },

  'lot-f600-chassis': {
    subtitle: '1968 Heavy-Duty Conventional · 156 in Wheelbase · 330 V8',
    score: '9.5 / 10',
    scoreNote: 'Family blind review R1, 2 January 2027: 14 extreme-macro plates of the chassis cab, stake bed and stairs, no blockers.',
    tabs: {
      macro: { label: 'Panels Up Close', short: 'Panels', icon: 'collection/objects.svg#inspect' }
    },
    lineage: {
      badge: 'fly-family · Base Chassis',
      links: [
        { id: 'lot-f600-stake', label: 'F-600 Stake Bed' },
        { id: 'lot-f600-stairs', label: 'F-600 Boarding Stairs' },
        { id: 'lot-f100-chassis', label: 'Ford F-100 Chassis' },
        { id: 'lot-f550-chassis', label: 'Ford F-550 Chassis' }
      ]
    },
    specs: [
      { label: 'Wheelbase', value: '156 in, bumper to back of cab 105.5 in' },
      { label: 'Powerplant', value: '330 cu in FT V8, 164 hp net (optional on the 600)' },
      { label: 'Drivetrain', value: '4-speed · two-speed rear axle' },
      { label: 'Brakes', value: 'Vacuum-hydraulic, booster on the frame' },
      { label: 'Tires', value: 'Six, 8.25-20 (listed option)' },
      { label: 'Family', value: 'Stake bed and boarding stairs built' },
      { label: 'Review', value: '9.5 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Red',
        caption: 'The five amber roof lamps were an option on the 600. The turn lamps sit in the FORD 600 castings on the hood sides, not in the grille.',
        ...photo('lot-f600-chassis', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Bare Rails & Dual Rear Wheels',
        caption: 'The straight-top frame waits for a body from the back of the cab to the tail. The fuel tank hangs outside the left rail behind the step.',
        ...photo('lot-f600-chassis', 'rear-quarter')
      },
      {
        id: 'hood-open',
        category: 'engine',
        title: '330 cu in FT V8 Under the Hood',
        caption: 'The optional V8 sits under its round air cleaner. The hood swings up on linkages at the cowl, and the battery sits beside the radiator.',
        ...photo('lot-f600-chassis', 'hood-open')
      },
      {
        id: 'underside',
        category: 'engine',
        title: 'Frame & Driveline From Below',
        caption: 'A two-piece propshaft with a center bearing runs back to the two-speed rear axle. The round brake booster hangs on the frame beside the cab floor.',
        ...photo('lot-f600-chassis', 'underside')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'A black vinyl bench and the 20 in wheel. On the floor stand the four-speed lever in its rubber boot, the parking brake on its ratchet and the orange-knobbed power take-off lever.',
        ...photo('lot-f600-chassis', 'driver-station')
      },
      {
        id: 'cluster-day',
        category: 'macro',
        title: 'Speedometer, Tachometer & Vacuum Gauge',
        caption: 'The speedometer reads to 100 mph, as on surviving trucks. The brake vacuum gauge is on the left and the tachometer on the right, with fuel, temperature, ammeter and oil dials between.',
        ...photo('lot-f600-chassis', 'cluster-day')
      },
      {
        id: 'cluster-night',
        category: 'macro',
        title: 'Instruments After Dark',
        caption: 'The instrument lamps light the printed scales and pointers of all seven dials. The speedometer’s ivory centre, the knobs and their switch plates stay dark.',
        ...photo('lot-f600-chassis', 'cluster-night')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Headlamps & Roof Lamps at Night',
        caption: 'The dipped headlamps throw their light down onto the floor ahead, and the five amber roof lamps mark the top of the cab.',
        ...photo('lot-f600-chassis', 'night')
      }
    ]
  },

  'lot-f600-stake': {
    subtitle: '1968 F-600 · Hardwood Stake Body · USAF Range Support (Sandbox)',
    score: '9.5 / 10',
    scoreNote: 'Family blind review R1, 2 January 2027: 14 extreme-macro plates of the chassis cab, stake bed and stairs, no blockers.',
    lineage: {
      badge: 'fly-family · F-600 Body',
      links: [
        { id: 'lot-f600-chassis', label: 'F-600 Chassis Cab' },
        { id: 'lot-f600-stairs', label: 'F-600 Boarding Stairs' },
        { id: 'lot-m35a2-cargo', label: 'M35A2 Cargo Truck' }
      ]
    },
    specs: [
      { label: 'Body', value: 'About 12 ft hardwood platform, estimated' },
      { label: 'Deck height', value: '43.6 in, as modeled' },
      { label: 'Racks', value: 'Slatted stakes, two swinging rear leaves' },
      { label: 'Markings', value: 'U.S. Air Force 68B 1432, invented' },
      { label: 'Chassis', value: 'Links 365 meshes from the F-600 chassis cab' },
      { label: 'Review', value: '9.5 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Strata Blue',
        caption: 'A wire guard stands on the headboard behind the cab. The Air Force markings and registration are invented for the sandbox.',
        ...photo('lot-f600-stake', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Plank Deck & Stake Racks',
        caption: 'Hardwood slats ride on steel stakes round a plank deck. The rear rack is a pair of leaves that swing out.',
        ...photo('lot-f600-stake', 'rear-quarter')
      },
      {
        id: 'gates-open',
        category: 'engine',
        title: 'Rear Leaves Swung Open',
        caption: 'Each leaf swings 110 degrees on its hinges so a load can go on from a dock. Skid strips run the length of the deck.',
        ...photo('lot-f600-stake', 'gates-open')
      },
      {
        id: 'tool-boxes',
        category: 'engine',
        title: 'Tool Boxes Under the Deck',
        caption: 'Two steel boxes hang under the right sill and one under the left, ahead of the rear wheels. Their doors drop open on hinges along the bottom edge.',
        ...photo('lot-f600-stake', 'tool-boxes')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'The chassis cab’s bench, wheel and floor levers. The power take-off lever drives nothing on this truck.',
        ...photo('lot-f600-stake', 'driver-station')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Clearance Lamps at Night',
        caption: 'Red tail and clearance lamps line the rear sill, and amber markers run along the body. A small lamp lights the registration plate.',
        ...photo('lot-f600-stake', 'night')
      }
    ]
  },

  'lot-f600-stairs': {
    subtitle: '1968 F-600 · Hydraulic Aircraft Boarding Stairs · NASA Unit S-12 (Sandbox)',
    score: '9.5 / 10',
    scoreNote: 'Family blind review R1, 2 January 2027: 14 extreme-macro plates of the chassis cab, stake bed and stairs, no blockers.',
    lineage: {
      badge: 'fly-family · F-600 Body',
      links: [
        { id: 'lot-f600-chassis', label: 'F-600 Chassis Cab' },
        { id: 'lot-f600-stake', label: 'F-600 Stake Bed' },
        { id: 'edwards-stair-truck', label: 'F-350 Crew Access Stairs' },
        { id: 'sca905', label: 'NASA 905' }
      ]
    },
    specs: [
      { label: 'Platform', value: '134 in stowed, 195 in raised' },
      { label: 'Lift', value: 'One slide along the stair’s slope, 99 in' },
      { label: 'Jacks', value: 'Four, lowered before the stair moves' },
      { label: 'Steps', value: 'Eight fold level as the flight rises' },
      { label: 'Markings', value: 'NASA unit S-12 and plate NA-6817, invented' },
      { label: 'Review', value: '9.5 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Stowed for the Road',
        caption: 'The platform rides over the cab roof and the amber beacon. All four jacks are up: the front shoes clear the ground by 9.5 in and the rear pads by 7.6 in. No period photograph of such a truck was found, so the stair follows later Phoenix and Wollard designs.',
        ...photo('lot-f600-stairs', 'front-quarter')
      },
      {
        id: 'raised',
        category: 'exterior',
        title: 'Jacks Down, Stair Raised',
        caption: 'The four jacks take the load before the stair moves. Raised, the platform stands 195 in above the ground.',
        ...photo('lot-f600-stairs', 'raised')
      },
      {
        id: 'lift-rams',
        category: 'engine',
        title: 'Lift Rams & Frame',
        caption: 'The lift rams lie along the stair’s slope inside a steel frame, so one slide carries the whole flight. Below it, the filler steps have folded level. Later trucks set their rams steeper.',
        ...photo('lot-f600-stairs', 'lift-rams')
      },
      {
        id: 'rear-jacks',
        category: 'engine',
        title: 'Rear Jacks & Foot of the Stair',
        caption: 'A red pad on each rear jack takes the load before the stair can move. KEEP CLEAR OF JACKS is lettered on the side body above it.',
        ...photo('lot-f600-stairs', 'rear-jacks')
      },
      {
        id: 'controls',
        category: 'engine',
        title: 'Stair Control Pedestal',
        caption: 'Standing on the apron, the operator works three levers for the jacks, the stair and the platform extension. The panel and its placards are invented.',
        ...photo('lot-f600-stairs', 'controls')
      },
      {
        id: 'driver-station',
        category: 'cockpit',
        title: 'Driver’s Station',
        caption: 'The chassis cab’s bench, wheel and floor levers. On this truck the power take-off lever drives the stair pump.',
        ...photo('lot-f600-stairs', 'driver-station')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Work Lamps on the Raised Stair',
        caption: 'Two lamps on the platform rail light the treads, and two on the side bodies light the foot of the stair. The amber beacon burns on the cab roof.',
        ...photo('lot-f600-stairs', 'night')
      }
    ]
  },

  'b1b': {
    subtitle: '86-0099 · 419th Flight Test Squadron · Edwards',
    score: '8.5 / 10',
    scoreNote: 'Two-pass review, 2 January 2027: 8.5 blind and 7.8 against photographs, with no severe faults. Round 1 scored 7.4.',
    tabs: {
      macro: { label: 'Panels Up Close', short: 'Panels', icon: 'collection/objects.svg#inspect' }
    },
    lineage: {
      badge: 'fly-family · Base Airframe',
      links: [
        { id: 'b52h', label: 'B-52H Stratofortress' },
        { id: 'nb52b', label: 'NB-52B' },
        { id: 'kc135q', label: 'KC-135Q Stratotanker' }
      ]
    },
    specs: [
      { label: 'Length', value: '44.5 m (146 ft)' },
      { label: 'Span', value: '41.8 m at 15°, 24.1 m at 67.5°' },
      { label: 'Engines', value: 'Four GE F101-GE-102 turbofans with afterburners' },
      { label: 'Crew', value: 'Two pilots and two systems officers' },
      { label: 'Bays', value: 'Three, each with an empty rotary launcher' },
      { label: 'Markings', value: '419th FLTS with the ED tail code, a sandbox pairing for this serial' },
      { label: 'Review', value: '8.5 / 10 blind, 7.8 against photographs' }
    ],
    views: [
      {
        id: 'wings-forward',
        category: 'exterior',
        title: 'Wings Forward at 15°',
        caption: 'Fully forward, the wings span 41.8 m, the setting for take-off and landing. Each wing pivots inside the broad fixed glove that blends into the body.',
        ...photo('b1b', 'wings-forward')
      },
      {
        id: 'wings-swept',
        category: 'exterior',
        title: 'Wings Swept Back to 67.5°',
        caption: 'Swept fully back, the span closes to 24.1 m. Each wing slides in under the glove, and its leading edge runs on in line with the glove’s.',
        ...photo('b1b', 'wings-swept')
      },
      {
        id: 'wing-glove',
        category: 'exterior',
        title: 'Wing Root & Glove Cuff',
        caption: 'Seen from above the left wing, the fixed glove blends into the body and ends in a contoured lip. The wing root slides in under it, aft of the red glove position lamp, with the left engine pair, the fin and the tailplane beyond.',
        ...photo('b1b', 'wing-glove')
      },
      {
        id: 'f101-nozzles',
        category: 'engine',
        title: 'F101 Nozzles, Engines 3 and 4',
        caption: 'The right-hand pair of GE F101s ends in nozzles ringed by outer flaps, each with a pressed rib, rivet lines and a lug for its actuator links. Inside each lip, the ribbed afterburner liner catches the light. Service aircraft often fly with these outer flaps removed.',
        ...photo('b1b', 'f101-nozzles')
      },
      {
        id: 'systems-stations',
        category: 'cockpit',
        title: 'Defensive & Offensive Systems Stations',
        caption: 'Behind the pilots, the defensive systems officer sits on the left and the offensive systems officer on the right. Each faces green systems displays over a keyboard and key panel, with a writing table below. On the aircraft one wide display spans the aisle. The model splits it to leave the aisle open.',
        ...photo('b1b', 'systems-stations')
      },
      {
        id: 'panel-day',
        category: 'macro',
        title: 'Instrument Panel by Day',
        caption: 'Each pilot has two color displays: a flight display with the horizon over a compass card, and a navigation display. Between them sit the standby horizon, airspeed and altimeter and the vertical engine tapes, under the fire warning panel. The landing gear handle is just below center, and the rudder pedal shafts run beneath.',
        ...photo('b1b', 'panel-day')
      },
      {
        id: 'panel-night',
        category: 'macro',
        title: 'Instrument Panel at Night',
        caption: 'The same panel with the backlighting on and the cabin floods off. Only the printed scales, legends and display faces glow. The knobs, switches and handles stay dark.',
        ...photo('b1b', 'panel-night')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Lamps at Night',
        caption: 'The taxi lamp on the nose leg lights the pavement ahead of the nose wheel. A red beacon glows on top of the body, and the belly beacon tints the pavement red beneath it. Red position lamps burn on the left wingtip and glove, and a small green one on the right wingtip. The formation strips and the slipway lamps on the nose glow pale. Lamp strengths and the night sky light are estimated.',
        ...photo('b1b', 'night')
      }
    ]
  },

  'f15a': {
    subtitle: '76-0071 · 71st TFS, 1st TFW, Langley, April 1980 · Compass Ghost Gray',
    score: '8.4 / 10',
    scoreNote: 'Two-pass review of all four finishes, R1, 2 January 2027: 8.4 blind and 8.4 against photographs, no severe blockers.',
    tabs: {
      engine: { label: 'Twin F100 Nozzles', short: 'Mechanical', icon: 'collection/objects.svg#engine' }
    },
    lineage: {
      badge: 'fly-family · Base Airframe',
      links: [
        { id: 'f15a-nasa-dryden', label: 'NASA 835' },
        { id: 'f15a-edwards-412tw', label: '412th Test Wing' },
        { id: 'f15a-air-superiority-blue', label: 'Air Superiority Blue' },
        { id: 'engine-f100-pw', label: 'F100 Turbofan' }
      ]
    },
    specs: [
      { label: 'Length', value: '63.75 ft (19.43 m)' },
      { label: 'Span', value: '42.81 ft (13.05 m)' },
      { label: 'Height', value: '18.45 ft (5.62 m) to the top of the fins' },
      { label: 'Engines', value: 'Two F100-PW-100 afterburning turbofans' },
      { label: 'Seat', value: 'ACES II, assumed refitted by 1980' },
      { label: 'Family', value: 'Four finishes on one airframe' },
      { label: 'Review', value: '8.4 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter in Compass Ghost Gray',
        caption: '76-0071 of the 71st Tactical Fighter Squadron at Langley, in Compass Ghost Gray with the FF code on its fins. Paint and stencil placement are estimates from other Eagles.',
        ...photo('f15a', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Twin Fins & Stabilators',
        caption: 'The two upright fins and the all-moving stabilators sit on booms either side of the engines. The narrow red fin band, the Tactical Air Command shield and the black FF follow a 1982 photograph of other 71st squadron Eagles.',
        ...photo('f15a', 'rear-quarter')
      },
      {
        id: 'planform',
        category: 'exterior',
        title: 'Planform From Above',
        caption: 'The wing spans 13.05 m between its clipped tips, as on the 1974 general arrangement drawing. The speed brake lies closed on the spine behind the cockpit.',
        ...photo('f15a', 'planform')
      },
      {
        id: 'nozzles',
        category: 'engine',
        title: 'Twin F100 Nozzles',
        caption: 'Both nozzles rest at their closed stop. Early Eagles carried outer flaps over them. The model leaves those off, so each nozzle’s 15 flaps, the seals between them and the rods that work them are in view.',
        ...photo('f15a', 'nozzles')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Position & Anti-Collision Lamps',
        caption: 'The red and green wing-tip lamps and the red anti-collision lenses in both wing-root leading edges are lit. The lamp strengths are estimated.',
        ...photo('f15a', 'night')
      }
    ]
  },

  'f15a-nasa-dryden': {
    subtitle: '71-0287 as NASA 835 · Dryden Flight Research · Gloss White',
    score: '8.4 / 10',
    scoreNote: 'Two-pass review of all four finishes, R1, 2 January 2027: 8.4 blind and 8.4 against photographs, no severe blockers.',
    lineage: {
      badge: 'fly-family · Eagle Airframe',
      links: [
        { id: 'f15a', label: 'F-15A 76-0071' },
        { id: 'f15a-edwards-412tw', label: '412th Test Wing' },
        { id: 'f15a-air-superiority-blue', label: 'Air Superiority Blue' },
        { id: 'engine-f100-pw', label: 'F100 Turbofan' }
      ]
    },
    specs: [
      { label: 'Aircraft', value: 'F-15A 71-0287, NASA 835' },
      { label: 'Finish', value: 'Gloss white, black anti-glare panel' },
      { label: 'Nose', value: 'F-15 HIDEC between arrowheads' },
      { label: 'Cheatline', value: 'Blue and red, not seen in photographs' },
      { label: 'Not modeled', value: 'Nose boom' },
      { label: 'Shared', value: 'Airframe, cockpit, seat and gear' },
      { label: 'Engines', value: 'Two F100-PW-100 afterburning turbofans' },
      { label: 'Review', value: '8.4 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'NASA 835 in Gloss White',
        caption: 'The white finish, black anti-glare panel, NASA worm and 835 follow NASA photographs of 71-0287. No photograph found shows the blue and red cheatline, and the nose boom is not modeled. The airframe, cockpit, seat, gear and F100 nozzles are the base Eagle’s.',
        ...photo('f15a-nasa-dryden', 'front-quarter')
      },
      {
        id: 'planform',
        category: 'exterior',
        title: 'NASA 835 From Above',
        caption: 'The black anti-glare panel runs from the radome to the windscreen. The paired black wedges on each wing are invented photo targets, with faint rows of invented pressure-port dots.',
        ...photo('f15a-nasa-dryden', 'planform')
      },
      {
        id: 'nose',
        category: 'exterior',
        title: 'F-15 HIDEC on the Nose',
        caption: 'The nose legend sits between two arrowheads, as in a 1991 NASA photograph of the aircraft. The cheatline below it is a sandbox addition.',
        ...photo('f15a-nasa-dryden', 'nose')
      }
    ]
  },

  'f15a-edwards-412tw': {
    subtitle: '76-0116 · 412th Test Wing, Edwards · Compass Ghost Gray · Sandbox Scheme',
    score: '8.4 / 10',
    scoreNote: 'Two-pass review of all four finishes, R1, 2 January 2027: 8.4 blind and 8.4 against photographs, no severe blockers.',
    lineage: {
      badge: 'fly-family · Eagle Airframe',
      links: [
        { id: 'f15a', label: 'F-15A 76-0071' },
        { id: 'f15a-nasa-dryden', label: 'NASA 835' },
        { id: 'f15a-air-superiority-blue', label: 'Air Superiority Blue' },
        { id: 'engine-f100-pw', label: 'F100 Turbofan' }
      ]
    },
    specs: [
      { label: 'Aircraft', value: 'F-15A 76-0116' },
      { label: 'Code', value: 'ED, 412 TW on the fin band' },
      { label: 'Finish', value: 'Compass Ghost grays' },
      { label: 'Orange', value: 'Fin, wing-tip and stabilator bands, unverified' },
      { label: 'Shared', value: 'Airframe, cockpit, seat and gear' },
      { label: 'Engines', value: 'Two F100-PW-100 afterburning turbofans' },
      { label: 'Review', value: '8.4 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: '412th Test Wing Eagle',
        caption: 'The Compass Ghost grays carry the ED code of Edwards and AIR FORCE FLIGHT TEST CENTER on the nose. The orange bands follow the first YF-15A’s test panels. No photograph found shows them on a gray Eagle. The airframe, cockpit, seat, gear and F100 nozzles are the base Eagle’s.',
        ...photo('f15a-edwards-412tw', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Orange Bands on the Tips',
        caption: 'Orange bands cross the fin tops, wing tips and stabilator tips. The fin reads ED and AF 76 116.',
        ...photo('f15a-edwards-412tw', 'rear-quarter')
      },
      {
        id: 'fin',
        category: 'exterior',
        title: 'ED Code & Orange Tips',
        caption: '412 TW is lettered in white on the orange fin band, over the black ED code and the serial. The stabilator tip is orange too.',
        ...photo('f15a-edwards-412tw', 'fin')
      }
    ]
  },

  'f15a-air-superiority-blue': {
    subtitle: 'YF-15A 71-0280 Finish · Edwards, 1972 · Air Superiority Blue',
    score: '8.4 / 10',
    scoreNote: 'Two-pass review of all four finishes, R1, 2 January 2027: 8.4 blind and 8.4 against photographs, no severe blockers.',
    lineage: {
      badge: 'fly-family · Eagle Airframe',
      links: [
        { id: 'f15a', label: 'F-15A 76-0071' },
        { id: 'f15a-nasa-dryden', label: 'NASA 835' },
        { id: 'f15a-edwards-412tw', label: '412th Test Wing' },
        { id: 'engine-f100-pw', label: 'F100 Turbofan' }
      ]
    },
    specs: [
      { label: 'Aircraft', value: 'YF-15A 71-0280' },
      { label: 'Finish', value: 'Air Superiority Blue, FS 35450' },
      { label: 'Titles', value: 'USAF, F-15 and McDonnell Douglas' },
      { label: 'Left off', value: 'Orange test panels' },
      { label: 'Not modeled', value: 'Nose boom and square wing tips' },
      { label: 'Shared', value: 'Airframe, cockpit, seat and gear' },
      { label: 'Engines', value: 'Two F100-PW-100 afterburning turbofans' },
      { label: 'Review', value: '8.4 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: '71-0280 in Air Superiority Blue',
        caption: 'The first YF-15A flew from Edwards in this blue. Its orange test panels are left off, and its nose boom and square early wing tips are not modeled. The airframe, cockpit, seat, gear and F100 nozzles are the base Eagle’s.',
        ...photo('f15a-air-superiority-blue', 'front-quarter')
      },
      {
        id: 'planform',
        category: 'exterior',
        title: '71-0280 From Above',
        caption: 'USAF is lettered across the right wing and the national insignia sits on the left one. The orange test panels are left off.',
        ...photo('f15a-air-superiority-blue', 'planform')
      },
      {
        id: 'nose',
        category: 'exterior',
        title: 'USAF & F-15 on the Nose',
        caption: 'The F-15 and McDonnell Douglas titles and a large USAF run ahead of the national insignia.',
        ...photo('f15a-air-superiority-blue', 'nose')
      }
    ]
  },

  'engine-f1': {
    subtitle: 'F-1 Kerosene & Liquid-Oxygen Engine · Saturn V S-IC · Bare Museum Finish',
    score: '8.7 / 10',
    scoreNote: 'Two-pass review, 2 January 2027: 8.7 blind and 8.6 against photographs. The first round scored 4.5.',
    tabs: {
      engine: { label: 'Close-Ups & Saturn V Center', short: 'Mechanical', icon: 'collection/objects.svg#engine' }
    },
    lineage: {
      badge: 'fly-family · Shared Engine',
      links: [
        { id: 'engine-j2', label: 'J-2 Engine' },
        { id: 'apollo-11', label: 'Saturn V AS-506' },
        { id: 'apollo-13', label: 'Saturn V AS-508' },
        { id: 'engine-rs25', label: 'RS-25 Engine' },
        { id: 'engine-f100-pw', label: 'F100 Turbofan' },
        { id: 'engine-j58-p4', label: 'J58 Turbojet' }
      ]
    },
    specs: [
      { label: 'Type', value: 'Kerosene and liquid-oxygen booster engine' },
      { label: 'Length', value: '230 in (5.84 m) overall' },
      { label: 'Exit', value: '140 in inside, 147 in over the aft hatband' },
      { label: 'Expansion', value: '10:1 at the chamber joint, 16:1 at the exit' },
      { label: 'Dry weight', value: 'About 18,500 lb' },
      { label: 'Installed', value: 'Five in each Saturn V S-IC' },
      { label: 'Review', value: '8.7 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Bare F-1, Turbopump Side',
        caption: 'The turbopump stands beside the chamber, with the heat exchanger below it. Brazed tubes form the chamber down to the bolted-on nozzle extension. The actuator tops pin to the stage, not shown here.',
        ...photo('engine-f1', 'front-quarter')
      },
      {
        id: 'actuator-side',
        category: 'exterior',
        title: 'Gimbal Actuator Side',
        caption: 'Two gimbal actuators reach down this side to lugs on welded struts. They belong to the stage, and the fixed centre engine had none.',
        ...photo('engine-f1', 'actuator-side')
      },
      {
        id: 'turbopump',
        category: 'engine',
        title: 'Turbopump & Interface Panel',
        caption: 'The turbopump carries its oxygen pump on top, the kerosene pump below it and the turbine at the bottom, above the heat exchanger. The riveted panel on top closed the gap to the stage’s heat shield.',
        ...photo('engine-f1', 'turbopump')
      },
      {
        id: 'exhaust',
        category: 'engine',
        title: 'Inverted Y & Exhaust Manifold',
        caption: 'Below the heat exchanger, its bellows lead into an inverted Y that splits the turbine exhaust into the manifold ring. The ring feeds the gas into the nozzle extension to cool its inner wall.',
        ...photo('engine-f1', 'exhaust')
      },
      {
        id: 'ksc-sic',
        category: 'engine',
        title: 'Five F-1s Under S-IC-T',
        caption: 'At the Apollo/Saturn V Center, the S-IC-T test stage lies on its side with five bare F-1s at its tail. The display piers are simplified.',
        ...photo('engine-f1', 'ksc-sic')
      }
    ]
  },

  'engine-j2': {
    subtitle: 'J-2 Liquid-Hydrogen & Liquid-Oxygen Engine · Saturn V Upper Stages',
    score: '8.7 / 10',
    scoreNote: 'Two-pass review, 2 January 2027: 8.7 blind and 8.6 against photographs. The first round scored 4.5.',
    tabs: {
      engine: { label: 'Close-Ups & Saturn V Center', short: 'Mechanical', icon: 'collection/objects.svg#engine' }
    },
    lineage: {
      badge: 'fly-family · Shared Engine',
      links: [
        { id: 'engine-f1', label: 'F-1 Engine' },
        { id: 'apollo-11', label: 'Saturn V AS-506' },
        { id: 'apollo-13', label: 'Saturn V AS-508' },
        { id: 'engine-rs25', label: 'RS-25 Engine' },
        { id: 'engine-f100-pw', label: 'F100 Turbofan' },
        { id: 'engine-j58-p4', label: 'J58 Turbojet' }
      ]
    },
    specs: [
      { label: 'Type', value: 'Liquid-hydrogen and liquid-oxygen engine' },
      { label: 'Length', value: '133 in (3.38 m) overall' },
      { label: 'Exit', value: '77 in inside, 80.75 in over the exit ring' },
      { label: 'Expansion', value: '27.5:1' },
      { label: 'Thrust', value: '230,000 lbf rating' },
      { label: 'Installed', value: 'Five in the S-II, one in the S-IVB' },
      { label: 'Review', value: '8.7 / 10 blind score' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Fuel Pump & Control Side',
        caption: 'The hydrogen pump stands beside the chamber with its foam-covered discharge duct. The electrical control and instrument packages hang on the chamber beside it.',
        ...photo('engine-j2', 'front-quarter')
      },
      {
        id: 'start-tank-side',
        category: 'exterior',
        title: 'Start Tank Side',
        caption: 'The pale sphere on this side is the start tank. On the right, the oxygen pump’s flat scroll sits under its inlet bellows.',
        ...photo('engine-j2', 'start-tank-side')
      },
      {
        id: 'turbopumps',
        category: 'engine',
        title: 'Inlet Bellows, Hydrogen Pump & Foam Duct',
        caption: 'Both propellants enter through ducts with flexible bellows, linked by clevis struts. Below the nearer one, the hydrogen pump sends its fuel down a foam-covered duct to the main fuel valve.',
        ...photo('engine-j2', 'turbopumps')
      },
      {
        id: 'nozzle',
        category: 'engine',
        title: 'Tube-Wall Nozzle',
        caption: 'Brazed stainless-steel tubes form the bell, held by hat bands. Hydrogen enters at the lower ring and cools the wall on its way to the injector.',
        ...photo('engine-j2', 'nozzle')
      },
      {
        id: 'ksc-sii',
        category: 'engine',
        title: 'Five J-2s Under S-II-14',
        caption: 'At the Apollo/Saturn V Center, the S-II-14 stage lies on its side with five J-2s at its tail. The display piers are simplified, and the engines’ hat-band insulation is not modelled.',
        ...photo('engine-j2', 'ksc-sii')
      }
    ]
  },

  'engine-rs25': {
    subtitle: 'RS-25 Space Shuttle Main Engine · STS-1 Configuration',
    score: '8.4 / 10',
    scoreNote: 'Two-pass review, 2 January 2027: 8.4 blind and 8.2 against photographs. These are the engine\'s own scores within a 59-plate review of the Shuttle hardware and fleet.',
    tabs: {
      engine: { label: 'Close-Ups', short: 'Mechanical', icon: 'collection/objects.svg#engine' }
    },
    lineage: {
      badge: 'fly-family · Shared Engine',
      links: [
        { id: 'sts-1', label: 'Columbia' },
        { id: 'sts-6', label: 'Challenger' },
        { id: 'sts-26', label: 'Discovery' },
        { id: 'sts-134', label: 'Endeavour' },
        { id: 'sts-135', label: 'Atlantis' },
        { id: 'engine-f1', label: 'F-1 Engine' },
        { id: 'engine-j2', label: 'J-2 Engine' },
        { id: 'engine-f100-pw', label: 'F100 Turbofan' }
      ]
    },
    specs: [
      { label: 'Type', value: 'Hydrogen and oxygen, two preburners' },
      { label: 'Thrust', value: '470,000 lb vacuum, 375,000 lb sea level' },
      { label: 'Throttle', value: '65 to 109 % of rated power' },
      { label: 'Injector', value: '600 elements, ring and five radial baffles' },
      { label: 'Installed', value: 'Three in each orbiter’s tail' },
      { label: 'Powerhead', value: 'Layout estimated from photographs' },
      { label: 'Review', value: '8.4 / 10 blind score' }
    ],
    views: [
      {
        id: 'three-quarter',
        category: 'exterior',
        title: 'Fuel Side on the Nozzle Lip',
        caption: 'The engine stands on the lip of its nozzle. On this fuel side, the fuel inlet duct curves down beside the finned controller. Dark insulation and bright bands wrap the bell.',
        ...photo('engine-rs25', 'three-quarter')
      },
      {
        id: 'upper-side',
        category: 'exterior',
        title: 'Upper Side & Transfer Duct',
        caption: 'This side faces up when the engine is installed. The two propellant inlet ducts cross the powerhead, and a transfer duct, slimmer than the inlet ducts, bends down the bell to its steerhorn near the lip.',
        ...photo('engine-rs25', 'upper-side')
      },
      {
        id: 'powerhead',
        category: 'engine',
        title: 'Powerhead: Preburners & Turbopumps',
        caption: 'Two preburners stand on the hot-gas manifold, each above its high-pressure turbopump. The inlet ducts run down either side to the low-pressure pumps, and a sleeve of insulation covers the oxygen duct. The layout is estimated from photographs.',
        ...photo('engine-rs25', 'powerhead')
      },
      {
        id: 'throat',
        category: 'engine',
        title: 'Throat Rings & Main Fuel Valve',
        caption: 'The nozzle’s coolant lines end in the lower ring, each in a bolted boss. The high-pressure fuel duct runs through the main fuel valve into the upper ring, and a branch from the valve feeds the lower one. The coolant control valve sits on the upper ring at left.',
        ...photo('engine-rs25', 'throat')
      },
      {
        id: 'steerhorn',
        category: 'engine',
        title: 'Transfer Duct & Steerhorn',
        caption: 'Bolted saddles hold this transfer duct to the bands, and an S-bend in it spans three of them. Near the lip it splits at a steerhorn into two legs that turn down into the inlet ring. Drain lines run beside it.',
        ...photo('engine-rs25', 'steerhorn')
      },
      {
        id: 'injector',
        category: 'engine',
        title: 'Main Injector Through the Throat',
        caption: 'With the engine laid on its side, the view runs up the nozzle to the copper throat, which frames the injector face. A ring baffle and five radial baffles divide it. Its 600 elements are documented; their layout is estimated.',
        ...photo('engine-rs25', 'injector')
      }
    ]
  },

  'northrop-t-38a-talon-nasa-915': {
    subtitle: 'NASA 915 · 65-10357 · Patrick AFB Scheme, 1969',
    score: '8.5 / 10',
    scoreNote: 'Two-pass review of the T-38 family, 2 January 2027: 8.5 blind and 8.0 against photographs, with no severe blockers.',
    lineage: {
      badge: 'fly-family · Base Airframe',
      links: [
        { id: 't38n-nasa-901', label: 'T-38N NASA 901' },
        { id: 't38a-edwards-tps', label: 'T-38A Test Pilot School' },
        { id: 'at38b-aggressor', label: 'AT-38B 65-10450' },
        { id: 'f5f', label: 'F-5F Tiger II' }
      ]
    },
    specs: [
      { label: 'Length', value: '46 ft 4 in, probe to exhaust' },
      { label: 'Span', value: '25 ft 3 in' },
      { label: 'Height', value: '12 ft 11 in to the fin' },
      { label: 'Engines', value: 'Two J85-GE-5, 2,900 lbf each at maximum' },
      { label: 'Fuel', value: '583 US gal usable' },
      { label: 'Family', value: 'Four schemes on one airframe' },
      { label: 'Review', value: '8.5 / 10 blind, 8.0 against photographs' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Front Three-Quarter',
        caption: 'NASA 915 in the scheme photographed at Patrick Air Force Base in 1969: white overall, with a dark nose crown, a striped probe and NASA emblems on the nose and fin. The travel pod hangs on the centreline pylon.',
        ...photo('northrop-t-38a-talon-nasa-915', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Rear Three-Quarter',
        caption: 'NASA and 915 sit under the fin emblem. Two orange-red lines mark the engine bay joint ahead of the twin tailpipes, and the fuselage narrows at the wing and swells again over the engines.',
        ...photo('northrop-t-38a-talon-nasa-915', 'rear-quarter')
      },
      {
        id: 'above',
        category: 'exterior',
        title: 'From Above',
        caption: 'Seen from above, the thin wing spans 25 ft 3 in on an aircraft 46 ft 4 in long. The two hoods close over the cockpits one behind the other.',
        ...photo('northrop-t-38a-talon-nasa-915', 'above')
      },
      {
        id: 'cockpits',
        category: 'cockpit',
        title: 'Tandem Cockpits Through the Hoods',
        caption: 'The student sits ahead and the instructor behind, each on an ejection seat with a red headrest under a hood of its own. A fixed arch separates the two cockpits.',
        ...photo('northrop-t-38a-talon-nasa-915', 'cockpits')
      },
      {
        id: 'night',
        category: 'night',
        title: 'Position Lights & Beacons at Night',
        caption: 'The red position lights beside the nose and on the port wingtip face the camera, with the small green one on the far wingtip. The red beacon tops the fin, above the white tail light on its trailing edge. The second beacon, out of sight under the fuselage, lights the nose of the travel pod red, and the white belly light glints on top of the pod. The lamp strengths are estimated.',
        ...photo('northrop-t-38a-talon-nasa-915', 'night')
      }
    ]
  },

  't38n-nasa-901': {
    subtitle: 'N901NA · NASA Band Scheme · 1969 Analogue Cockpit',
    score: '8.5 / 10',
    scoreNote: 'Two-pass review of the T-38 family, 2 January 2027: 8.5 blind and 8.0 against photographs, with no severe blockers.',
    lineage: {
      badge: 'fly-family · Talon Airframe',
      links: [
        { id: 'northrop-t-38a-talon-nasa-915', label: 'T-38A NASA 915' },
        { id: 't38a-edwards-tps', label: 'T-38A Test Pilot School' },
        { id: 'at38b-aggressor', label: 'AT-38B 65-10450' },
        { id: 'f5f', label: 'F-5F Tiger II' }
      ]
    },
    specs: [
      { label: 'Tail', value: 'NASA 901 · N901NA' },
      { label: 'Scheme', value: 'White, dark blue band, light blue pinstripes' },
      { label: 'Cockpit', value: '1969 analogue panels, T-38N avionics not modelled' },
      { label: 'Length', value: '46 ft 4 in, probe to exhaust' },
      { label: 'Span', value: '25 ft 3 in' },
      { label: 'Height', value: '12 ft 11 in to the fin' },
      { label: 'Engines', value: 'Two J85-GE-5, 2,900 lbf each at maximum' },
      { label: 'Review', value: '8.5 / 10 blind, 8.0 against photographs' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'NASA 901, Front Three-Quarter',
        caption: 'White with the dark blue band and light blue pinstripes of NASA’s later fleet, a NASA emblem on the nose and N901NA aft. Airframe, cockpits and landing gear are shared with NASA 915.',
        ...photo('t38n-nasa-901', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'NASA 901, Rear Three-Quarter',
        caption: 'The band runs the length of the fuselage, under the fin with its emblem, NASA and 901.',
        ...photo('t38n-nasa-901', 'rear-quarter')
      },
      {
        id: 'markings',
        category: 'exterior',
        title: 'NASA 901, Aft Fuselage & Fin',
        caption: 'The flag above the fin emblem is a sandbox addition. No photograph of N901NA has been found, so the band, the registration and the fin lettering follow other NASA jets.',
        ...photo('t38n-nasa-901', 'markings')
      }
    ]
  },

  't38a-edwards-tps': {
    subtitle: '64-13197 · USAF Test Pilot School · Interpreted Scheme',
    score: '8.5 / 10',
    scoreNote: 'Two-pass review of the T-38 family, 2 January 2027: 8.5 blind and 8.0 against photographs, with no severe blockers.',
    lineage: {
      badge: 'fly-family · Talon Airframe',
      links: [
        { id: 'northrop-t-38a-talon-nasa-915', label: 'T-38A NASA 915' },
        { id: 't38n-nasa-901', label: 'T-38N NASA 901' },
        { id: 'at38b-aggressor', label: 'AT-38B 65-10450' },
        { id: 'f5f', label: 'F-5F Tiger II' }
      ]
    },
    specs: [
      { label: 'Tail', value: 'ED · AF 64 · 197' },
      { label: 'Scheme', value: 'White and fluorescent orange, interpreted' },
      { label: 'Length', value: '46 ft 4 in, probe to exhaust' },
      { label: 'Span', value: '25 ft 3 in' },
      { label: 'Height', value: '12 ft 11 in to the fin' },
      { label: 'Engines', value: 'Two J85-GE-5, 2,900 lbf each at maximum' },
      { label: 'Review', value: '8.5 / 10 blind, 8.0 against photographs' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'Test Pilot School, Front Three-Quarter',
        caption: 'Fluorescent orange on the nose, wingtips and fin cap, with a blue and orange lightning stripe. Airframe, cockpits and landing gear are shared with NASA 915.',
        ...photo('t38a-edwards-tps', 'front-quarter')
      },
      {
        id: 'rear-quarter',
        category: 'exterior',
        title: 'Test Pilot School, Rear Three-Quarter',
        caption: 'U.S. AIR FORCE is lettered behind the hoods, with USAF on the starboard wing. The layout is an interpretation: no photograph of 64-13197 in this scheme has been found.',
        ...photo('t38a-edwards-tps', 'rear-quarter')
      },
      {
        id: 'markings',
        category: 'exterior',
        title: 'Test Pilot School, Aft Fuselage & Fin',
        caption: 'The fin carries the ED tail code over AF 64 and 197, under the orange cap. USAF TEST PILOT SCHOOL runs above the stripe, ahead of the fuselage insignia.',
        ...photo('t38a-edwards-tps', 'markings')
      }
    ]
  },

  'at38b-aggressor': {
    subtitle: '65-10450 · HM Two-Tone Grey · Estimated Pattern',
    score: '8.5 / 10',
    scoreNote: 'Two-pass review of the T-38 family, 2 January 2027: 8.5 blind and 8.0 against photographs, with no severe blockers.',
    lineage: {
      badge: 'fly-family · Talon Airframe',
      links: [
        { id: 'northrop-t-38a-talon-nasa-915', label: 'T-38A NASA 915' },
        { id: 't38n-nasa-901', label: 'T-38N NASA 901' },
        { id: 't38a-edwards-tps', label: 'T-38A Test Pilot School' },
        { id: 'f5f', label: 'F-5F Tiger II' }
      ]
    },
    specs: [
      { label: 'Tail', value: 'HM · AF 65 · 450' },
      { label: 'Scheme', value: 'Two greys, estimated edge and tones' },
      { label: 'Not modelled', value: 'Gunsight, gun camera, practice dispenser' },
      { label: 'Length', value: '46 ft 4 in, probe to exhaust' },
      { label: 'Span', value: '25 ft 3 in' },
      { label: 'Height', value: '12 ft 11 in to the fin' },
      { label: 'Engines', value: 'Two J85-GE-5, 2,900 lbf each at maximum' },
      { label: 'Review', value: '8.5 / 10 blind, 8.0 against photographs' }
    ],
    views: [
      {
        id: 'front-quarter',
        category: 'exterior',
        title: 'AT-38B, Front Three-Quarter',
        caption: 'Two greys with a soft wavy edge, toned-down insignia and nose number 50. The tones, edge and number are estimates. Airframe, cockpits and landing gear are shared with NASA 915.',
        ...photo('at38b-aggressor', 'front-quarter')
      },
      {
        id: 'markings',
        category: 'exterior',
        title: 'AT-38B, Aft Fuselage & Fin',
        caption: 'The fin carries the HM tail code over AF 65 and 450 in near-black, with a toned-down insignia on the fuselage below.',
        ...photo('at38b-aggressor', 'markings')
      }
    ]
  }
};

// Every body built on one chassis. The gallery adds the siblings to each dossier
// as a Variants section, using the lead picture each sibling already has.
window.DOWNRANGE_FAMILIES = [
  ['lot-f100-chassis', 'ford-f-100-flareside-1957-60-tow-pickup-1', 'lot-f100-styleside', 'ford-f-100-utility-1957-60-enclosed-body'],
  ['lot-c10-chassis', 'lot-c10-fleetside', 'lot-c10-followme'],
  ['lot-d100-chassis', 'lot-d100-utiline', 'lot-d100-sweptline'],
  ['lot-p30-chassis', 'lot-p30-astrovan'],
  ['lot-hmmwv-chassis', 'lot-hmmwv-patrol', 'lot-hmmwv-ambulance'],
  ['lot-m35a2-chassis', 'lot-m35a2-cargo', 'lot-m49a2c-fueler'],
  ['lot-malibu-sedan', 'lot-chevelle-sp14', 'lot-chevelle-wagon'],
  ['lot-f550-chassis', 'lot-f550-utility', 'lot-f550-rescue'],
  ['lot-econoline-base', 'lot-econoline-nasa', 'lot-econoline-usaf'],
  ['lot-f600-chassis', 'lot-f600-stake', 'lot-f600-stairs'],
  ['f15a', 'f15a-nasa-dryden', 'f15a-edwards-412tw', 'f15a-air-superiority-blue'],
  ['northrop-t-38a-talon-nasa-915', 't38n-nasa-901', 't38a-edwards-tps', 'at38b-aggressor']
];

// Related models for cards that have no dossier of their own.
window.DOWNRANGE_RELATED = {
  'm275-tractor-6-6-olive-finish': [{ id: 'lot-m35a2-chassis', label: 'M35A2 Chassis Cab' }, { id: 'lot-m35a2-cargo', label: 'M35A2 Cargo Truck' }],
  'clark-cortez-apollo-7-crew-transfer': [{ id: 'lot-p30-astrovan', label: 'NASA Astrovan' }, { id: 'lot-p30-chassis', label: 'P30 Chassis' }],
  'sh3d': [{ id: 'uss-hornet-cvs-12', label: 'USS Hornet' }, { id: 'crew-study245-flight', label: 'Flight Crew' }],
  'f4j': [{ id: 'aircraft-ordnance', label: 'Aircraft Ordnance' }],
  'f14a': [{ id: 'aircraft-ordnance', label: 'Aircraft Ordnance' }, { id: 'crew-study245-flight', label: 'Flight Crew' }],
  'a6a': [{ id: 'aircraft-ordnance', label: 'Aircraft Ordnance' }],
  'gemini-transfer-van-gemini-iii-crew-transfer': [{ id: 'lot-p30-astrovan', label: 'NASA Astrovan' }],
  'edwards-follow-me': [{ id: 'lot-c10-followme', label: 'C10 Follow Me' }],
  'edwards-police': [{ id: 'lot-hmmwv-patrol', label: 'HMMWV Patrol' }, { id: 'lot-chevelle-sp14', label: 'Chevelle SP-14' }, { id: 'crew-study245-duty', label: 'Base Operations' }],
  'edwards-crash-truck': [{ id: 'lot-f550-rescue', label: 'F-550 Squad 1' }],
  'r5-refueler': [{ id: 'lot-m49a2c-fueler', label: 'M49A2C Fuel Truck' }, { id: 'lot-r11-refueler', label: 'R-11 Refueler' }],
  'c5m': [{ id: 'crew-study245-flight', label: 'Flight Crew' }],
  'edwards-town': [{ id: 'edwards-exchange', label: 'Base Exchange' }, { id: 'edwards-commissary', label: 'Commissary' }, { id: 'edwards-lanes', label: 'High Desert Lanes' }, { id: 'edwards-burger', label: 'Burger King' }, { id: 'edwards-coffee', label: 'Starbucks' }, { id: 'edwards-dining', label: 'Joshua Tree Dining' }, { id: 'edwards-lodging', label: 'High Desert Inn' }],
  'edwards-dryden-front': [{ id: 'lot-chevelle-wagon', label: 'NASA Chevelle Wagon' }],
  'x15a2': [{ id: 'edwards-museum', label: 'Flight Test Museum' }, { id: 'nb52b', label: 'NB-52B' }],
  'sr71': [{ id: 'edwards-museum', label: 'Flight Test Museum' }, { id: 'engine-j58-p4', label: 'J58-P4 Engine' }],
  'edwards-main-gate': [{ id: 'edwards-museum', label: 'Flight Test Museum' }, { id: 'edwards-town', label: 'Fitzgerald Boulevard' }],
  'ksc-vab': [{ id: 'ksc-press-site', label: 'Press Site' }, { id: 'ksc-lcc', label: 'Launch Control Center' }],
  'ksc-lcc': [{ id: 'ksc-press-site', label: 'Press Site' }, { id: 'ksc-vab', label: 'Vehicle Assembly Building' }],
  'vandenberg-airfield': [{ id: 'vandenberg-tower', label: 'Control Tower' }, { id: 'vandenberg-ops', label: 'Base Operations' }, { id: 'vandenberg-fire-station', label: 'Fire Station 1' }, { id: 'vandenberg-exchange', label: 'Exchange' }],
  'hangar-s': [{ id: 'integration-hangar', label: 'Integration Hangar' }],
  'sts-6': [{ id: 'engine-rs25', label: 'RS-25 Main Engine' }],
  'sts-26': [{ id: 'engine-rs25', label: 'RS-25 Main Engine' }],
  'sts-134': [{ id: 'engine-rs25', label: 'RS-25 Main Engine' }],
  'sts-135': [{ id: 'engine-rs25', label: 'RS-25 Main Engine' }],
  'apollo-11': [{ id: 'engine-f1', label: 'F-1 Engine' }, { id: 'engine-j2', label: 'J-2 Engine' }],
  'apollo-13': [{ id: 'engine-f1', label: 'F-1 Engine' }, { id: 'engine-j2', label: 'J-2 Engine' }],
  'edwards-stair-truck': [{ id: 'lot-f600-stairs', label: 'F-600 Boarding Stairs' }],
  'edwards-support-van': [{ id: 'lot-econoline-base', label: 'Econoline E-350' }],
  'edwards-crew-van': [{ id: 'lot-econoline-nasa', label: 'Econoline NASA Crew Van' }]
};
