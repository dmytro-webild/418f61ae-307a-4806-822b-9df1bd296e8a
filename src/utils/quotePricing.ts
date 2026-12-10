export interface QuoteSelection {
  year: string;
  make: string;
  model: string;
  bodyStyle: 'coupe' | 'sedan' | 'suv' | 'truck' | 'hatchback';
  film: '3m_ceramic' | 'carbon' | 'help';
  windows: 'two_front' | 'two_rear' | 'four_doors' | 'rear_windshield' | 'front_windshield' | 'four_doors_and_rear' | 'complete_vehicle' | 'custom';
  customWindows?: {
    frontDoors?: boolean;
    rearDoors?: boolean;
    rearWindshield?: boolean;
    frontWindshield?: boolean;
    sunroof?: boolean;
  };
  shades: {
    frontWindows?: string;
    rearWindows?: string;
    rearWindshield?: string;
    frontWindshield?: string;
    sunroof?: string;
    all?: string;
  };
}

export interface QuoteCalculationResult {
  totalPrice: number | null;
  formattedPrice: string;
  isEstimateOnly: boolean;
  notes?: string;
}

/**
 * Internal private pricing sheet lookup rules.
 * Does not expose full price tables directly to the UI.
 */
export function calculateQuote(selection: QuoteSelection): QuoteCalculationResult {
  const { film, windows, bodyStyle } = selection;

  const actualFilm = film === 'help' ? '3m_ceramic' : film;

  // Rule 1: 3M Ceramic IR, four doors and rear windshield: $399
  if (actualFilm === '3m_ceramic' && windows === 'four_doors_and_rear') {
    return {
      totalPrice: 399,
      formattedPrice: '$399',
      isEstimateOnly: false,
    };
  }

  // Rule 2: Carbon Window Tint, four doors and rear windshield: $175, pending administrator confirmation
  if (actualFilm === 'carbon' && windows === 'four_doors_and_rear') {
    return {
      totalPrice: 175,
      formattedPrice: '$175',
      isEstimateOnly: true,
      notes: 'Pending administrator confirmation',
    };
  }

  // Complete vehicle including front windshield
  if (windows === 'complete_vehicle') {
    if (actualFilm === '3m_ceramic') {
      return {
        totalPrice: 549,
        formattedPrice: '$549',
        isEstimateOnly: false,
      };
    } else {
      return {
        totalPrice: 299,
        formattedPrice: '$299',
        isEstimateOnly: true,
        notes: 'Pending administrator confirmation',
      };
    }
  }

  // Four doors only
  if (windows === 'four_doors') {
    if (actualFilm === '3m_ceramic') {
      return { totalPrice: 299, formattedPrice: '$299', isEstimateOnly: false };
    } else {
      return { totalPrice: 149, formattedPrice: '$149', isEstimateOnly: true, notes: 'Pending administrator confirmation' };
    }
  }

  // Two front doors
  if (windows === 'two_front') {
    if (actualFilm === '3m_ceramic') {
      return { totalPrice: 149, formattedPrice: '$149', isEstimateOnly: false };
    } else {
      return { totalPrice: 85, formattedPrice: '$85', isEstimateOnly: true, notes: 'Pending administrator confirmation' };
    }
  }

  // Two rear doors
  if (windows === 'two_rear') {
    if (actualFilm === '3m_ceramic') {
      return { totalPrice: 149, formattedPrice: '$149', isEstimateOnly: false };
    } else {
      return { totalPrice: 85, formattedPrice: '$85', isEstimateOnly: true, notes: 'Pending administrator confirmation' };
    }
  }

  // Front windshield only
  if (windows === 'front_windshield') {
    if (actualFilm === '3m_ceramic') {
      return { totalPrice: 175, formattedPrice: '$175', isEstimateOnly: false };
    } else {
      return { totalPrice: 99, formattedPrice: '$99', isEstimateOnly: true, notes: 'Pending administrator confirmation' };
    }
  }

  // Rear windshield only
  if (windows === 'rear_windshield') {
    if (actualFilm === '3m_ceramic') {
      return { totalPrice: 149, formattedPrice: '$149', isEstimateOnly: false };
    } else {
      return { totalPrice: 85, formattedPrice: '$85', isEstimateOnly: true, notes: 'Pending administrator confirmation' };
    }
  }

  // Custom selection calculation
  let base = 0;
  let hasEstimate = false;
  const cw = selection.customWindows || {};

  if (cw.frontDoors) {
    base += actualFilm === '3m_ceramic' ? 149 : 85;
  }
  if (cw.rearDoors) {
    base += actualFilm === '3m_ceramic' ? 149 : 85;
  }
  if (cw.rearWindshield) {
    base += actualFilm === '3m_ceramic' ? 149 : 85;
  }
  if (cw.frontWindshield) {
    base += actualFilm === '3m_ceramic' ? 175 : 99;
  }
  if (cw.sunroof) {
    base += actualFilm === '3m_ceramic' ? 120 : 75;
  }

  if (actualFilm === 'carbon') {
    hasEstimate = true;
  }

  if (bodyStyle === 'suv' || bodyStyle === 'truck') {
    base += 20;
  }

  if (base === 0) {
    base = actualFilm === '3m_ceramic' ? 399 : 175;
  }

  return {
    totalPrice: base,
    formattedPrice: `$${base}`,
    isEstimateOnly: hasEstimate || actualFilm === 'carbon',
    notes: hasEstimate || actualFilm === 'carbon' ? 'Pending administrator confirmation' : undefined,
  };
}
