import { Address } from "./address";
import { Customer } from "./customer";

describe("Customer unit tests", () => {
  it("should throw error when id is empty", () => {
    expect(() => {
      new Customer("", "Eu mesmo");
    }).toThrow("Id is required");
  });

  it("should throw error when name is empty", () => {
    expect(() => {
      new Customer("12", "");
    }).toThrow("Name is required");
  });

  it("should change name", () => {
    // Arrange
    let customer = new Customer("12", "Teste");
    // Acr
    customer.changeName("Teste2");
    //Assert
    expect(customer.name).toBe("Teste2");
  });

  it("should activete customer", () => {
    const customer = new Customer("1", "Eu mesmo");
    const address = new Address("Rua Avenida", 123, "43423-678", "Pato branco");
    customer.Address = address;
    customer.activate();
    expect(customer.isActive()).toBe(true);
  });

  it("should throw error when address is undefined when you activate a customer", () => {
    const customer = new Customer("1", "Eu mesmo");
    expect(() => {
      customer.activate();
    }).toThrow("Address is required to activate a customer");
  });

  it("should deactivete customer", () => {
    const customer = new Customer("1", "Eu mesmo");
    customer.deactivate();
    expect(customer.isActive()).toBe(false);
  });
});
