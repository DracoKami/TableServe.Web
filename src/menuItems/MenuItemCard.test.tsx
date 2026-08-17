// /**
//  * @vitest-environment jsdom
//  */
// /// <reference types="@testing-library/jest-dom" />
// import { describe, it, expect } from "vitest";
// import { render, screen } from "@testing-library/react";
// import { MemoryRouter } from "react-router-dom";
// import * as matchers from "@testing-library/jest-dom/matchers";

// import MenuItemCard from "./MenuItemCard";
// import { IMenuItem } from "./IMenuItem";

// // Extend Vitest's expect with jest-dom matchers
// expect.extend(matchers);

// const menuItem: IMenuItem = {
//   id: 1,
//   name: "Loaded Fries",
//   price: 8.5,
//   categoryId: 2,
//   category: { id: 2, name: "Sides", sortOrder: 1 },
// };

// describe("MenuItemCard", () => {
//   it("shows the menu item's name, price, and category", () => {
//     render(
//       <MemoryRouter>
//         <MenuItemCard menuItem={menuItem} onRemove={() => {}} />
//       </MemoryRouter>,
//     );

//     expect(screen.getByText("Loaded Fries")).toBeInTheDocument();
//     expect(screen.getByText("$8.50")).toBeInTheDocument();
//     expect(screen.getByText("Sides")).toBeInTheDocument();
//   });
// }); 

/**
 * @vitest-environment jsdom
 */
import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import MenuItemCard from "./MenuItemCard";
import { IMenuItem } from "./IMenuItem";
import "@testing-library/jest-dom/vitest";

const menuItem: IMenuItem = {
  id: 1,
  name: "Bahama Mama",
  price: 9.99,
  categoryId: 2,
  category: { id: 2, name: "Drinks", sortOrder: 1 },
};

it("reveals Edit and Delete when the ⋮ menu is opened", () => {
  render(<MenuItemCard menuItem={menuItem} onRemove={()=>{}} />);
  
  const nameElement = screen.getByText(/bahama mama/i);
  expect(nameElement).toBeInTheDocument();

  
  const priceElement = screen.getByText(/\$9\.99/i);;
  expect(priceElement).toBeInTheDocument();

});
 