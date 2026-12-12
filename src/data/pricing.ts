export interface PriceItem {
  category: string;
  name: string;
  specification: string;
  duration: string;
  /** Price in CZK. */
  price: number;
}

const priceFormatter = new Intl.NumberFormat('cs-CZ', {
  style: 'currency',
  currency: 'CZK',
  maximumFractionDigits: 0,
});

/** Formats a CZK amount for display, e.g. 1950 -> "1 950 Kč" (non-breaking spaces, via Intl). */
export const formatPrice = (price: number): string => priceFormatter.format(price);

export const PRICES: PriceItem[] = [
  {
    category: 'Vstupní ošetření',
    name: 'Vstupní dentální hygiena',
    specification: 'Pokud u nás absolvujete hygienu poprvé, nebo po více než 2 letech od poslední návštěvy.',
    duration: 'Do 60 min',
    price: 1950,
  },
  {
    category: 'Pravidelná péče',
    name: 'Opakovaná návštěva (do 6 měsíců)',
    specification: 'Interval do 6 měsíců od poslední návštěvy.',
    duration: 'Do 30 min',
    price: 1500,
  },
  {
    category: 'Pravidelná péče',
    name: 'Opakovaná návštěva (po 6 až 24 měsících)',
    specification: 'Náročnější ošetření, po více než 6 měsících od poslední návštěvy.',
    duration: 'Do 60 min',
    price: 1800,
  },
  {
    category: 'Pravidelná péče',
    name: 'Dentální hygiena pro mládež',
    specification: 'Individuální instruktáž a čištění pro věk 12 až 18 let.',
    duration: 'Do 45 min',
    price: 1350,
  },
  {
    category: 'Pravidelná péče',
    name: 'Dentální hygiena pro mladší děti',
    specification: 'Šetrné čištění a nácvik péče pro děti do 12 let.',
    duration: 'Do 30 min',
    price: 1050,
  },
  {
    category: 'Pravidelná péče',
    name: 'Ortodontičtí pacienti s fixními rovnátky/invisalign',
    specification: 'Interval každé 3 měsíce.',
    duration: 'Do 30 min',
    price: 1050,
  },
  {
    category: 'Specializovaná péče',
    name: 'Hloubkové (subgingivální) čištění',
    specification: 'Šetrné ošetření prostoru pod dásněmi při zánětu dásní a parodontitidě.',
    duration: 'Do 60 min',
    price: 2300,
  },
  {
    category: 'Bělení zubů',
    name: 'Bělení BlancOne Click+ po hygieně',
    specification: 'Ordinační bělení navazující na dentální hygienu, za zvýhodněnou cenu.',
    duration: '30 min',
    price: 1490,
  },
  {
    category: 'Bělení zubů',
    name: 'Bělení BlancOne Click+',
    specification: 'Ordinační bělení jako samostatná návštěva, bez dentální hygieny.',
    duration: '30 min',
    price: 1750,
  },
  {
    category: 'Bělení zubů',
    name: 'Bělení BlancOne Touch+',
    specification: 'Samostatné intenzivnější ordinační bělení pro výraznější a déletrvající zesvětlení zubů.',
    duration: '70 min',
    price: 3750,
  },
  {
    category: 'Bělení zubů',
    name: 'Domácí bělení',
    specification: 'Cena zahrnuje návštěvu se zhotovením otisků a kompletní balíček pro domácí bělení.',
    duration: '30 min',
    price: 4050,
  },
];
