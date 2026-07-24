/**
 * Menu data, kept apart from presentation. Dishes are fictional and
 * intended to be replaced with the restaurant's real menus.
 */

export type MenuCourse = {
  name: string;
  description: string;
  note?: string;
};

export type MenuSection = {
  title: string;
  courses: { name: string; description: string; price?: string }[];
};

export const tastingMenu = {
  title: "Tasting Menu",
  price: "£145 per guest",
  pairing: "Wine pairing £95 · Sommelier's reserve pairing £160",
  intro:
    "Eight courses drawn from the season, served to the whole table. The menu changes as the ingredients do.",
  courses: [
    {
      name: "Cultured butter, warm rye",
      description: "Baked to order, finished with smoked salt",
    },
    {
      name: "Orkney scallop",
      description: "Raw, with green apple, oyster leaf and a warm butter sauce",
    },
    {
      name: "Jerusalem artichoke",
      description: "Roasted over embers, aged parmesan, black truffle",
    },
    {
      name: "Cornish turbot",
      description: "Poached on the bone, sea vegetables, champagne beurre blanc",
    },
    {
      name: "Aged Hereford beef",
      description: "Cooked over charcoal, bone-marrow jus, charred onion",
    },
    {
      name: "Rhubarb and rose",
      description: "A first taste of sweetness — sorbet, poached stems, warm crumb",
    },
    {
      name: "Dark chocolate and fig leaf",
      description: "Warm ganache, fig-leaf ice cream, olive oil",
    },
    {
      name: "To finish",
      description: "Small sweets and infusions at the table, or by the fire",
    },
  ],
} as const;

export const vegetarianTasting = {
  title: "Garden Tasting",
  price: "£125 per guest",
  pairing: "Wine pairing £95",
  intro:
    "An eight-course vegetarian menu built with the same intent — the kitchen garden and our growers, given the full attention of the kitchen.",
  courses: [
    { name: "Cultured butter, warm rye", description: "Baked to order, finished with smoked salt" },
    { name: "Heritage tomato", description: "Chilled consommé, elderflower, garden herbs" },
    { name: "Jerusalem artichoke", description: "Roasted over embers, aged parmesan, black truffle" },
    { name: "Celeriac", description: "Salt-baked whole, brown butter, hazelnut" },
    { name: "Wild mushroom", description: "Barbecued maitake, fermented barley, watercress" },
    { name: "Rhubarb and rose", description: "Sorbet, poached stems, warm crumb" },
    { name: "Dark chocolate and fig leaf", description: "Warm ganache, fig-leaf ice cream, olive oil" },
    { name: "To finish", description: "Small sweets and infusions at the table" },
  ],
} as const;

export const alaCarte: MenuSection[] = [
  {
    title: "To Begin",
    courses: [
      { name: "Orkney scallop", description: "Green apple, oyster leaf, warm butter sauce", price: "£24" },
      { name: "Smoked eel", description: "Beetroot, horseradish cream, rye crisp", price: "£21" },
      { name: "Jerusalem artichoke", description: "Embers, aged parmesan, black truffle", price: "£18" },
      { name: "Game terrine", description: "Prune, toasted brioche, watercress", price: "£19" },
    ],
  },
  {
    title: "Mains",
    courses: [
      { name: "Cornish turbot", description: "Poached on the bone, sea vegetables, champagne beurre blanc", price: "£46" },
      { name: "Aged Hereford beef", description: "Charcoal, bone-marrow jus, charred onion", price: "£48" },
      { name: "Herdwick lamb", description: "Slow-cooked shoulder, roast loin, sheep's curd, mint", price: "£44" },
      { name: "Celeriac", description: "Salt-baked whole, brown butter, hazelnut", price: "£32" },
    ],
  },
  {
    title: "To Finish",
    courses: [
      { name: "Rhubarb and rose", description: "Sorbet, poached stems, warm crumb", price: "£14" },
      { name: "Dark chocolate and fig leaf", description: "Warm ganache, fig-leaf ice cream, olive oil", price: "£15" },
      { name: "British cheese", description: "A small selection from our trolley, oat biscuits, quince", price: "£18" },
    ],
  },
];

export const winePairing = {
  title: "Wine",
  intro:
    "Our list favours small growers and honest farming — old-world backbone with a few quiet detours. The sommelier pairs each tasting course individually, and is glad to build around bottles you already love.",
  flights: [
    { name: "Classic pairing", description: "Six glasses chosen for the tasting menu", price: "£95" },
    { name: "Sommelier's reserve", description: "Rare and older bottles, poured sparingly", price: "£160" },
    { name: "Temperance pairing", description: "House-made infusions, pressed juices and teas", price: "£55" },
  ],
} as const;

export const allergenNotice =
  "Menus change with the season and may contain allergens. Please tell us about any allergy or dietary requirement when you book — the kitchen will prepare accordingly. Guests with serious allergies should speak with the restaurant directly before dining.";
