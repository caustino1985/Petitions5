export interface MicrowaveLinkInput {
  distanceKm: number;
  frequencyGhz: number;
  txPowerDbm: number;
  txAntennaGainDbi: number;
  rxAntennaGainDbi: number;
  cableAndMiscLossDb: number;
  rxSensitivityDbm: number;
  bandwidthMhz: number;
  rainRateMmHr: number;
  modulationEfficiencyBitsPerHz: number;
}

export interface MicrowaveLinkResult {
  fsplDb: number;
  rainAttenuationDb: number;
  eirpDbm: number;
  receivedPowerDbm: number;
  fadeMarginDb: number;
  firstFresnelRadiusM: number;
  recommendedClearanceM: number;
  oneWayLatencyUs: number;
  shannonCapacityMbps: number;
  practicalCapacityMbps: number;
  availabilityClass: string;
}

export const DEFAULT_GLEN_BURNIE_LINK: MicrowaveLinkInput = {
  distanceKm: 14.2,
  frequencyGhz: 11.2,
  txPowerDbm: 27,
  txAntennaGainDbi: 40.5,
  rxAntennaGainDbi: 40.5,
  cableAndMiscLossDb: 3.2,
  rxSensitivityDbm: -68,
  bandwidthMhz: 80,
  rainRateMmHr: 42,
  modulationEfficiencyBitsPerHz: 6.5,
};

export function computeMicrowaveLinkBudget(input: MicrowaveLinkInput): MicrowaveLinkResult {
  const distanceKm = Math.max(0.1, input.distanceKm);
  const frequencyGhz = Math.max(0.5, input.frequencyGhz);
  const bandwidthMhz = Math.max(1, input.bandwidthMhz);
  const rainRateMmHr = Math.max(0, input.rainRateMmHr);

  const fsplDb = 92.45 + 20 * Math.log10(distanceKm) + 20 * Math.log10(frequencyGhz);

  const freqFactor =
    frequencyGhz < 6 ? 0.002 : frequencyGhz < 10 ? 0.009 : frequencyGhz < 15 ? 0.022 : 0.055;
  const rainAttenuationDb = rainRateMmHr * freqFactor * Math.pow(distanceKm, 0.85) * 0.45;

  const eirpDbm = input.txPowerDbm + input.txAntennaGainDbi - input.cableAndMiscLossDb / 2;
  const receivedPowerDbm =
    input.txPowerDbm +
    input.txAntennaGainDbi +
    input.rxAntennaGainDbi -
    fsplDb -
    rainAttenuationDb -
    input.cableAndMiscLossDb;

  const fadeMarginDb = receivedPowerDbm - input.rxSensitivityDbm;

  const firstFresnelRadiusM = 8.656 * Math.sqrt(distanceKm / frequencyGhz);
  const recommendedClearanceM = firstFresnelRadiusM * 0.6;

  const oneWayLatencyUs = (distanceKm * 1000) / 299.792458;

  const thermalNoiseDbm = -174 + 10 * Math.log10(bandwidthMhz * 1e6) + 5;
  const snrDb = receivedPowerDbm - thermalNoiseDbm;
  const snrLinear = Math.pow(10, Math.max(-10, snrDb) / 10);
  const shannonCapacityMbps = bandwidthMhz * Math.log2(1 + snrLinear);
  const practicalCapacityMbps = Math.min(
    shannonCapacityMbps * 0.72,
    bandwidthMhz * input.modulationEfficiencyBitsPerHz
  );

  let availabilityClass = 'Marginal (<99.9%)';
  if (fadeMarginDb >= 32) {
    availabilityClass = 'Utility Protection (99.999%)';
  } else if (fadeMarginDb >= 24) {
    availabilityClass = 'Grid Relay Grade (99.995%)';
  } else if (fadeMarginDb >= 16) {
    availabilityClass = 'Standard Backhaul (99.95%)';
  }

  return {
    fsplDb: round2(fsplDb),
    rainAttenuationDb: round2(rainAttenuationDb),
    eirpDbm: round2(eirpDbm),
    receivedPowerDbm: round2(receivedPowerDbm),
    fadeMarginDb: round2(fadeMarginDb),
    firstFresnelRadiusM: round2(firstFresnelRadiusM),
    recommendedClearanceM: round2(recommendedClearanceM),
    oneWayLatencyUs: round2(oneWayLatencyUs),
    shannonCapacityMbps: round2(shannonCapacityMbps),
    practicalCapacityMbps: round2(practicalCapacityMbps),
    availabilityClass,
  };
}

export interface SEroiResult {
  annualEnergyKwh: number;
  lifetimeEnergyKwh: number;
  annualizedCostUsd: number;
  sEroiKwhPerUsd: number;
  meetsPilotTarget: boolean;
}

export function computeSEroi(params: {
  capacityKw: number;
  capacityFactor: number;
  capexUsd: number;
  annualOmUsd: number;
  lifetimeYears: number;
}): SEroiResult {
  const annualEnergyKwh = params.capacityKw * 8760 * params.capacityFactor;
  const lifetimeEnergyKwh = annualEnergyKwh * params.lifetimeYears;
  const totalCostUsd = params.capexUsd + params.annualOmUsd * params.lifetimeYears;
  const annualizedCostUsd = params.lifetimeYears > 0 ? totalCostUsd / params.lifetimeYears : totalCostUsd;
  const sEroiKwhPerUsd = totalCostUsd > 0 ? lifetimeEnergyKwh / totalCostUsd : 0;

  return {
    annualEnergyKwh: round2(annualEnergyKwh),
    lifetimeEnergyKwh: round2(lifetimeEnergyKwh),
    annualizedCostUsd: round2(annualizedCostUsd),
    sEroiKwhPerUsd: round2(sEroiKwhPerUsd),
    meetsPilotTarget: sEroiKwhPerUsd >= 0.73,
  };
}

export interface PqcStorageExpansion {
  classicalUberblockBytes: number;
  pqcUberblockRawBytes: number;
  pqcUberblockAlignedBytes: number;
  ringSlots: number;
  classicalRingKib: number;
  pqcRingKib: number;
  expansionFactor: number;
  classicalBlockPointerBytes: number;
  pqcBlockPointerBytes: number;
  pointerExpansionFactor: number;
}

export function computePqcCowfsExpansion(ringSlots = 128): PqcStorageExpansion {
  const classicalUberblockBytes = 1024;
  const pqcUberblockRawBytes = 4675;
  const pqcUberblockAlignedBytes = 8192;
  const classicalBlockPointerBytes = 128;
  const pqcBlockPointerBytes = 1640;

  return {
    classicalUberblockBytes,
    pqcUberblockRawBytes,
    pqcUberblockAlignedBytes,
    ringSlots,
    classicalRingKib: (classicalUberblockBytes * ringSlots) / 1024,
    pqcRingKib: (pqcUberblockAlignedBytes * ringSlots) / 1024,
    expansionFactor: pqcUberblockAlignedBytes / classicalUberblockBytes,
    classicalBlockPointerBytes,
    pqcBlockPointerBytes,
    pointerExpansionFactor: round2(pqcBlockPointerBytes / classicalBlockPointerBytes),
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
