import { decorativeShades } from "./decorativeShades";
import { Effects } from "./Effects";
import { Geometric } from "./Geometric";
import { gradients } from "./gradients";


export const AllData = [
  // decorativeShades with category "decorative"
  ...decorativeShades.map(item => ({ ...item, category: "decorative" })),
  // additionalShades with category "decorative" (assuming same category)
  ...decorativeShades.map(item => ({ ...item, category: "decorative" })),
  // Effects with category "effects"
  ...Effects.map(item => ({ ...item, category: "effects" })),
  // Geometric with category "geometric"
  ...Geometric.map(item => ({ ...item, category: "geometric" })),
  // gradients with category "gradient"
  ...gradients.map(item => ({ ...item, category: "gradient" })),
];

console.log(AllData,"***")