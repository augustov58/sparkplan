/**
 * NEC 2023 Informative Annex D, the dwelling examples, against SparkPlan's
 * Article 220 functions. Inputs and expected values are the Annex's own.
 *
 * Three kinds of test:
 * 1. "matches the Annex": the published answer.
 * 2. "differs": SparkPlan is higher than the Annex, either on purpose (a PE
 *    ruling, or a choice the app tells the user about) or because an input is
 *    missing. The test pins SparkPlan's value and names the Annex's.
 * 3. `it.fails`, "KNOWN GAP": the assertion holds the code's value and
 *    SparkPlan doesn't meet it yet. When the calculation is fixed the test
 *    turns red; change `it.fails` to `it`.
 */
import { describe, it, expect } from 'vitest';
import {
  calculateDwellingStandardLoad,
  calculateMultiFamilyLoad,
  calculateSingleFamilyLoad,
  type DwellingLoadItem,
} from '../services/calculations/residentialLoad';
import { getMultiFamilyDemandFactor } from '../services/calculations/multiFamilyEV';
import { calculateAggregatedLoad } from '../services/calculations/upstreamLoadAggregation';
import { getCookingDemandVA, getRangeDemand } from '../data/nec/table-220-55';
import { getEgcSize } from '../data/nec/table-250-122';

type SingleFamily = Parameters<typeof calculateSingleFamilyLoad>[0];
type MultiFamily = Parameters<typeof calculateMultiFamilyLoad>[0];
type Aggregate = Parameters<typeof calculateAggregatedLoad>;

const electric = (kw: number) => ({ enabled: true, type: 'electric' as const, kw });
const house = (squareFootage: number, appliances: SingleFamily['appliances'], optional = false) =>
  calculateSingleFamilyLoad({
    squareFootage, smallApplianceCircuits: 2, laundryCircuit: true, appliances,
    useTrueOptionalMethod: optional, necEdition: '2023',
  });
const row = (r: { breakdown: { category: string; demandVA: number }[] }, category: string) =>
  r.breakdown.find(b => b.category === category)?.demandVA;

describe('D1(a) one-family dwelling, standard calculation', () => {
  // 1,500 ft², 12 kW range, 5.5 kW 240 V dryer
  const r = house(1500, { range: electric(12), dryer: electric(5.5) });

  it('matches the Annex: 18,600 VA, 78 A, 100 A service', () => {
    expect(row(r, 'General Loads Subtotal')).toBe(5_100); // 3,000 + 6,000 × 35%
    expect(row(r, 'Electric Range')).toBe(8_000);
    expect(row(r, 'Electric Dryer')).toBe(5_500);
    expect(r.totalDemandVA).toBe(18_600);
    expect(r.serviceAmps).toBe(78);
    expect(r.recommendedServiceSize).toBe(100);
  });

  // 220.61(B)(1): range 8,000 × 70% + dryer 5,500 × 70% + 5,100 = 14,550 VA.
  // SparkPlan leaves the range and dryer out of the neutral: 5,100 VA, 21 A.
  it.fails('KNOWN GAP, low: neutral is 14,550 VA, 61 A (range and dryer at 70%)', () => {
    expect(r.neutralLoadVA).toBe(14_550);
  });
});

describe('D2 one-family dwelling, optional calculation (220.82)', () => {
  // D2(b): 1,500 ft², two 4 kW ovens, 5.1 kW cooktop, 4.5 kW water heater,
  // 1.2 kW dishwasher, 5 kW washer/dryer, 42 A of 230 V A/C, 1.5 kW bath heater
  const d2b = house(1500, {
    dryer: electric(5), waterHeater: electric(4.5), dishwasher: { enabled: true, kw: 1.2 },
    hvac: { enabled: true, type: 'electric_heat', coolingKw: 10.08, heatingKw: 1.5 },
    otherAppliances: [
      { description: 'Wall Oven 1', kw: 4 }, { description: 'Wall Oven 2', kw: 4 }, { description: 'Cooktop', kw: 5.1 },
    ],
  }, true);

  it('D2(b) matches the Annex: A/C larger than heat, 29,200 VA, 122 A', () => {
    expect(row(d2b, 'General Loads Subtotal')).toBe(19_120); // 10,000 + 22,800 × 40%
    expect(row(d2b, 'HVAC')).toBe(10_080);
    expect(d2b.totalDemandVA).toBe(29_200);
    expect(d2b.serviceAmps).toBe(122);
  });

  // Table 310.12(A) goes by the service rating. 1/0 Cu is 150 A at 75 °C;
  // 83% of the 200 A service SparkPlan recommends is 166 A.
  it.fails('KNOWN GAP, low: the 200 A service it recommends takes 2/0 AWG Cu, not 1/0', () => {
    expect(d2b.recommendedServiceSize).toBe(200);
    expect(d2b.serviceConductorSize).toBe('2/0 AWG');
  });

  // 220.82(C)(5) allows 40% for 9 kW of heat in five controlled rooms (Annex:
  // 21,480 VA, 90 A). SparkPlan takes heat at 100% and prints a note.
  it('D2(a) differs on purpose, high: general load matches; heat at 100%, not 40%', () => {
    const r = house(1500, {
      range: electric(12), dryer: electric(5), waterHeater: electric(2.5), dishwasher: { enabled: true, kw: 1.2 },
      hvac: { enabled: true, type: 'electric_heat', coolingKw: 1.38, heatingKw: 9 },
    }, true);
    expect(row(r, 'General Loads Subtotal')).toBe(17_880);
    expect(r.totalDemandVA).toBe(17_880 + 9_000);
  });

  // 220.82(C)(3): 5.76 kVA heat pump + 65% of 15 kW backup (Annex: 34,790 VA,
  // 145 A). SparkPlan takes both at 100%.
  it('D2(c) differs on purpose, high: general load matches; backup heat at 100%, not 65%', () => {
    const r = house(2000, {
      range: electric(12), dryer: electric(5), waterHeater: electric(4.5), dishwasher: { enabled: true, kw: 1.2 },
      hvac: { enabled: true, type: 'heat_pump', coolingKw: 5.76, heatingKw: 20.76 },
    }, true);
    expect(row(r, 'General Loads Subtotal')).toBe(19_280);
    expect(r.totalDemandVA).toBe(19_280 + 20_760);
  });
});

describe('D4(a) multifamily, standard calculation', () => {
  // 40 units of 840 ft² in two banks of 20, no laundry in the units, half with
  // an electric range
  const ranges = (n: number): DwellingLoadItem[] => Array.from({ length: n }, (_, i) => ({
    category: 'Electric Range', description: `Range ${i + 1}`, va: 12_000, kind: 'cooking' as const,
  }));
  const feeder = (units: number, rangeCount: number) => calculateDwellingStandardLoad({
    lightingVA: 840 * 3 * units, lightingDescription: `${units} units`,
    smallApplianceCircuits: 2 * units, laundryCircuit: false, items: ranges(rangeCount), necEdition: '2023',
  });

  it.each([
    // units, ranges, lighting after demand, total VA, amps at 240 V
    [1, 0, 3_882, 3_882, 16],
    [1, 1, 3_882, 11_882, 50],
    [20, 10, 40_590, 65_590, 273],
    [40, 20, 69_150, 104_150, 434],
  ])('matches the Annex: %i unit(s), %i range(s)', (units, rangeCount, lighting, total, amps) => {
    const r = feeder(units, rangeCount);
    expect(row(r, 'General Loads Subtotal')).toBe(lighting);
    expect(r.totalDemandVA).toBe(total);
    expect(Math.round(r.totalDemandVA / 240)).toBe(amps);
  });
});

describe('D4(b) multifamily, optional calculation (220.84)', () => {
  // 840 ft² units: 8 kW range, 2.5 kW water heater, four 1.5 kW heaters
  const building = (unitCount: number) => calculateMultiFamilyLoad({
    necEdition: '2023',
    unitTemplates: [{
      id: 'd4b', name: 'D4(b)', squareFootage: 840, unitCount,
      appliances: {
        range: electric(8), waterHeater: electric(2.5),
        hvac: { enabled: true, type: 'electric_heat', coolingKw: 0, heatingKw: 6 },
      },
    }],
  } as MultiFamily);

  it.each([
    [20, 440_400, 167_352, 697],
    [40, 880_800, 246_624, 1_028],
  ])('Table 220.84(B) factor matches the Annex for %i units', (units, connected, demand, amps) => {
    expect(Math.round(connected * getMultiFamilyDemandFactor(units))).toBe(demand);
    expect(Math.round(demand / 240)).toBe(amps);
  });

  // The building has a common laundry. SparkPlan always counts a 1,500 VA
  // laundry circuit per unit and has no input to leave it out.
  it.each([[20, 440_400, 0.38], [40, 880_800, 0.28]])(
    '%i units differ, high: the Annex load plus 1,500 VA of laundry per unit',
    (units, annexConnected, factor) => {
      const r = building(units);
      expect(r.totalConnectedVA).toBe(annexConnected + units * 1_500);
      expect(r.totalDemandVA).toBe(Math.round((annexConnected + units * 1_500) * factor));
    });

  // PE ruling (#155): Column C for every range, so 8,000 VA. The Annex uses
  // Column B at 80%, 6,400 VA, for a unit total of 18,782 VA.
  it('unit feeder differs on purpose, high: Column C range, 20,382 VA', () => {
    const r = calculateDwellingStandardLoad({
      lightingVA: 2_520, lightingDescription: '840 ft²', smallApplianceCircuits: 2, laundryCircuit: false,
      necEdition: '2023',
      items: [
        { category: 'Electric Range', description: '8 kW', va: 8_000, kind: 'cooking' },
        { category: 'HVAC', description: 'Four 1.5 kW heaters', va: 6_000, kind: 'heating' },
        { category: 'Water Heater', description: '2.5 kW', va: 2_500, kind: 'appliance' },
      ],
    });
    expect(r.totalDemandVA).toBe(18_782 - 6_400 + 8_000);
  });

  // The conductor list ends at 400 A and returns 600 kcmil for anything above.
  it.fails('KNOWN GAP, low: a service over 1,000 A is not one 600 kcmil Cu (420 A) per phase', () => {
    expect(building(40).serviceConductorSize).not.toBe('600 kcmil');
  });
});

describe('D6 maximum demand for range loads (Table 220.55 Column C, Notes 1 and 2)', () => {
  it('D6(A) matches the Annex: 24 ranges of 16 kW, 46.8 kW', () => {
    expect(getCookingDemandVA(Array(24).fill(16_000)).demandVA).toBe(46_800);
  });

  it('D6(B) matches the Annex: 5 × 11, 2 × 12, 20 × 13.5, 3 × 18 kW, 49.5 kW', () => {
    const ratings = [[5, 11], [2, 12], [20, 13.5], [3, 18]].flatMap(([n, kw]) => Array<number>(n!).fill(kw! * 1000));
    expect(getCookingDemandVA(ratings).demandVA).toBe(49_500);
  });

  it.fails('KNOWN GAP, high: over 40 ranges Column C is 25 kW + ¾ kW per range', () => {
    expect(getRangeDemand(60).demandKW).toBe(70); // SparkPlan: 15 + 60 = 75
  });
});

describe('Table 220.54 dryers (D1(a) covers one dryer)', () => {
  // NEC 2023 Table 220.54, percent
  const TABLE_220_54: [number, number][] = [[5, 85], [6, 75], [7, 65], [8, 60], [9, 55], [10, 50], [11, 47], [12, 46], [23, 35], [42, 25.5], [43, 25]];
  const DRYER_VA = 5_000;

  const partIII = (n: number) => calculateDwellingStandardLoad({
    lightingVA: 0, lightingDescription: '', smallApplianceCircuits: 0, minimumSmallApplianceCircuits: 0,
    laundryCircuit: false, necEdition: '2023',
    items: Array.from({ length: n }, () => ({ category: 'Dryer', description: 'Dryer', va: DRYER_VA, kind: 'dryer' as const })),
  }).totalDemandVA / (n * DRYER_VA) * 100;

  // A panel that feeds several units (not the MDP, not a unit panel)
  const feeder = (n: number) => {
    const panel = { id: 'dp1', name: 'Distribution Panel 1', is_main: false, voltage: 240, phase: 1, fed_from: 'mdp', fed_from_type: 'panel' };
    const circuits = Array.from({ length: n }, (_, i) => ({
      id: `c${i}`, panel_id: 'dp1', description: 'Clothes Dryer', load_type: 'D', load_watts: DRYER_VA,
      breaker_amps: 30, circuit_number: i + 1, pole: 2, is_proposed: false,
    }));
    return calculateAggregatedLoad(
      'dp1', [panel] as unknown as Aggregate[1], circuits as unknown as Aggregate[2], [], 'dwelling', undefined, '2023',
      { multiFamily: true, existingBuilding: false },
    ).totalDemandVA / (n * DRYER_VA) * 100;
  };

  it('one to four dryers at 100%', () => {
    for (const n of [1, 4]) {
      expect(partIII(n)).toBeCloseTo(100, 5);
      expect(feeder(n)).toBeCloseTo(100, 5);
    }
  });

  it.fails.each(TABLE_220_54)(
    'KNOWN GAP: Part III, %i dryers at %d percent', (n, percent) => {
      expect(partIII(n)).toBeCloseTo(percent, 5);
    });

  it.fails.each(TABLE_220_54.filter(([n]) => [5, 6, 11, 42, 43].includes(n)))(
    'KNOWN GAP: feeder to several units, %i dryers at %d percent', (n, percent) => {
      expect(feeder(n)).toBeCloseTo(percent, 5);
    });
});

describe('Table 250.122 aluminum EGC above 3,000 A', () => {
  it.each([[3000, '600'], [4000, '750'], [5000, '1250'], [6000, '1250']])('%i A: %s kcmil', (ocpd, size) => {
    expect(getEgcSize(ocpd, 'Al')).toBe(size);
  });
});
