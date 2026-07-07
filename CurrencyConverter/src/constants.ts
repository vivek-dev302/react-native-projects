export const currencyByRupee: Currency[] = [
  {
    name: 'DOLLAR',
    value: 0.0111,      // ~1 INR ≈ 0.0111 USD
    flag: '🇺🇸',
    symbol: '$',
  },
  {
    name: 'EURO',
    value: 0.0130,      // ~1 INR to EUR (USD→EUR FX applied)
    flag: '🇪🇺',
    symbol: '€',
  },
  {
    name: 'POUND',
    value: 0.0150,      // ~1 INR to GBP
    flag: '🇬🇧',
    symbol: '£',
  },
  {
    name: 'RUBLE',
    value: 1.70,        // ~1 INR ≈ 1.7 RUB (JPY-style cross)
    flag: '🇷🇺',
    symbol: '₽',
  },
  {
    name: 'AUS DOLLAR',
    value: 0.0076,      // ~1 INR ≈ 0.0076 AUD (via AUD/USD)
    flag: '🇦🇺',
    symbol: 'A$',
  },
  {
    name: 'CAN DOLLAR',
    value: 0.0080,      // ~1 INR ≈ 0.0080 CAD (via USD/CAD)
    flag: '🇨🇦',
    symbol: 'C$',
  },
  {
    name: 'YEN',
    value: 1.75,        // ~1 INR ≈ 1.75 JPY
    flag: '🇯🇵',
    symbol: '¥',
  },
  {
    name: 'DINAR',
    value: 0.0034,      // ~1 INR ≈ 0.0034 KWD (Kuwaiti Dinar is strong)
    flag: '🇰🇼',
    symbol: 'KD',
  },
  {
    name: 'BITCOIN',
    value: 0.000000122,    // ~₹1 ≈ 0.000000122 BTC (Bitcoin)
    flag: '₿',
    symbol: '₿',
  },
];
