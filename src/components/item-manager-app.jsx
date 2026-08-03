import "./item-manager-app.css"

import { useState, useRef } from "react";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableFooter from "@mui/material/TableFooter";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import initialItems from "../data/items.json";

import deleteLogo from '../assets/delete.svg';

const categories = ["Stationary", "Kitchenware", "Appliance"];

function ItemManager () {

  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */

  const [items, setItems] = useState(initialItems);
  const [errorMsg, setErrorMsg] = useState("");

  // You must use this ref for the item name input
  const itemName = useRef(null);

  const itemCategory = useRef(null);
  const itemPrice = useRef(null);
  const itemQty = useRef(null);
  const itemDiscount = useRef(null);

  const getNumberValue = (ref) => {
    if (!ref || !ref.current) return 0;
    const value = Number(ref.current.value);
    return Number.isFinite(value) ? value : 0;
  };

  const clearForm = () => {
    itemName.current.value = "";
    itemPrice.current.value = "";
    itemQty.current.value = "";
    itemDiscount.current.value = "";
  };

  const handleAdd = () => {
    const name = itemName.current.value.trim();
    const price = getNumberValue(itemPrice);
    const qty = getNumberValue(itemQty);
    const discount = getNumberValue(itemDiscount);

    if (!name) {
      setErrorMsg("Please enter an item name.");
      return;
    }
    if (price <= 0 || qty <= 0) {
      setErrorMsg("Price and Quantity must be greater than zero.");
      return;
    }

    setErrorMsg("");

    const redundant = items.find(
      (item) => item.name.toLowerCase() === name.toLowerCase() && Number(item.price) === price
    );

    if (redundant) {
      setItems(
        items.map((item) =>
          item.id === redundant.id
            ? {
                ...item,
                qty: item.qty + qty,
                discount: item.discount + discount,
              }
            : item
        )
      );
    } else {
      const newItem = {
        id: items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1,
        name,
        category: itemCategory.current.value,
        price,
        qty,
        discount,
      };
      setItems([...items, newItem]);
    }

    clearForm();
  };

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleClear = () => {
    setItems([]);
  };

  const rowAmount = (item) => item.price * item.qty - item.discount;

  const totalDiscount = items.reduce((sum, item) => sum + item.discount, 0);
  const totalAmount = items.reduce((sum, item) => sum + rowAmount(item), 0);

  /*
   * !!! IMPORTANT !!!
   * - Implement your output based on the given sample layout.
   * - The id and className attributes below MUST be preserved.
   * - Your CSS MUST use the existing id and className selectors.
   */
  return (
    <>
      <div id="h1">
        Quotation App
      </div>
      <div id="data-area">
        <Table id="item-table" className="item-table">
          <TableHead>
            <TableRow>
              <TableCell id="col-item-id">ID</TableCell>
              <TableCell id="col-item-name">Name</TableCell>
              <TableCell id="col-item-category">Category</TableCell>
              <TableCell id="col-item-price">Price</TableCell>
              <TableCell id="col-item-qty">Qty</TableCell>
              <TableCell id="col-item-discount">Discount</TableCell>
              <TableCell id="col-item-amount">Amount</TableCell>
              <TableCell id="col-item-action">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id} className="item-row">
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>{item.price}</TableCell>
                <TableCell>{item.qty}</TableCell>
                <TableCell>{item.discount}</TableCell>
                <TableCell>{rowAmount(item)}</TableCell>
                <TableCell>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    <img src={deleteLogo} alt="delete" width="20" height="20" />
                  </button>
                </TableCell>
              </TableRow>
            ))}
            <TableRow className="form-row">
              <TableCell></TableCell>
              <TableCell>
                <TextField
                  id="item-name-input"
                  inputRef={itemName}
                  size="small"
                  placeholder="Name"
                />
              </TableCell>
              <TableCell>
                <FormControl size="small" sx={{ minWidth: 130 }}>
                  <InputLabel id="category-label">Category</InputLabel>
                  <Select
                    labelId="category-label"
                    id="item-category-input"
                    inputRef={itemCategory}
                    label="Category"
                    defaultValue={categories[0]}
                  >
                    {categories.map((category) => (
                      <MenuItem key={category} value={category}>
                        {category}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </TableCell>
              <TableCell>
                <TextField
                  id="item-price-input"
                  inputRef={itemPrice}
                  size="small"
                  type="number"
                  placeholder="Price"
                />
              </TableCell>
              <TableCell>
                <TextField
                  id="item-qty-input"
                  inputRef={itemQty}
                  size="small"
                  type="number"
                  placeholder="Qty"
                />
              </TableCell>
              <TableCell>
                <TextField
                  id="item-discount-input"
                  inputRef={itemDiscount}
                  size="small"
                  type="number"
                  placeholder="Discount"
                />
              </TableCell>
              <TableCell></TableCell>
              <TableCell>
                <Button id="add-btn" variant="contained" size="small" onClick={handleAdd}>
                  Add
                </Button>
                <Button id="clear-btn" variant="outlined" size="small" onClick={handleClear}>
                  Clear
                </Button>
              </TableCell>
            </TableRow>
          </TableBody>
          <TableFooter>
            <TableRow className="total-row">
              <TableCell colSpan={5}>Total discount</TableCell>
              <TableCell>{totalDiscount}</TableCell>
              <TableCell>Total: {totalAmount}</TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
      <div id="error-message">
        {errorMsg}
      </div>
    </>
  );
}

export default ItemManager
