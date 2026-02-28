import { Address } from "./entity/address";
import { Customer } from "./entity/customer";
import Order from "./entity/order";
import { OrderItem } from "./entity/order_item";

let customer = new Customer("123", "Eu memo");

const address = new Address(
  "Rua Sudoeste",
  123,
  "65577-678",
  "Pato branco dai",
);

customer.address = address;
customer.activate();

const item1 = new OrderItem("1", "Mouse", 10);
const item2 = new OrderItem("2", "Tecrado", 20);

const order = new Order("123", "123", [item1, item2]);
