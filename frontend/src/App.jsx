// import { CATEGORY_ICONS } from "./constants/categoryIcons";

import Dashboard from "./pages/Dashboard";
import { PantryProvider } from "./store/PantryContext";

// function App() {
//   return (
//     <>
//       <h1 class="text-9xl font-bold underline">
//         <CATEGORY_ICONS.vegetables size={50} color="#53933e" />
//         <CATEGORY_ICONS.fruits size={50} color="#933e49" />
//         <CATEGORY_ICONS.meat_seafood size={50} color="#5d676e" />
//         <CATEGORY_ICONS.eggs size={50} color="#cca689" />
//         <CATEGORY_ICONS.dairy size={50} color="#4393e8" />
//         <CATEGORY_ICONS.beverages size={50} color="#c73a3a" />
//         <CATEGORY_ICONS.bakery size={50} color="#c28132" />
//         <CATEGORY_ICONS.snacks size={50} color="#61411a" />
//         <CATEGORY_ICONS.others size={50} color="#93603e" />
//       </h1>
//     </>
//   );
// }

function App() {
  return (
    <PantryProvider>
      <Dashboard />
    </PantryProvider>
  );
}

export default App;
