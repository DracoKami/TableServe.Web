/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import MenuItemCard from "./MenuItemCard";
import { IMenuItem } from "./IMenuItem";

afterEach(cleanup); // Clears the DOM between each test run

const menuItem: IMenuItem = {
  id: 1,
  name: "Loaded Fries",
  price: 8.5,
  categoryId: 2,
  category: { id: 2, name: "Sides", sortOrder: 1 },
};

describe("MenuItemCard", () => {
  it("shows the menu item's name and price", () => {
    render(
      <MemoryRouter>
        <MenuItemCard menuItem={menuItem} onRemove={() => {}} />
      </MemoryRouter>
    );

    expect(screen.getByText("Loaded Fries")).toBeInTheDocument();
    expect(screen.getByText("$8.50")).toBeInTheDocument();
  });

  it("reveals Edit and Delete when the ⋮ menu is opened", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <MenuItemCard menuItem={menuItem} onRemove={() => {}} />
      </MemoryRouter>
    );

    expect(screen.queryByText("Edit")).not.toBeInTheDocument();
    expect(screen.queryByText("Delete")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button"));

    expect(screen.getByText("Edit")).toBeInTheDocument();
    expect(screen.getByText("Delete")).toBeInTheDocument();
  });
});

/**
 * @vitest-environment jsdom
 */
// import { expect, it } from "vitest";
// import { render, screen } from "@testing-library/react";
// import MenuItemCard from "./MenuItemCard";
// import { IMenuItem } from "./IMenuItem";
// import "@testing-library/jest-dom/vitest";

// const menuItem: IMenuItem = {
//   id: 1,
//   name: "Bahama Mama",
//   price: 9.99,
//   categoryId: 2,
//   category: { id: 2, name: "Drinks", sortOrder: 1 },
// };

// it("reveals Edit and Delete when the ⋮ menu is opened", () => {
//   render(<MenuItemCard menuItem={menuItem} onRemove={()=>{}} />);
  
//   const nameElement = screen.getByText(/bahama mama/i);
//   expect(nameElement).toBeInTheDocument();

  
//   const priceElement = screen.getByText(/\$9\.99/i);;
//   expect(priceElement).toBeInTheDocument();

// });
 